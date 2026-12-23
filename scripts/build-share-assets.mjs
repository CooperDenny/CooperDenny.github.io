// Draws the link-preview card (1200x630, shown by LinkedIn, Slack, iMessage…) and the iPhone home-screen icon.
// Run by hand after changing the name, role, photo, tokens, ball or favicon, and commit the result:
//   node scripts/build-share-assets.mjs

import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { findChrome, runChrome, withServer } from './lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = join(ROOT, 'public');
const readJson = async (...path) => JSON.parse(await readFile(join(ROOT, ...path), 'utf8'));

const site = await readJson('config', 'site.json');
const who = await readJson('content', 'identity.json');
const { src, width, height } = site.shareImage;

const chrome = findChrome();
if (!chrome) throw new Error('Chrome not found. Install Chrome or set CHROME_PATH.');

const [first, ...rest] = who.name.split(' ');

const card = `<!DOCTYPE html>
<meta charset="utf-8">
<link rel="stylesheet" href="/tokens.css">
<link rel="stylesheet" href="${site.fontsHref}">
<style>
  * { box-sizing: border-box; margin: 0; }
  body { width: ${width}px; height: ${height}px; padding: 56px 72px; background: var(--bg); color: var(--text);
         font-family: var(--font-sans); display: flex; flex-direction: column; }
  main { flex: 1; display: flex; align-items: center; justify-content: space-between;
         border-top: 4px solid var(--rule-heavy); border-bottom: 9px double var(--rule-heavy); }
  .role { font-size: 40px; font-weight: 600; line-height: 1.25; }
  .place { font-size: 32px; color: var(--text-muted); }
  h1 { margin: 18px 0 0; font: 900 146px/0.86 var(--font-display); text-transform: uppercase; }
  .last { position: relative; display: inline-block; padding-bottom: 20px; border-bottom: 9px solid var(--rule-heavy); }
  .last img { position: absolute; left: calc(100% + 14px); bottom: -31px; width: 52px; }
  .photo { width: 340px; height: 340px; border-radius: 50%; border: 9px solid var(--bg); box-shadow: 0 0 0 4px var(--rule-heavy); }
  footer { padding-top: 22px; font-size: 30px; font-weight: 600; color: var(--accent); }
</style>
<main>
  <div>
    <p class="role">${who.role} at ${who.employer}</p>
    <p class="place">${who.location}</p>
    <h1>${first}<br><span class="last">${rest.join(' ')}<img src="/images/ball.svg" alt=""></span></h1>
  </div>
  <img class="photo" src="/images/hero-image.png" alt="">
</main>
<footer>${site.url.replace('https://', '')}</footer>`;

const touchIcon = `<!DOCTYPE html>
<link rel="stylesheet" href="/tokens.css">
<style>
  /* Navy to the edges: iOS rounds the corners itself. */
  body { margin: 0; background: var(--accent); }
  img { display: block; width: 180px; }
</style>
<img src="/favicon.svg" alt="">`;

await withServer(
  PUBLIC,
  async (origin) => {
    const shoot = (path, file, w, h) =>
      runChrome(chrome, [`--window-size=${w},${h}`, `--screenshot=${join(PUBLIC, file)}`, `${origin}${path}`]);
    await shoot('/__card', src, width, height);
    await shoot('/__icon', 'apple-touch-icon.png', 180, 180);
  },
  { '/__card': card, '/__icon': touchIcon },
);
console.log(`✓ public${src} and public/apple-touch-icon.png`);
