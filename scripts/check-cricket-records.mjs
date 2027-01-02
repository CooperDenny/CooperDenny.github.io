// Checks the cricket records finder against figures anyone can look up, after its data or engine.js changes (D52).
//   node scripts/check-cricket-records.mjs
// Retired players only, so the answers never move.

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RECORDS = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'projects', 'cricket-stats-hub', 'records');
const engine = await import(`data:text/javascript;base64,${(await readFile(join(RECORDS, 'engine.js'))).toString('base64')}`);
const index = JSON.parse(await readFile(join(RECORDS, 'data', 'index.json'), 'utf8'));
const formats = {};
for (const { id, matches } of index.formats) {
  const data = JSON.parse(await readFile(join(RECORDS, 'data', `${id}.json`), 'utf8'));
  if (data.matches.date.length !== matches) throw new Error(`${id}: index.json says ${matches} matches, the file has ${data.matches.date.length}`);
  formats[id] = engine.unpack(data);
}

// format, player, stat, expected, filters
const KNOWN = [
  ['tests-men', 'Donald Bradman', 'average', '99.94'],
  ['tests-men', 'Donald Bradman', 'runs', '6,996'],
  ['tests-men', 'Donald Bradman', 'hundreds', '29'],
  ['tests-men', 'Donald Bradman', 'strikeRate', null], // too many innings without balls faced
  ['tests-men', 'Sachin Tendulkar', 'runs', '15,921'],
  ['tests-men', 'Sachin Tendulkar', 'hundreds', '51'],
  ['tests-men', 'Ricky Ponting', 'average', '51.85'],
  ['tests-men', 'Brian Lara', 'highest', '400*'],
  ['tests-men', 'Muthiah Muralidaran', 'wickets', '800'],
  ['tests-men', 'Muthiah Muralidaran', 'fiveFors', '67'],
  ['tests-men', 'Shane Warne', 'wickets', '708'],
  ['tests-men', 'James Anderson', 'wickets', '704'],
  ['tests-men', 'Jim Laker', 'best', '10/53'],
  ['tests-men', 'Jim Laker', 'wickets', '19', { ground: 'Old Trafford', from: '1956', to: '1956' }],
  ['tests-men', 'Matthew Hayden', 'highest', '380', { country: 'Australia', against: 'Zimbabwe' }],
  ['odis-men', 'Rohit Sharma', 'highest', '264'],
  ['odis-men', 'Ricky Ponting', 'runs', '140', { event: '1', country: 'South Africa', from: '2003', to: '2003', against: 'India', result: 'won', min: 1, last: true }],
];
// format, rank, what tops the list of single innings: player and figures
const TOPS = [
  ['tests-men', 'score', 'Brian Lara', '400*'],
  ['tests-men', 'figures', 'Jim Laker', '10/53'],
  ['odis-men', 'score', 'Rohit Sharma', '264'],
  ['t20is-men', 'score', 'Aaron Finch', '172'],
];
let failed = 0;
for (const [format, rank, player, figures] of TOPS) {
  const data = formats[format];
  const top = engine.answerInnings(data, { conditions: [], min: 0, rank })[0];
  const got = [data.players[top.p][0], engine.INNINGS[rank].show(engine.INNINGS[rank].side === 'bat' ? data.batting : data.bowling, top.k)];
  if (got.join() === [player, figures].join()) continue;
  failed += 1;
  console.error(`✗ ${format}, ${rank}: expected ${player} ${figures}, got ${got.join(' ')}`);
}
for (const [format, player, rank, expected, filters = {}] of KNOWN) {
  const data = formats[format];
  const { last, ...where } = filters;
  const found = engine.answer(data, { conditions: [], qualifyMin: 1, min: 1, rank, ...where }).find((x) => data.players[x.p][0] === player);
  const got = !found ? null : last ? String(Math.max(...found.totals.rows.map((k) => data.batting.r[k]))) : engine.format(rank, found.totals);
  if (got === expected) continue;
  failed += 1;
  console.error(`✗ ${player}, ${rank}${where ? ` ${JSON.stringify(where)}` : ''} in ${format}: expected ${expected}, got ${got}`);
}
if (failed) process.exit(1);
console.log(`✓ ${KNOWN.length + TOPS.length} known records agree`);
