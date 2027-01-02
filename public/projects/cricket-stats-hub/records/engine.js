// The sums behind the records finder. No page code in here, so scripts/check-cricket-records.mjs can run it in Node.
// Data files come from generate_explorer_data.R in CricketStatsHub, which documents their layout.

const ratio = (a, b, scale = 1) => (b > 0 ? (a / b) * scale : null);

// Every figure a player can be ranked by or asked to meet. `low`: a smaller number is better.
// `dp`: decimals shown. A strike rate needs balls faced in at least nine innings out of ten.
export const STATS = {
  runs: { side: 'bat', label: 'Runs', value: (t) => t.r },
  average: { side: 'bat', label: 'Batting average', short: 'Ave', dp: 2, value: (t) => ratio(t.r, t.o) },
  strikeRate: { side: 'bat', label: 'Batting strike rate', short: 'SR', dp: 2, value: (t) => (t.untimed > t.n / 10 ? null : ratio(t.r - t.untimedRuns, t.b, 100)) },
  hundreds: { side: 'bat', label: 'Hundreds', short: '100s', value: (t) => t.hundreds },
  fifties: { side: 'bat', label: 'Fifties', short: '50s', value: (t) => t.fifties },
  highest: { side: 'bat', label: 'Highest score', short: 'High', value: (t) => t.high, show: (t) => `${Math.floor(t.high)}${t.high % 1 ? '*' : ''}` },
  sixes: { side: 'bat', label: 'Sixes', short: '6s', value: (t) => t.x },
  fours: { side: 'bat', label: 'Fours', short: '4s', value: (t) => t.f },
  ducks: { side: 'bat', label: 'Ducks', value: (t) => t.ducks },
  innings: { side: 'bat', label: 'Innings batted', short: 'Inns', value: (t) => t.n },
  wickets: { side: 'bowl', label: 'Wickets', short: 'Wkts', value: (t) => t.w },
  bowlAverage: { side: 'bowl', label: 'Bowling average', short: 'Ave', dp: 2, low: true, value: (t) => ratio(t.r, t.w) },
  economy: { side: 'bowl', label: 'Economy rate', short: 'Econ', dp: 2, low: true, value: (t) => ratio(t.r, t.b, 6) },
  bowlStrikeRate: { side: 'bowl', label: 'Bowling strike rate', short: 'SR', dp: 1, low: true, value: (t) => ratio(t.b, t.w) },
  fiveFors: { side: 'bowl', label: 'Five-wicket innings', short: '5w', value: (t) => t.fives },
  best: { side: 'bowl', label: 'Best bowling', short: 'Best', value: (t) => t.best, show: (t) => (t.best === null ? '–' : `${Math.ceil(t.best)}/${Math.round((Math.ceil(t.best) - t.best) * 1000)}`) },
  bowlInnings: { side: 'bowl', label: 'Innings bowled', short: 'Inns', value: (t) => t.n },
};

// What a single innings can be ranked by: row k of data.batting or data.bowling. `unit`: what its minimum counts.
export const INNINGS = {
  score: { side: 'bat', label: 'Highest score', short: 'Score', unit: 'runs', value: (r, k) => r.r[k] + (r.o[k] ? 0 : 0.5), show: (r, k) => `${r.r[k]}${r.o[k] ? '' : '*'}` },
  scoreRate: { side: 'bat', label: 'Strike rate', short: 'SR', unit: 'runs', value: (r, k) => (r.b[k] > 0 ? (r.r[k] / r.b[k]) * 100 : null), show: (r, k) => (r.b[k] > 0 ? ((r.r[k] / r.b[k]) * 100).toFixed(2) : '–') },
  balls: { side: 'bat', label: 'Balls faced', short: 'Balls', unit: 'runs', value: (r, k) => (r.b[k] >= 0 ? r.b[k] : null), show: (r, k) => (r.b[k] >= 0 ? String(r.b[k]) : '–') },
  inningsFours: { side: 'bat', label: 'Fours', short: '4s', unit: 'runs', value: (r, k) => r.f[k], show: (r, k) => String(r.f[k]) },
  inningsSixes: { side: 'bat', label: 'Sixes', short: '6s', unit: 'runs', value: (r, k) => r.x[k], show: (r, k) => String(r.x[k]) },
  figures: { side: 'bowl', label: 'Best bowling', short: 'Figures', unit: 'balls', value: (r, k) => r.w[k] - r.r[k] / 1000, show: (r, k) => `${r.w[k]}/${r.r[k]}` },
  inningsEconomy: { side: 'bowl', label: 'Economy rate', short: 'Econ', unit: 'balls', low: true, value: (r, k) => ratio(r.r[k], r.b[k], 6), show: (r, k) => (r.b[k] ? ((r.r[k] / r.b[k]) * 6).toFixed(2) : '–') },
  conceded: { side: 'bowl', label: 'Runs conceded', short: 'Runs', unit: 'balls', value: (r, k) => r.r[k], show: (r, k) => String(r.r[k]) },
  delivered: { side: 'bowl', label: 'Balls bowled', short: 'Balls', /* not overs: they've been 4, 5, 6 and 8 balls long */ unit: 'balls', value: (r, k) => r.b[k], show: (r, k) => String(r.b[k]) },
};

export const format = (key, totals) => {
  const stat = STATS[key];
  const v = totals ? stat.value(totals) : null;
  if (v === null || v === undefined) return '–';
  return stat.show ? stat.show(totals) : stat.dp ? v.toFixed(stat.dp) : v.toLocaleString('en-AU');
};

export const REGIONS = {
  'region:asia': {
    label: 'Asia',
    countries: ['Bangladesh', 'Bhutan', 'Cambodia', 'China', 'Hong Kong', 'India', 'Indonesia', 'Japan', 'Malaysia', 'Nepal', 'Oman', 'Pakistan', 'Qatar', 'Singapore', 'South Korea', 'Sri Lanka', 'Thailand', 'United Arab Emirates'],
  },
  'region:sena': { label: 'South Africa, England, New Zealand and Australia', countries: ['South Africa', 'England & Wales', 'New Zealand', 'Australia'] },
};

// A team's home is the country of the same name, except these
const HOMES = { England: 'England & Wales' };

/** Undo the compression: match numbers are stored as steps, and host countries sit behind the grounds. */
export function unpack(data) {
  for (const rows of [data.batting, data.bowling]) {
    let at = 0;
    rows.match = Int32Array.from(rows.m, (step) => (at += step));
  }
  const { matches, grounds, countries, teams } = data;
  matches.country = matches.g.map((g) => countries[grounds[g][1]]);
  matches.year = matches.date.map((d) => Math.floor(d / 10000));
  data.homes = teams.map((t) => HOMES[t] ?? t);
  return data;
}

const empty = { bat: () => ({ n: 0, r: 0, b: 0, f: 0, x: 0, o: 0, untimed: 0, untimedRuns: 0, high: -1, hundreds: 0, fifties: 0, ducks: 0 }), bowl: () => ({ n: 0, b: 0, r: 0, w: 0, fives: 0, best: null }) };

/** Totals per player over the innings `keep` accepts: a Map of player index to totals with team, year and row details. */
export function total(data, side, keep = () => true) {
  const rows = side === 'bat' ? data.batting : data.bowling;
  const { matches } = data;
  const out = new Map();
  for (let k = 0; k < rows.p.length; k++) {
    if (!keep(k, rows.match[k], rows)) continue;
    const m = rows.match[k];
    let t = out.get(rows.p[k]);
    if (!t) out.set(rows.p[k], (t = { ...empty[side](), rows: [], teams: new Set(), from: matches.year[m], to: 0 }));
    t.n++;
    t.rows.push(k);
    t.to = matches.year[m];
    t.teams.add(rows.s[k] ? matches.b[m] : matches.a[m]);
    t.r += rows.r[k];
    if (rows.b[k] >= 0) t.b += rows.b[k];
    else {
      // Old scorecards often leave out balls faced: such innings can't count towards a strike rate
      t.untimed++;
      t.untimedRuns += rows.r[k];
    }
    if (side === 'bat') {
      const r = rows.r[k];
      t.f += rows.f[k];
      t.x += rows.x[k];
      t.o += rows.o[k];
      if (r >= 100) t.hundreds++;
      else if (r >= 50) t.fifties++;
      if (r === 0 && rows.o[k]) t.ducks++;
      t.high = Math.max(t.high, r + (rows.o[k] ? 0 : 0.5)); // 120* outranks 120
    } else {
      t.w += rows.w[k];
      if (rows.w[k] >= 5) t.fives++;
      const figures = rows.w[k] - rows.r[k] / 1000; // 5/20 outranks 5/30
      if (t.best === null || figures > t.best) t.best = figures;
    }
  }
  return out;
}

/** A test for one innings, from the "in matches" filters. Empty filters are ignored. */
export function matchFilter(data, q) {
  const { matches, grounds, teams, homes } = data;
  const tests = [];
  if (q.country) {
    const wanted = new Set(REGIONS[q.country]?.countries ?? [q.country]);
    tests.push((k, m) => wanted.has(matches.country[m]));
  }
  if (q.ground) tests.push((k, m) => grounds[matches.g[m]][0] === q.ground);
  if (q.from) tests.push((k, m) => matches.year[m] >= +q.from);
  if (q.to) tests.push((k, m) => matches.year[m] <= +q.to);
  if (q.event) tests.push((k, m) => matches.e[m] === +q.event);
  if (q.team) tests.push((k, m, rows) => teams[rows.s[k] ? matches.b[m] : matches.a[m]] === q.team);
  if (q.against) tests.push((k, m, rows) => teams[rows.s[k] ? matches.a[m] : matches.b[m]] === q.against);
  if (q.innings) tests.push((k, m, rows) => rows.i[k] === +q.innings);
  if (q.position) {
    const [lo, hi] = q.position.split('-').map(Number);
    tests.push((k, m, rows) => !rows.n || (rows.n[k] >= lo && rows.n[k] <= (hi || lo)));
  }
  if (q.venue) {
    tests.push((k, m, rows) => {
      const [own, other] = rows.s[k] ? [matches.b[m], matches.a[m]] : [matches.a[m], matches.b[m]];
      const where = matches.country[m] === homes[own] ? 'home' : matches.country[m] === homes[other] ? 'away' : 'neutral';
      return where === q.venue;
    });
  }
  if (q.result) {
    tests.push((k, m, rows) => {
      const w = matches.w[m];
      return q.result === 'won' ? w === rows.s[k] : q.result === 'lost' ? w === 1 - rows.s[k] : w === 2;
    });
  }
  return (k, m, rows) => tests.every((t) => t(k, m, rows));
}

const wholeRecords = (data) => ({ bat: (data.wholeBat ??= total(data, 'bat')), bowl: (data.wholeBowl ??= total(data, 'bowl')) });

/** A test for one player, from the "players who" conditions, judged on their whole record. */
function playerFilter(data, q) {
  const whole = wholeRecords(data);
  const conditions = q.conditions.filter((c) => STATS[c.stat] && c.value !== '' && Number.isFinite(+c.value));
  return (p) => {
    const [, , hand, type] = data.players[p];
    if (q.hand && hand !== q.hand) return false;
    if (q.type && !(q.type === 'Pace' ? type.endsWith('pace') : q.type === 'Spin' ? type && !type.endsWith('pace') : type === q.type)) return false;
    return conditions.every((c) => {
      const t = whole[STATS[c.stat].side].get(p);
      if (!t || t.n < q.qualifyMin) return false;
      const v = STATS[c.stat].value(t);
      return v !== null && (c.op === 'max' ? v <= +c.value : v >= +c.value);
    });
  };
}

/** Sort best first and number the places, equal figures sharing one. `tie` orders those. */
function rank(list, direction, tie) {
  list.sort((a, b) => direction * (a.value - b.value) || tie(a, b));
  list.forEach((x, i) => (x.place = i && list[i - 1].value === x.value ? list[i - 1].place : i + 1));
  return list;
}

/** The same question about single innings: rows as { p, k, value, place }, k being the row in data.batting or data.bowling. */
export function answerInnings(data, q) {
  const stat = INNINGS[q.rank];
  const rows = stat.side === 'bat' ? data.batting : data.bowling;
  const keep = matchFilter(data, q);
  const qualifies = playerFilter(data, q);
  const allowed = data.players.map((_, p) => qualifies(p));
  const list = [];
  for (let k = 0; k < rows.p.length; k++) {
    if (!allowed[rows.p[k]] || (stat.unit === 'runs' ? rows.r[k] : rows.b[k]) < q.min || !keep(k, rows.match[k], rows)) continue;
    const value = stat.value(rows, k);
    if (value !== null) list.push({ p: rows.p[k], k, value });
  }
  return rank(list, (stat.low ? 1 : -1) * (q.reverse ? -1 : 1), (a, b) => a.k - b.k); // the earlier innings first
}

/**
 * Answer a question: who qualifies over their whole record, then how they rank in the matches chosen.
 * Returns players as { p, totals, overall: { bat, bowl } }, best first, equal figures sharing a rank.
 */
export function answer(data, q) {
  const whole = wholeRecords(data);
  const stat = STATS[q.rank];
  const qualifies = playerFilter(data, q);
  const players = [];
  for (const [p, totals] of total(data, stat.side, matchFilter(data, q))) {
    if (totals.n < q.min || stat.value(totals) === null || !qualifies(p)) continue;
    players.push({ p, totals, value: stat.value(totals), overall: { bat: whole.bat.get(p), bowl: whole.bowl.get(p) } });
  }
  return rank(players, (stat.low ? 1 : -1) * (q.reverse ? -1 : 1),
    (a, b) => b.totals.n - a.totals.n || data.players[a.p][0].localeCompare(data.players[b.p][0]));
}
