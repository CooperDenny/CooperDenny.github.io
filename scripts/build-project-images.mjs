// Draws the project pictures that aren't screenshots (D44), at 2x of their largest display size:
//   brownlow.webp   the 2024 report's top five, predicted and actual votes
//   arbitrage.webp  the arbitrage report's markets, by what backing every outcome costs
//   cricket-stats-hub.webp  the records finder answering its opening question
// The charts read the published reports, so they can't disagree with them. Run by hand after re-knitting
// either report, look at the result, and commit it:
//   node scripts/build-project-images.mjs
// The other three (eildon-park, pedestrians, property) are screenshots, replaced by hand.
// Then draws public/images/share/<slug>.jpg for every project page: its link-preview card, title beside picture (D46).

import { mkdir, readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome, runChrome, withServer } from './lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const [WIDTH, HEIGHT] = [960, 540];

const chrome = findChrome();
if (!chrome) throw new Error('Chrome not found. Install Chrome or set CHROME_PATH.');
const readJson = async (...path) => JSON.parse(await readFile(join(ROOT, ...path), 'utf8'));
const site = await readJson('config', 'site.json');
const who = await readJson('content', 'identity.json');
const { pages } = await readJson('content', 'projects.json');

/** The first data table in a report that has every named column, as one object per row. */
async function table(slug, columns) {
  const page = await readFile(join(PUBLIC, 'projects', slug, 'index.html'), 'utf8');
  for (const [, json] of page.matchAll(/<script type="application\/json" data-for="[^"]+">(.*?)<\/script>/gs)) {
    const { container = '', data } = JSON.parse(json).x ?? {};
    const heads = [...container.matchAll(/<th>(.*?)<\/th>/g)].map((m) => m[1]);
    if (!columns.every((c) => heads.includes(c))) continue;
    return data[0].map((_, row) => Object.fromEntries(columns.map((c) => [c, data[heads.indexOf(c)][row]])));
  }
  throw new Error(`${slug}: no table with ${columns.join(', ')}`);
}

const sheet = (css, body) => `<!DOCTYPE html>
<meta charset="utf-8">
<link rel="stylesheet" href="/tokens.css">
<link rel="stylesheet" href="${site.fontsHref}">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: ${WIDTH}px; height: ${HEIGHT}px; padding: 44px 52px; background: var(--bg-alt); color: var(--text);
         font: 500 27px/1.3 var(--font-sans); font-variant-numeric: tabular-nums; }
  h1 { font: 700 32px/1.2 var(--font-sans); }
  .muted { color: var(--text-muted); }
  ${css}
</style>
${body}`;

// Brownlow: one line per player, predicted against actual, from zero.
const MAX_VOTES = 50;
const at = (v) => `${(100 * v) / MAX_VOTES}%`;
// Photos are the board's own copies (scripts/copy-brownlow-board.py), each from that season.
const board = await readFile(join(PUBLIC, 'projects', 'afl-brownlow-2026', 'board', 'index.html'), 'utf8');
const photos = JSON.parse(board.match(/var SEASON_PHOTOS = (\{.*\});/)[1]);
const photo = (year, name) => {
  if (!photos[year]?.[name]) throw new Error(`No ${year} photo of ${name} on the board`);
  return `/projects/afl-brownlow-2026/board/${photos[year][name]}`;
};
const leaderboard = async (year) => sheet(
  `.key { display: flex; gap: 32px; margin: 8px 0 20px; }
   .key span { display: flex; align-items: center; gap: 12px; }
   .dot { width: 24px; height: 24px; border-radius: 50%; border: 5px solid var(--text); background: var(--bg-alt); }
   .dot--model { background: var(--accent); border-color: var(--accent); }
   li { display: grid; grid-template-columns: 60px 240px 1fr 40px 40px; align-items: center; gap: 14px; height: 68px; }
   li img { width: 60px; height: 60px; border-radius: 50%; background: var(--surface-2); }
   ul { padding: 0; list-style: none; }
   .line { position: relative; height: 2px; background: var(--rule); }
   .line i { position: absolute; top: 50%; transform: translate(-50%, -50%); }
   .line b { position: absolute; top: -2px; height: 6px; background: var(--text-faint); }
   .n { text-align: right; } .n--model { color: var(--accent); font-weight: 700; }`,
  `<h1>Votes per player, ${year}: the model’s top five</h1>
   <p class="key"><span><i class="dot dot--model"></i>Predicted</span><span><i class="dot"></i>Actual</span></p>
   <ul>${(await table(`afl-brownlow-${year}`, ['Player', 'Predicted.Votes', 'Actual.Votes']))
     .slice(0, 5)
     .map(({ Player: name, 'Predicted.Votes': p, 'Actual.Votes': a }) => `<li><img src="${photo(year, name)}" alt=""><span>${name}</span>
       <span class="line"><b style="left:${at(Math.min(p, a))};width:${at(Math.abs(p - a))}"></b>
         <i class="dot" style="left:${at(a)}"></i><i class="dot dot--model" style="left:${at(p)}"></i></span>
       <span class="n n--model">${p}</span><span class="n">${a}</span></li>`)
     .join('')}</ul>`,
);

// Arbitrage: each market once, by the cost of covering every outcome at the best prices. Under $100 is an arbitrage.
const KEY = ['sport', 'commence_time', 'home_team', 'away_team', 'market'];
const rows = await table('h2h-arbitrage-finder', KEY);
const costs = [...new Map(rows.map((r) => [KEY.map((k) => r[k]).join('|'), r.market])).values()];
const [FROM, TO] = [99, 108];
const bins = Array.from({ length: (TO - FROM) * 2 }, (_, i) => ({ from: FROM + i / 2, n: 0 }));
if (Math.min(...costs) < FROM) throw new Error(`A market costs under $${FROM}: widen the chart's range`);
for (const c of costs) if (c < TO) bins[Math.floor((c - FROM) * 2)].n += 1;
const dearer = costs.filter((c) => c >= TO).length; // drawn apart, so it isn't read as one more $0.50 step
const under = costs.filter((c) => c < 100).length;
const tallest = Math.max(dearer, ...bins.map((b) => b.n));
const arbitrage = sheet(
  `.row { display: grid; grid-template-columns: 1fr 72px; gap: 40px; }
   .plot { position: relative; display: flex; align-items: flex-end; gap: 4px; height: 290px; margin-top: 28px;
           border-bottom: 2px solid var(--text-faint); }
   .plot i { flex: 1; border-radius: 4px 4px 0 0; background: var(--text-faint); }
   .plot i.under { background: var(--accent); }
   .even { position: absolute; left: ${(100 * (100 - FROM)) / (TO - FROM)}%; top: 0; bottom: 0; border-left: 3px dashed var(--text); }
   .even span { position: absolute; left: 14px; top: -6px; white-space: nowrap; font-weight: 700; background: var(--bg-alt); padding-right: 8px; }
   .axis { position: relative; height: 40px; }
   .axis span { position: absolute; top: 6px; transform: translateX(-50%); }`,
  `<h1>Cost of a guaranteed $100 back, ${costs.length} markets</h1>
   <p class="muted">Under $100 is a guaranteed profit: <strong style="color:var(--accent)">${under} market${under === 1 ? '' : 's'}</strong></p>
   <div class="row"><div class="plot">${bins
     .map((b) => `<i class="${b.from < 100 ? 'under' : ''}" style="height:${b.n ? `max(6px, ${(100 * b.n) / tallest}%)` : 0}"></i>`)
     .join('')}<div class="even"><span>Break-even</span></div></div>
   <div class="plot"><i style="height:${(100 * dearer) / tallest}%"></i></div></div>
   <div class="row"><div class="axis muted">${[100, 102, 104, 106, 108]
     .map((v) => `<span style="left:${(100 * (v - FROM)) / (TO - FROM)}%">$${v}</span>`)
     .join('')}</div><div class="axis muted"><span style="left:50%">More</span></div></div>`,
);

// CricketStatsHub: the top five of the records finder's opening question, worked out by the finder's own engine.
const RECORDS = join(PUBLIC, 'projects', 'cricket-stats-hub', 'records');
const engine = await import(`data:text/javascript;base64,${(await readFile(join(RECORDS, 'engine.js'))).toString('base64')}`);
const tests = engine.unpack(JSON.parse(await readFile(join(RECORDS, 'data', 'tests-men.json'), 'utf8')));
const fastest = engine.answer(tests, { conditions: [{ stat: 'average', op: 'min', value: '50' }], qualifyMin: 20, country: 'Australia', rank: 'strikeRate', min: 10 });
const statsHub = sheet(
  `p { margin: 6px 0 18px; }
   li { display: grid; grid-template-columns: 300px 1fr 92px; align-items: center; gap: 20px; height: 66px; }
   ul { padding: 0; list-style: none; }
   .bar { height: 22px; background: var(--accent); border-radius: 0 4px 4px 0; }
   .n { text-align: right; color: var(--accent); font-weight: 700; }`,
  `<h1>Who scores fastest in Australia?</h1><p class="muted">Test batters averaging 50+, by strike rate there</p>
   <ul>${fastest.slice(0, 5).map((x) => `<li><span>${tests.players[x.p][0]}</span><i class="bar" style="width:${x.value / fastest[0].value * 100}%"></i>
     <span class="n">${engine.format('strikeRate', x.totals)}</span></li>`).join('')}</ul>`,
);

const images = { brownlow: await leaderboard(2026), arbitrage, 'cricket-stats-hub': statsHub };

// Link previews. Pictures come from public/images/projects/, except three seasons only the cards need.
const CARD = { width: 1200, height: 630 };
const PICTURES = {
  'afl-brownlow-2026': 'brownlow',
  'h2h-arbitrage-finder': 'arbitrage',
  'eildon-park-cricket-club': 'eildon-park',
  'cricket-stats-hub': 'cricket-stats-hub',
  'melbourne-pedestrian-counting': 'pedestrians',
  'victorian-property-prices-dashboard': 'property',
};
const extra = {
  'afl-brownlow-2024': await leaderboard(2024),
  'afl-brownlow-2025': await leaderboard(2025),
  'afl-brownlow-2023': await leaderboard(2023),
};
const undrawn = pages.filter(({ slug }) => !PICTURES[slug] && !extra[slug]);
if (undrawn.length) throw new Error(`No picture for ${undrawn.map((p) => p.slug).join(', ')}: add it to PICTURES`);

const card = ({ slug, title }) => `<!DOCTYPE html>
<meta charset="utf-8">
<link rel="stylesheet" href="/tokens.css">
<link rel="stylesheet" href="${site.fontsHref}">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { display: grid; grid-template-columns: minmax(0, 1fr) 736px; gap: 44px; align-items: center; width: ${CARD.width}px; height: ${CARD.height}px;
         padding: 0 48px; background: var(--bg); color: var(--text); font-family: var(--font-sans); }
  h1 { font: 900 68px/0.92 var(--font-display); text-transform: uppercase; }
  p { margin-top: 28px; font-size: 30px; font-weight: 600; line-height: 1.25; color: var(--accent); }
  .frame { width: 736px; height: 414px; overflow: hidden; border: 1px solid var(--rule); border-radius: 12px; }
  .frame > * { display: block; width: ${WIDTH}px; height: ${HEIGHT}px; border: 0; transform: scale(${736 / WIDTH}); transform-origin: 0 0; }
</style>
<div><h1>${title.replace(/(?<=[a-z])(?=[A-Z])/g, '<wbr>')}</h1><p>${who.name}</p></div>
<div class="frame">${extra[slug] ? `<iframe src="/__${slug}"></iframe>` : `<img src="/images/projects/${PICTURES[slug]}.webp" alt="">`}</div>`;

const onServer = (pagesByPath, shots) =>
  withServer(
    PUBLIC,
    async (origin) => {
      // Four at a time: each is a whole Chrome.
      for (let i = 0; i < shots.length; i += 4) {
        await Promise.all(
          shots.slice(i, i + 4).map(({ path, file, width, height }) =>
            runChrome(chrome, [`--window-size=${width},${height}`, `--screenshot=${join(PUBLIC, 'images', file)}`, `${origin}${path}`]),
          ),
        );
      }
    },
    pagesByPath,
  );
const inMemory = (entries) => Object.fromEntries(entries.map(([name, html]) => [`/__${name}`, html]));

await mkdir(join(PUBLIC, 'images', 'share'), { recursive: true });
await onServer(
  inMemory(Object.entries(images)),
  Object.keys(images).map((name) => ({ path: `/__${name}`, file: `projects/${name}.webp`, width: WIDTH, height: HEIGHT })),
);
await onServer(
  inMemory([...Object.entries(extra), ...pages.map((page) => [`card-${page.slug}`, card(page)])]),
  pages.map(({ slug }) => ({ path: `/__card-${slug}`, file: `share/${slug}.jpg`, ...CARD })),
);
console.log(`✓ public/images/projects/{${Object.keys(images).join(',')}}.webp (${costs.length} markets, ${under} under $100)`);
console.log(`✓ public/images/share/: ${pages.length} link-preview cards`);
