// Headless Chrome, driven from the command line, so the scripts need no npm dependency.
// Used by build-cv-pdf.mjs, build-project-images.mjs and build-share-assets.mjs.

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize, sep } from 'node:path';

const CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
];

/** Path to an installed Chrome or Chromium (CHROME_PATH wins), or undefined. */
export const findChrome = () => CANDIDATES.find((path) => path && existsSync(path));

/** Run Chrome once with a throwaway profile. Google Analytics is blocked, so builds never count as visits. */
export async function runChrome(chrome, args, { timeoutMs = 60_000 } = {}) {
  const profile = await mkdtemp(join(tmpdir(), 'cv-chrome-'));
  const flags = [
    '--headless=new',
    '--disable-gpu',
    '--no-first-run',
    '--hide-scrollbars',
    `--user-data-dir=${profile}`,
    '--host-resolver-rules=MAP *.googletagmanager.com 127.0.0.1, MAP *.google-analytics.com 127.0.0.1',
    // Lets web fonts finish loading before the page is captured.
    '--virtual-time-budget=10000',
    // CI containers can lack the kernel features Chrome's sandbox needs; it only opens our own pages.
    ...(process.env.CI ? ['--no-sandbox'] : []),
  ];
  try {
    await new Promise((resolve, reject) => {
      const child = spawn(chrome, [...flags, ...args], { stdio: 'ignore' });
      const timer = setTimeout(() => {
        child.kill('SIGKILL');
        reject(new Error(`Chrome did not finish within ${timeoutMs / 1000}s`));
      }, timeoutMs);
      child.on('error', reject);
      child.on('exit', (code) => {
        clearTimeout(timer);
        if (code === 0) resolve();
        else reject(new Error(`Chrome exited with code ${code}`));
      });
    });
  } finally {
    await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
};

/**
 * Serve a folder on a free local port while `use(origin)` runs.
 * `pages` maps extra paths to HTML strings that exist only in memory.
 */
export async function withServer(root, use, pages = {}) {
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pages[path]) {
      res.writeHead(200, { 'content-type': TYPES['.html'] }).end(pages[path]);
      return;
    }
    const file = normalize(join(root, path.endsWith('/') ? `${path}index.html` : path));
    try {
      if (!file.startsWith(root + sep)) throw new Error('outside root');
      const body = await readFile(file);
      res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  try {
    return await use(`http://127.0.0.1:${server.address().port}`);
  } finally {
    server.closeAllConnections();
    server.close();
  }
}
