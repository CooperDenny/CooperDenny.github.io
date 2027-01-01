// Draws the home page's project images that aren't screenshots (D44), at 2x of their largest display size:
//   brownlow.webp   the 2024 report's top five, predicted and actual votes
//   arbitrage.webp  the arbitrage report's markets, by what backing every outcome costs
//   cricket-stats-hub.webp  what the library takes in and returns
// The charts read the published reports, so they can't disagree with them. Run by hand after re-knitting
// either report, look at the result, and commit it:
//   node scripts/build-project-images.mjs
// The other three (eildon-park, pedestrians, property) are screenshots, replaced by hand.

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome, runChrome, withServer } from './lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const [WIDTH, HEIGHT] = [960, 540];

const chrome = findChrome();
if (!chrome) throw new Error('Chrome not found. Install Chrome or set CHROME_PATH.');
const site = JSON.parse(await readFile(join(ROOT, 'config', 'site.json'), 'utf8'));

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
const votes = (await table('afl-brownlow-2024', ['Player', 'Predicted.Votes', 'Actual.Votes'])).slice(0, 5);
const MAX_VOTES = 50;
const at = (v) => `${(100 * v) / MAX_VOTES}%`;
const brownlow = sheet(
  `.key { display: flex; gap: 32px; margin: 8px 0 20px; }
   .key span { display: flex; align-items: center; gap: 12px; }
   .dot { width: 24px; height: 24px; border-radius: 50%; border: 5px solid var(--text); background: var(--bg-alt); }
   .dot--model { background: var(--accent); border-color: var(--accent); }
   li { display: grid; grid-template-columns: 250px 1fr 48px 48px; align-items: center; gap: 16px; height: 66px; }
   ul { padding: 0; list-style: none; }
   .line { position: relative; height: 2px; background: var(--rule); }
   .line i { position: absolute; top: 50%; transform: translate(-50%, -50%); }
   .line b { position: absolute; top: -2px; height: 6px; background: var(--text-faint); }
   .n { text-align: right; } .n--model { color: var(--accent); font-weight: 700; }`,
  `<h1>Votes per player, 2024: the model’s top five</h1>
   <p class="key"><span><i class="dot dot--model"></i>Predicted</span><span><i class="dot"></i>Actual</span></p>
   <ul>${votes
     .map(({ Player: name, 'Predicted.Votes': p, 'Actual.Votes': a }) => `<li><span>${name}</span>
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

// CricketStatsHub: a system sketch, all of it from the project's own summary in content/profile.ts.
const statsHub = sheet(
  `body { display: grid; grid-template-columns: 1fr 44px 1.15fr 44px 1.1fr; align-items: center; gap: 10px; }
   .big { font: 800 50px/0.95 var(--font-display); } .arrow { font-size: 40px; color: var(--accent); text-align: center; }
   .lib { display: flex; flex-direction: column; justify-content: center; height: 300px; padding: 24px; border-radius: 12px;
          background: var(--accent); color: var(--accent-ink, #fff); }
   ul { display: grid; gap: 12px; padding: 0; list-style: none; }
   li { padding: 14px 18px; border-radius: 8px; background: var(--surface); font-weight: 600; }`,
  `<div><p class="big">Cricsheet</p><p class="muted">40+ men’s and women’s competitions</p></div><div class="arrow">→</div>
   <div class="lib"><p class="big">Cricket<br>StatsHub</p><p>An R library</p></div><div class="arrow">→</div>
   <ul><li>Ball by ball</li><li>Batting innings</li><li>Bowling innings</li><li>Matches</li><li>BBL dashboard</li></ul>`,
);

const images = { brownlow, arbitrage, 'cricket-stats-hub': statsHub };
await withServer(
  PUBLIC,
  (origin) =>
    Promise.all(
      Object.keys(images).map((name) =>
        runChrome(chrome, [
          `--window-size=${WIDTH},${HEIGHT}`,
          `--screenshot=${join(PUBLIC, 'images', 'projects', `${name}.webp`)}`,
          `${origin}/__${name}`,
        ]),
      ),
    ),
  Object.fromEntries(Object.entries(images).map(([name, html]) => [`/__${name}`, html])),
);
console.log(`✓ public/images/projects/{${Object.keys(images).join(',')}}.webp (${costs.length} markets, ${under} under $100)`);
