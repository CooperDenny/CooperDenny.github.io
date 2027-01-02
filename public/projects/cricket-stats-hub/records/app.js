// The records finder's page: reads the controls, asks engine.js, draws the table, and keeps the question in the address
// bar so any answer can be shared. Everything from the data goes into the page as text, never as HTML.
import { INNINGS, REGIONS, STATS, answer, answerInnings, format, unpack } from './engine.js';

const $ = (id) => document.getElementById(id);
const form = $('finder');
const el = (tag, props = {}, ...children) => {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) k in node ? (node[k] = v) : node.setAttribute(k, v);
  node.append(...children.filter((c) => c !== null && c !== undefined));
  return node;
};
const option = (value, text) => el('option', { value, textContent: text });
const plural = (n, one, many = `${one}s`) => `${n.toLocaleString('en-AU')} ${n === 1 ? one : many}`;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = (d) => `${d % 100} ${MONTHS[(Math.floor(d / 100) % 100) - 1]} ${Math.floor(d / 10000)}`;

const PAGE = 25;
const FILTERS = ['hand', 'type', 'country', 'ground', 'against', 'team', 'venue', 'result', 'innings', 'position', 'event', 'from', 'to'];
const DEFAULTS = { format: 'tests-men', qualifyMin: '20', min: '10' };
let data;
let index;
let players = [];
let shown = PAGE;
let query;
const loaded = new Map();

// ---------- Controls ----------

function statOptions(select, stats = STATS) {
  const groups = [['Batting', 'bat'], ['Bowling', 'bowl']].map(([label, side]) =>
    el('optgroup', { label }, ...Object.entries(stats).filter(([, s]) => s.side === side).map(([key, s]) => option(key, s.label))));
  select.replaceChildren(...groups);
}

function addCondition({ stat = 'average', op, value = '' } = {}) {
  const row = $('condition').content.firstElementChild.cloneNode(true);
  const [statSelect, opSelect, input, remove] = row.querySelectorAll('select, input, button');
  statOptions(statSelect);
  statSelect.value = stat;
  opSelect.value = op ?? (STATS[stat].low ? 'max' : 'min');
  input.value = value;
  statSelect.addEventListener('change', () => (opSelect.value = STATS[statSelect.value].low ? 'max' : 'min'));
  remove.addEventListener('click', () => {
    row.remove();
    $('add-condition').focus();
    update();
  });
  $('conditions').append(row);
  return input;
}

const listsInnings = () => form.elements.list.value === 'innings';
const ranks = () => (listsInnings() ? INNINGS : STATS);

/** Without a minimum, a single innings' rate is topped by someone who faced one ball. */
function inningsMinimum() {
  const { rank, format: { value } } = form.elements;
  if (rank.value === 'scoreRate') return value.startsWith('t20') || !/tests|odis/.test(value) ? 30 : 50;
  if (rank.value === 'inningsEconomy') return value.startsWith('tests') ? 60 : value.startsWith('odis') ? 30 : 18;
  return 0;
}

/** Players and single innings are ranked by different figures, with different minimums. */
function switchList() {
  const was = STATS[form.elements.rank.value] ?? INNINGS[form.elements.rank.value];
  statOptions(form.elements.rank, ranks());
  const bowling = was?.side === 'bowl';
  form.elements.rank.value = listsInnings() ? (bowling ? 'figures' : 'score') : bowling ? 'wickets' : 'runs';
  form.elements.min.value = listsInnings() ? inningsMinimum() : DEFAULTS.min;
  form.dataset.reverse = 'false';
}

/** Fill a select, keeping the current choice if the new list still has it. */
function fill(name, any, entries) {
  const select = form.elements[name];
  const before = select.value;
  select.replaceChildren(option('', any), ...entries.map(([value, text]) => option(value, text)));
  select.value = before;
  if (select.selectedIndex < 0) select.value = '';
}

function fillGrounds() {
  const { country } = form.elements;
  const wanted = REGIONS[country.value]?.countries ?? [country.value];
  const grounds = data.grounds.filter(([, c]) => !country.value || wanted.includes(data.countries[c]));
  fill('ground', 'Any ground', grounds.map(([name]) => [name, name]));
}

function fillControls() {
  const names = (list) => [...list].sort().map((x) => [x, x]);
  const international = /tests|odis|t20is/.test(form.elements.format.value);
  const tests = form.elements.format.value.startsWith('tests');
  const regions = Object.entries(REGIONS).filter(([, r]) => r.countries.filter((c) => data.countries.includes(c)).length > 1);
  fill('country', 'Anywhere', [...regions.map(([key, r]) => [key, r.label]), ...names(data.countries)]);
  fillGrounds();
  fill('team', 'Any team', names(data.teams));
  fill('against', 'Anyone', names(data.teams));
  fill('innings', 'Any innings', tests
    ? [['1', '1st of the match'], ['2', '2nd of the match'], ['3', '3rd of the match'], ['4', '4th of the match']]
    : [['1', 'First innings'], ['2', 'Second innings (the chase)']]);
  fill('result', 'Any result', [['won', 'Won'], ['lost', 'Lost'], ...(tests ? [['drawn', 'Drawn']] : [])]);
  const events = new Set(data.matches.e);
  fill('event', 'Any match', [...(events.has(1) ? [['1', 'World Cups']] : []), ...(events.has(2) ? [['2', 'Champions Trophy']] : [])]);
  const years = [...new Set(data.matches.year)].sort((a, b) => a - b).map((y) => [String(y), String(y)]);
  fill('from', 'First year', years);
  fill('to', 'Last year', [...years].reverse());
  form.elements.venue.closest('label').hidden = !international; // club grounds have no home country
  form.elements.event.closest('label').hidden = events.size < 2;
  if (!international) form.elements.venue.value = '';
}

function read() {
  const value = (name) => form.elements[name].value;
  const q = Object.fromEntries(FILTERS.map((name) => [name, value(name)]));
  q.format = value('format');
  q.list = value('list');
  q.rank = value('rank');
  q.reverse = form.dataset.reverse === 'true';
  q.qualifyMin = Math.max(1, Number(value('qualifyMin')) || 1);
  q.min = Math.max(q.list === 'innings' ? 0 : 1, Number(value('min')) || 0);
  q.conditions = [...$('conditions').children].map((row) => {
    const [stat, op, input] = row.querySelectorAll('select, input');
    return { stat: stat.value, op: op.value, value: input.value };
  });
  return q;
}

// ---------- The question in the address bar ----------

function toUrl(q) {
  const params = new URLSearchParams({ format: q.format });
  for (const c of q.conditions) if (c.value !== '') params.append('if', `${c.stat}.${c.op}.${c.value}`);
  if (q.conditions.some((c) => c.value !== '')) params.set('qualifyMin', q.qualifyMin);
  for (const name of FILTERS) if (q[name]) params.set(name, q[name]);
  if (q.list === 'innings') params.set('list', 'innings');
  params.set('rank', q.rank);
  params.set('min', q.min);
  if (q.reverse) params.set('reverse', '1');
  return `?${params}`;
}

async function fromUrl(search) {
  const params = new URLSearchParams(search);
  const known = index.formats.some((f) => f.id === params.get('format'));
  form.elements.format.value = known ? params.get('format') : DEFAULTS.format;
  await load();
  $('conditions').replaceChildren();
  for (const text of params.getAll('if')) {
    const [stat, op, ...value] = text.split('.');
    if (STATS[stat]) addCondition({ stat, op: op === 'max' ? 'max' : 'min', value: value.join('.') });
  }
  for (const name of FILTERS) {
    if (name === 'ground') fillGrounds();
    form.elements[name].value = params.get(name) ?? '';
    if (form.elements[name].selectedIndex < 0) form.elements[name].value = '';
  }
  form.elements.list.value = params.get('list') === 'innings' ? 'innings' : 'players';
  switchList();
  form.dataset.reverse = String(params.get('reverse') === '1');
  if (ranks()[params.get('rank')]) form.elements.rank.value = params.get('rank');
  form.elements.qualifyMin.value = Number(params.get('qualifyMin')) || DEFAULTS.qualifyMin;
  form.elements.min.value = listsInnings() ? inningsMinimum() : DEFAULTS.min;
  if (params.has('min')) form.elements.min.value = Math.max(0, Number(params.get('min')) || 0);
  if ([...$('more').querySelectorAll('select')].some((s) => s.value)) $('more').open = true;
  update({ keepUrl: true });
}

// ---------- The answer in words ----------

const text = (name) => form.elements[name].selectedOptions[0].textContent;

function sentence(q) {
  const stat = ranks()[q.rank];
  const batting = stat.side === 'bat';
  const label = index.formats.find((f) => f.id === q.format).label;
  const who = [q.hand && `${q.hand.toLowerCase()}-handed`, q.type && !batting && q.type.toLowerCase()].filter(Boolean).join(' ');
  const innings = q.list === 'innings';
  const noun = batting ? 'batters' : 'bowlers';
  const conditions = q.conditions.filter((c) => c.value !== '').map((c) => `${STATS[c.stat].label.toLowerCase()} ${c.op === 'max' ? 'of at most' : 'of at least'} ${c.value}`);
  const where = [
    q.ground ? `at ${q.ground}` : q.country && `in ${q.country === 'England & Wales' ? 'England and Wales' : q.country === 'United Arab Emirates' ? 'the UAE' : q.country === 'West Indies' ? 'the West Indies' : text('country')}`,
    q.team && `for ${q.team}`,
    q.against && `against ${q.against}`,
    q.venue && { home: 'at home', away: 'away', neutral: 'on neutral ground' }[q.venue],
    q.event && `at ${text('event').replace('Champions', 'the Champions')}`,
    q.innings && { 1: 'in the first innings', 2: 'in the second innings', 3: 'in the third innings', 4: 'in the fourth innings' }[q.innings],
    q.position && batting && (q.position === '1-2' ? 'opening the batting' : `batting ${text('position').toLowerCase()}`),
    q.result && `in matches ${{ won: 'won', lost: 'lost', drawn: 'drawn' }[q.result]}`,
    (q.from || q.to) && (q.from && q.to ? (q.from === q.to ? `in ${q.from}` : `from ${q.from} to ${q.to}`) : q.from ? `since ${q.from}` : `up to ${q.to}`),
  ].filter(Boolean);
  const start = `${innings ? 'single innings by ' : ''}${who ? `${who} ${noun}` : noun}`;
  const order = q.reverse ? (stat.low ? 'highest' : 'lowest') : stat.low ? 'lowest' : 'highest';
  return `${start[0].toUpperCase()}${start.slice(1)}${conditions.length ? ` with a career ${conditions.join(' and ')}` : ''}, by ${stat.label.toLowerCase().replace(/^highest score$/, 'top score')}${where.length ? ` ${where.join(', ')}` : ''} (${label}, ${INNINGS[q.rank]?.side === 'bowl' && q.rank === 'figures' ? (q.reverse ? 'worst' : 'best') : order} first)`;
}

// ---------- The table ----------

const COLUMNS = {
  bat: ['innings', 'runs', 'average', 'strikeRate', 'hundreds', 'fifties', 'highest', 'fours', 'sixes', 'ducks'],
  bowl: ['bowlInnings', 'wickets', 'bowlAverage', 'economy', 'bowlStrikeRate', 'fiveFors', 'best'],
};
const short = (key) => STATS[key].short ?? STATS[key].label;

function columns(q) {
  const { side } = ranks()[q.rank];
  if (q.list === 'innings') return { side, rest: Object.keys(INNINGS).filter((key) => INNINGS[key].side === side && key !== q.rank), career: [] };
  const rest = COLUMNS[side].filter((key) => key !== q.rank);
  // What got a player in, over their whole record, when it says something the other columns don't
  const career = [...new Set(q.conditions.filter((c) => c.value !== '').map((c) => c.stat))];
  return { side, rest, career };
}

function drawHead(q) {
  const { rest, career } = columns(q);
  const stats = ranks();
  const sortable = (key) => {
    const button = el('button', { type: 'button', textContent: stats[key].short ?? stats[key].label, title: stats[key].label });
    button.addEventListener('click', () => {
      form.dataset.reverse = String(form.elements.rank.value === key && form.dataset.reverse !== 'true');
      if (listsInnings() && form.elements.rank.value !== key) {
        form.elements.rank.value = key;
        form.elements.min.value = inningsMinimum();
      }
      form.elements.rank.value = key;
      update();
      $('head').querySelector('[aria-sort] button')?.focus();
    });
    const th = el('th', { scope: 'col', className: 'num' }, button);
    if (key === q.rank) th.setAttribute('aria-sort', Boolean(stats[key].low) !== q.reverse ? 'ascending' : 'descending');
    return th;
  };
  $('head').replaceChildren(
    el('tr', {},
      el('th', { scope: 'col', className: 'place', 'aria-label': 'Rank', textContent: '#' }),
      el('th', { scope: 'col', textContent: q.list === 'innings' ? 'Innings' : 'Player' }),
      sortable(q.rank),
      ...career.map((key) => el('th', { scope: 'col', className: 'num', textContent: `Career ${short(key).toLowerCase()}`, title: `${STATS[key].label} over every match in this format` })),
      ...rest.map(sortable)),
  );
}

const teamsOf = (totals) => [...totals.teams].map((t) => data.teams[t]).join(', ');
const years = (t) => (t.from === t.to ? `${t.from}` : `${t.from}\u2060–\u2060${t.to}`);

function playerRow(x) {
  const { side, rest, career } = columns(query);
  const [name] = data.players[x.p];
  const button = el('button', { type: 'button', className: 'player', textContent: name });
  button.setAttribute('aria-expanded', 'false');
  const row = el('tr', {},
    el('td', { className: 'place', textContent: x.place }),
    el('td', { className: 'who' }, button, el('span', { className: 'sub', textContent: `${teamsOf(x.totals)}, ${years(x.totals)}` })),
    el('td', { className: 'num lead', textContent: format(query.rank, x.totals) }),
    ...career.map((key) => el('td', { className: 'num', textContent: format(key, x.overall[STATS[key].side]) })),
    ...rest.map((key) => el('td', { className: 'num', textContent: format(key, x.totals) })));
  let detail;
  button.addEventListener('click', () => {
    if (!detail) row.after((detail = detailRow(x, side, row.children.length)));
    else detail.hidden = !detail.hidden;
    button.setAttribute('aria-expanded', String(!detail.hidden));
  });
  return row;
}

/** One innings: who, against whom, where and when, then its figures. */
function inningsRow(x) {
  const { side, rest } = columns(query);
  const rows = side === 'bat' ? data.batting : data.bowling;
  const { matches } = data;
  const m = rows.match[x.k];
  const [own, other] = rows.s[x.k] ? [matches.b[m], matches.a[m]] : [matches.a[m], matches.b[m]];
  return el('tr', {},
    el('td', { className: 'place', textContent: x.place }),
    el('td', { className: 'who who--innings' },
      el('b', { className: 'player-name', textContent: data.players[x.p][0] }),
      el('span', { className: 'sub', textContent: `${data.teams[own]} v ${data.teams[other]}` }),
      el('span', { className: 'sub', textContent: `${data.grounds[matches.g[m]][0]}, ${day(matches.date[m])}` })),
    el('td', { className: 'num lead', textContent: INNINGS[query.rank].show(rows, x.k) }),
    ...rest.map((key) => el('td', { className: 'num', textContent: INNINGS[key].show(rows, x.k) })));
}

/** What's behind a player's figures: their details, whole record, and best innings among the matches chosen. */
function detailRow(x, side, span) {
  const [name, full, hand, type] = data.players[x.p];
  const { matches } = data;
  const rows = side === 'bat' ? data.batting : data.bowling;
  const score = (k) => (side === 'bat' ? rows.r[k] + (rows.o[k] ? 0 : 0.5) : rows.w[k] - rows.r[k] / 1000);
  const best = [...x.totals.rows].sort((a, b) => score(b) - score(a)).slice(0, 10);
  const facts = [full && full !== name && full, hand && `bats ${hand.toLowerCase()}-handed`, type && `bowls ${type.toLowerCase()}`].filter(Boolean).join(', ');
  const whole = x.overall[side];
  const record = side === 'bat'
    ? `${plural(whole.n, 'innings', 'innings')}, ${plural(whole.r, 'run')}, average ${format('average', whole)}, strike rate ${format('strikeRate', whole)}`
    : `${plural(whole.n, 'innings', 'innings')}, ${plural(whole.w, 'wicket')}, average ${format('bowlAverage', whole)}, economy ${format('economy', whole)}`;
  const list = best.map((k) => {
    const m = rows.match[k];
    const opponent = data.teams[rows.s[k] ? matches.a[m] : matches.b[m]];
    const figures = side === 'bat'
      ? `${rows.r[k]}${rows.o[k] ? '' : '*'}${rows.b[k] >= 0 ? ` (${rows.b[k]})` : ''}`
      : `${rows.w[k]}/${rows.r[k]} (${Math.floor(rows.b[k] / 6)}${rows.b[k] % 6 ? `.${rows.b[k] % 6}` : ''} ov)`;
    return el('li', {}, el('b', { textContent: figures }), ` v ${opponent}, ${data.grounds[matches.g[m]][0]}, ${day(matches.date[m])}`);
  });
  return el('tr', { className: 'detail' }, el('td', { colSpan: span }, el('div', {},
    facts && el('p', { textContent: `${facts[0].toUpperCase()}${facts.slice(1)}.` }),
    el('p', {}, el('b', { textContent: 'Whole record ' }), `${record}.`),
    el('p', {}, el('b', { textContent: x.totals.n > 10 ? `Best 10 of ${x.totals.n} innings here` : 'Innings here, best first' })),
    el('ol', {}, ...list))));
}

function draw() {
  const find = $('find').value.trim().toLowerCase();
  const matching = find ? players.filter((x) => data.players[x.p].slice(0, 2).some((n) => n.toLowerCase().includes(find))) : players;
  $('rows').replaceChildren(...matching.slice(0, shown).map(query.list === 'innings' ? inningsRow : playerRow));
  $('table').hidden = matching.length === 0;
  $('none').hidden = matching.length > 0;
  $('none').textContent = find && players.length
    ? `No one called “${$('find').value.trim()}” is in this list.`
    : 'No one fits all of that. Try a lower minimum, or fewer filters.';
  $('show-more').hidden = matching.length <= shown;
  $('show-more').textContent = `Show ${Math.min(50, matching.length - shown)} more`;
  $('count').textContent = query.list === 'innings' ? plural(matching.length, 'innings', 'innings') : plural(matching.length, 'player');
}

function coverage(q) {
  const f = index.formats.find((x) => x.id === q.format);
  const gaps = f.missing > 0 ? ` Cricsheet knows of ${f.missing} more from that time that it doesn’t have, the latest from ${f.lastMissing}.` : '';
  return `${plural(f.matches, 'match', 'matches')}, ${day(f.from)} to ${day(f.to)}.${gaps}${f.note ? ` ${f.note}` : ''}`;
}

function update({ keepUrl = false } = {}) {
  query = read();
  shown = PAGE;
  const stat = ranks()[query.rank];
  const batting = stat.side === 'bat';
  form.elements.position.closest('label').hidden = !batting;
  $('qualify-min').hidden = query.conditions.length === 0;
  $('add-condition').hidden = query.conditions.length >= 3;
  $('add-condition').lastChild.textContent = query.conditions.length ? 'Add another' : 'Add a condition';
  $('min-unit').textContent = stat.unit ?? (batting ? 'innings batted' : 'innings bowled');
  players = query.list === 'innings' ? answerInnings(data, query) : answer(data, query);
  $('question').textContent = sentence(query);
  $('coverage').textContent = coverage(query);
  drawHead(query);
  draw();
  const url = toUrl(query);
  for (const a of document.querySelectorAll('#examples a')) a.toggleAttribute('aria-current', new URLSearchParams(a.search).toString() === url.slice(1));
  if (!keepUrl) history.replaceState(null, '', url);
}

// ---------- Loading ----------

async function load() {
  const id = form.elements.format.value;
  if (!loaded.has(id)) {
    $('status').textContent = 'Loading…';
    $('status').hidden = false;
    const res = await fetch(`data/${id}.json?v=${index.updated}`);
    if (!res.ok) throw new Error(`${res.status} for ${id}`);
    loaded.set(id, unpack(await res.json()));
    $('status').hidden = true;
  }
  if (form.elements.format.value !== id) return; // another format was picked meanwhile
  data = loaded.get(id);
  fillControls();
}

const failed = () => {
  $('status').hidden = false;
  $('status').textContent = 'The figures didn’t load. Check your connection and refresh the page.';
};

function listen() {
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('input', (e) => {
    if (e.target.name === 'format') return load().then(() => data === loaded.get(form.elements.format.value) && update()).catch(failed);
    if (e.target.name === 'country') fillGrounds();
    if (e.target.name === 'list') switchList();
    if (e.target.name === 'rank') {
      form.dataset.reverse = 'false';
      if (listsInnings()) form.elements.min.value = inningsMinimum();
    }
    update();
  });
  $('add-condition').addEventListener('click', () => {
    const input = addCondition();
    update();
    input.focus();
  });
  $('clear').addEventListener('click', () => fromUrl(`?format=${form.elements.format.value}&list=${form.elements.list.value}&rank=${form.elements.rank.value}`).then(() => update()).catch(failed));
  $('find').addEventListener('input', () => {
    shown = PAGE;
    draw();
  });
  $('show-more').addEventListener('click', () => {
    const next = shown;
    shown += 50;
    draw();
    $('rows').querySelectorAll('.player')[next]?.focus({ preventScroll: true });
  });
  $('share').addEventListener('click', async () => {
    const url = new URL(toUrl(query), location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      $('share').textContent = 'Link copied';
    } catch {
      $('share').textContent = 'Copy it from the address bar';
    }
    setTimeout(() => ($('share').textContent = 'Copy link'), 2500);
  });
  $('examples').addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    history.pushState(null, '', a.search);
    fromUrl(a.search).then(() => $('results').scrollIntoView()).catch(failed);
  });
  addEventListener('popstate', () => fromUrl(location.search || $('examples').querySelector('a').search).catch(failed));
}

try {
  index = await (await fetch('data/index.json', { cache: 'no-cache' })).json();
  const group = (label, test) => el('optgroup', { label }, ...index.formats.filter(test).map((f) => option(f.id, f.label)));
  const women = (f) => /women|wbbl/.test(f.id);
  form.elements.format.replaceChildren(group('Men', (f) => !women(f)), group('Women', women));
    $('updated').textContent = day(Number(index.updated.replaceAll('-', '')));
  listen();
  await fromUrl(location.search || $('examples').querySelector('a').search);
} catch {
  failed();
}
