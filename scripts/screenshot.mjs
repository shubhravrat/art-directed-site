#!/usr/bin/env node
// screenshot.mjs: capture a page at several viewport widths with headless Chromium.
// Contract: CONTRACTS.md section 4.
//   node scripts/screenshot.mjs <url|file.html> --out <dir> [--widths 390,768,1440] [--name <prefix>] [--full|--fold] [--json]
// Exit 0 ok; 2 usage error; 3 page failed to load.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const USAGE = 'usage: screenshot.mjs <url|file.html> --out <dir> [--widths 390,768,1440] [--name <prefix>] [--full|--fold] [--json]';
const HEIGHTS = { 390: 844, 768: 1024, 1440: 900 };

function usageError(msg) {
  process.stderr.write(`${msg ? msg + '\n' : ''}${USAGE}\n`);
  process.exit(2);
}

// ---------- argv ----------
function parseArgs(argv) {
  const out = { target: null, out: null, widths: [390, 768, 1440], name: null, full: true, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = (flag) => (a.includes('=') ? a.slice(a.indexOf('=') + 1) : (argv[++i] ?? usageError(`${flag} needs a value`)));
    if (a === '--out' || a.startsWith('--out=')) out.out = val('--out');
    else if (a === '--widths' || a.startsWith('--widths=')) {
      out.widths = val('--widths').split(',').map((w) => parseInt(w.trim(), 10));
      if (out.widths.some((w) => !Number.isFinite(w) || w < 200 || w > 4000)) usageError('bad --widths (200..4000)');
    } else if (a === '--name' || a.startsWith('--name=')) out.name = val('--name');
    else if (a === '--full') out.full = true;
    else if (a === '--fold') out.full = false;
    else if (a === '--json') out.json = true;
    else if (a === '-h' || a === '--help') { process.stdout.write(USAGE + '\n'); process.exit(0); }
    else if (a.startsWith('-')) usageError(`unknown argument: ${a}`);
    else if (out.target) usageError('only one url or file is allowed');
    else out.target = a;
  }
  if (!out.target) usageError('url or file is required');
  if (!out.out) usageError('--out is required');
  return out;
}

// ---------- target resolution ----------
// Returns { url, prefix }. Local paths become file:// URLs; a directory means its index.html.
export function resolveTarget(target) {
  if (/^https?:\/\//i.test(target)) {
    const u = new URL(target);
    return { url: u.href, prefix: u.hostname.replace(/[^a-z0-9.-]/gi, '_') };
  }
  if (/^file:\/\//i.test(target)) {
    const p = decodeURIComponent(new URL(target).pathname);
    return resolveTarget(p);
  }
  let p = path.resolve(target);
  if (!fs.existsSync(p)) throw new Error(`file not found: ${p}`);
  if (fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) throw new Error(`file not found: ${p}`);
  return { url: pathToFileURL(p).href, prefix: path.basename(p, path.extname(p)) };
}

// ---------- page loading (shared rules with checks.mjs) ----------
export async function loadPage(page, url) {
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
  } catch (err) {
    // networkidle can time out on pages with long polling; fall back to the load event.
    if (!/Timeout/i.test(String(err && err.message))) throw err;
    await page.goto(url, { waitUntil: 'load', timeout: 15000 });
  }
  await page.evaluate(() => (document.fonts && document.fonts.ready) || Promise.resolve()).catch(() => {});
  await page.emulateMedia({ reducedMotion: 'reduce' });
  // Scroll to the bottom and back so lazy images and intersection observers fire.
  await page.evaluate(async () => {
    const step = window.innerHeight;
    const max = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
    for (let y = 0; y < max; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 40));
    }
    window.scrollTo(0, max);
    await new Promise((r) => setTimeout(r, 80));
    window.scrollTo(0, 0);
  }).catch(() => {});
  await page.waitForTimeout(300);
}

// ---------- main ----------
async function main() {
  const opts = parseArgs(process.argv.slice(2));
  let target;
  try {
    target = resolveTarget(opts.target);
  } catch (err) {
    process.stderr.write(`error: ${err.message}\n`);
    process.exit(3);
  }
  const prefix = (opts.name || target.prefix).replace(/[\\/]/g, '_');
  fs.mkdirSync(opts.out, { recursive: true });

  const results = [];
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    for (const width of opts.widths) {
      const height = HEIGHTS[width] || Math.round(width * 0.625);
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1 });
      const page = await context.newPage();
      try {
        await loadPage(page, target.url);
        const file = path.join(opts.out, `${prefix}-${width}.png`);
        await page.screenshot({ path: file, fullPage: opts.full, animations: 'disabled' });
        const pxHeight = opts.full
          ? await page.evaluate(() => Math.max(document.documentElement.scrollHeight, document.body ? document.body.scrollHeight : 0))
          : height;
        results.push({ width, path: path.resolve(file), height: pxHeight });
      } finally {
        await context.close();
      }
    }
  } catch (err) {
    process.stderr.write(`error: page failed to load: ${err.message}\n`);
    if (browser) await browser.close().catch(() => {});
    process.exit(3);
  } finally {
    if (browser) await browser.close().catch(() => {});
  }

  if (opts.json) {
    process.stdout.write(JSON.stringify(results, null, 2) + '\n');
  } else {
    for (const r of results) process.stdout.write(`${r.path}  (${r.width}x${r.height} px)\n`);
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) main();
