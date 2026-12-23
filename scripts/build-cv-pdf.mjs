// Prints the exported /cv/ page to the PDF that recruiters download (decision D34).
// Runs at the end of `npm run build`, so the PDF always matches the page. It is written to out/, not committed.
// Fails if the CV is longer than two A4 pages (D22) or was printed without its fonts.

import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome, runChrome, withServer } from './lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'out');
const MAX_PAGES = 2;

const { cvPdf } = JSON.parse(await readFile(join(ROOT, 'config', 'site.json'), 'utf8'));

const chrome = findChrome();
if (!chrome) {
  const message = 'Chrome not found, so the CV PDF was not built. Install Chrome or set CHROME_PATH.';
  if (process.env.CI) throw new Error(message);
  console.warn(`! ${message}`);
  process.exit(0);
}

const work = await mkdtemp(join(tmpdir(), 'cv-pdf-'));
try {
  const file = join(work, 'cv.pdf');
  await withServer(OUT, (origin) =>
    runChrome(chrome, ['--no-pdf-header-footer', `--print-to-pdf=${file}`, `${origin}/cv/`]),
  );
  const pdf = await readFile(file);
  const text = pdf.toString('latin1');

  const pages = (text.match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;
  if (pages < 1 || pages > MAX_PAGES) {
    throw new Error(`The CV prints on ${pages} pages; the limit is ${MAX_PAGES}. Trim content (docs/editing-content.md#the-cv).`);
  }
  if (!/\/FontName\s*\/\S*Barlow/.test(text)) {
    throw new Error('The CV was printed without Barlow: Google Fonts did not load. Check the network and rebuild.');
  }
  // Links must be absolute: a relative one would be baked in as this script's local address.
  if (text.includes('127.0.0.1')) {
    throw new Error('The CV PDF links to a local address. Use absolute URLs for links on /cv/.');
  }

  await writeFile(join(OUT, cvPdf), pdf);
  console.log(`✓ CV PDF: out${cvPdf} (${pages} pages, ${Math.round(pdf.length / 1024)} KB)`);
} finally {
  await rm(work, { recursive: true, force: true });
}
