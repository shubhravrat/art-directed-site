#!/usr/bin/env node
// checks.mjs: axe, contrast (WCAG + APCA), html-validate, internal links, optional Lighthouse for one page.
// Contract: CONTRACTS.md section 4.
//   node scripts/checks.mjs <url|file.html> [--out <dir>] [--only axe,contrast,html,links,lighthouse] [--lighthouse] [--json]
// Exit 0 all pass; 1 any failure; 2 usage error; 3 page failed to load.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { resolveTarget, loadPage } from './screenshot.mjs';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AxeBuilder = require('@axe-core/playwright').default;
const { HtmlValidate } = require('html-validate');

const USAGE = 'usage: checks.mjs <url|file.html> [--out <dir>] [--only axe,contrast,html,links,lighthouse] [--lighthouse] [--json]';
const CHECKS = ['axe', 'contrast', 'html', 'links', 'lighthouse'];
const CAP = 20;

function usageError(msg) {
  process.stderr.write(`${msg ? msg + '\n' : ''}${USAGE}\n`);
  process.exit(2);
}

function parseArgs(argv) {
  const out = { target: null, out: null, only: new Set(CHECKS), lighthouse: false, json: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = (flag) => (a.includes('=') ? a.slice(a.indexOf('=') + 1) : (argv[++i] ?? usageError(`${flag} needs a value`)));
    if (a === '--out' || a.startsWith('--out=')) out.out = val('--out');
    else if (a === '--only' || a.startsWith('--only=')) {
      out.only = new Set(val('--only').split(',').map((s) => s.trim()).filter(Boolean));
      for (const c of out.only) if (!CHECKS.includes(c)) usageError(`unknown check: ${c}`);
    } else if (a === '--lighthouse') out.lighthouse = true;
    else if (a === '--json') out.json = true;
    else if (a === '-h' || a === '--help') { process.stdout.write(USAGE + '\n'); process.exit(0); }
    else if (a.startsWith('-')) usageError(`unknown argument: ${a}`);
    else if (out.target) usageError('only one url or file is allowed');
    else out.target = a;
  }
  if (!out.target) usageError('url or file is required');
  return out;
}

// ---------- axe ----------
async function runAxe(page) {
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze();
  const violations = res.violations.map((v) => ({
    impact: v.impact, id: v.id, help: v.help, nodes: v.nodes.length,
    targets: v.nodes.slice(0, 3).map((n) => n.target.join(' ')),
  }));
  return { violations, fail: violations.some((v) => v.impact === 'critical' || v.impact === 'serious') };
}

// ---------- contrast (runs inside the page) ----------
function contrastInPage() {
  const parse = (c) => {
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const over = (fg, bg) => ({ r: fg.r * fg.a + bg.r * (1 - fg.a), g: fg.g * fg.a + bg.g * (1 - fg.a), b: fg.b * fg.a + bg.b * (1 - fg.a), a: 1 });
  const hex = (c) => '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const relY = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const wcag = (a, b) => { const [h, l] = [relY(a), relY(b)].sort((x, y) => y - x); return (h + 0.05) / (l + 0.05); };
  // APCA-W3 0.1.9 (W3 constants, simple 2.4 power curve, soft black clamp).
  const apcaY = (c) => {
    let y = 0.2126729 * Math.pow(c.r / 255, 2.4) + 0.7151522 * Math.pow(c.g / 255, 2.4) + 0.072175 * Math.pow(c.b / 255, 2.4);
    return y < 0.022 ? y + Math.pow(0.022 - y, 1.414) : y;
  };
  const apca = (txt, bg) => {
    const yt = apcaY(txt), yb = apcaY(bg);
    if (Math.abs(yb - yt) < 0.0005) return 0;
    let s;
    if (yb > yt) { s = (Math.pow(yb, 0.56) - Math.pow(yt, 0.57)) * 1.14; s = s < 0.1 ? 0 : s - 0.027; }
    else { s = (Math.pow(yb, 0.65) - Math.pow(yt, 0.62)) * 1.14; s = s > -0.1 ? 0 : s + 0.027; }
    return Math.round(s * 1000) / 10;
  };
  const sel = (el) => {
    const parts = [];
    for (let e = el; e && e.nodeType === 1 && parts.length < 4; e = e.parentElement) {
      let s = e.tagName.toLowerCase();
      if (e.id) { parts.unshift(s + '#' + e.id); break; }
      if (e.classList.length) s += '.' + [...e.classList].slice(0, 2).join('.');
      parts.unshift(s);
    }
    return parts.join(' > ');
  };
  const effectiveBg = (el) => {
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage !== 'none') return { unknown: true };
      const bg = parse(cs.backgroundColor);
      if (bg && bg.a > 0) return bg.a >= 1 ? bg : over(bg, { r: 255, g: 255, b: 255, a: 1 });
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };
  const fails = [], seen = new Set();
  let unknownBg = 0;
  for (const el of document.body.querySelectorAll('*')) {
    const text = [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
    if (!text) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    let fg = parse(cs.color);
    if (!fg) continue;
    const bg = effectiveBg(el);
    if (bg.unknown) { unknownBg++; continue; }
    if (fg.a < 1) fg = over(fg, bg);
    const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10) || 400;
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    const ratio = wcag(fg, bg), lc = apca(fg, bg);
    if (ratio < (large ? 3 : 4.5)) {
      const key = sel(el) + '|' + hex(fg) + hex(bg);
      if (seen.has(key)) continue;
      seen.add(key);
      fails.push({ selector: sel(el), text: text.slice(0, 60), fg: hex(fg), bg: hex(bg), size: Math.round(size * 10) / 10,
        weight, large, ratio: Math.round(ratio * 100) / 100, lc });
    }
  }
  const minTargetFails = [];
  for (const el of document.querySelectorAll('a, button, input, [role=button]')) {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    if (r.width === 0 || r.height === 0 || cs.visibility === 'hidden') continue;
    if (el.tagName === 'INPUT' && el.type === 'hidden') continue;
    // WCAG 2.5.8 exempts inline links inside text; skip anchors rendered inline.
    if (el.tagName === 'A' && cs.display === 'inline') continue;
    if (r.width < 24 || r.height < 24) minTargetFails.push({ selector: sel(el), text: (el.textContent || el.value || '').trim().slice(0, 40), width: Math.round(r.width), height: Math.round(r.height) });
  }
  return { fails, unknownBg, minTargetFails };
}

async function runContrast(page, axeResult) {
  const r = await page.evaluate(contrastInPage);
  const axeContrast = (axeResult && axeResult.violations.find((v) => v.id === 'color-contrast')) || null;
  return { ...r, axeColorContrastNodes: axeContrast ? axeContrast.nodes : 0, fail: r.fails.length > 0 };
}

// ---------- html-validate ----------
async function runHtml(url) {
  let src;
  if (url.startsWith('file:')) src = await fs.promises.readFile(fileURLToPath(url), 'utf8');
  else src = await (await fetch(url, { signal: AbortSignal.timeout(15000) })).text();
  const hv = new HtmlValidate({ extends: ['html-validate:recommended'] });
  const report = await hv.validateString(src, url);
  const msgs = (report.results[0] && report.results[0].messages) || [];
  const map = (m) => ({ rule: m.ruleId, line: m.line, column: m.column, message: m.message });
  const errors = msgs.filter((m) => m.severity === 2).map(map);
  const warnings = msgs.filter((m) => m.severity !== 2).map(map);
  return { errors, warnings, fail: errors.length > 0 };
}

// ---------- links and images ----------
async function runLinks(page, url) {
  const data = await page.evaluate(() => ({
    hrefs: [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')),
    imgs: [...document.querySelectorAll('img')].map((i) => ({ src: (i.getAttribute('src') || '').slice(0, 80), alt: i.hasAttribute('alt'), w: i.hasAttribute('width'), h: i.hasAttribute('height') })),
  }));
  const base = new URL(url);
  const internal = new Map();
  let external = 0;
  for (const href of data.hrefs) {
    if (!href || /^(#|mailto:|tel:|javascript:|data:)/i.test(href.trim())) continue;
    let u;
    try { u = new URL(href, base); } catch { continue; }
    const isLocal = u.protocol === 'file:' ? base.protocol === 'file:' : (u.origin === base.origin);
    if (!isLocal) { external++; continue; }
    u.hash = ''; u.search = '';
    if (!internal.has(u.href)) internal.set(u.href, href);
  }
  const broken = [];
  for (const [target, href] of internal) {
    if (target.startsWith('file:')) {
      let p = fileURLToPath(target);
      try {
        if (fs.statSync(p).isDirectory()) fs.statSync(path.join(p, 'index.html'));
      } catch { broken.push({ href, target, status: 'missing file' }); }
      continue;
    }
    let status;
    try {
      let res = await fetch(target, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(10000) });
      if (res.status === 405 || res.status === 501) res = await fetch(target, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(10000) });
      status = res.status;
    } catch (err) { status = 'error: ' + (err.cause && err.cause.code ? err.cause.code : err.name); }
    if (typeof status !== 'number' || status >= 400) broken.push({ href, target, status });
  }
  const imgMissingAlt = data.imgs.filter((i) => !i.alt).map((i) => i.src);
  const imgMissingDims = data.imgs.filter((i) => !i.w || !i.h).map((i) => i.src);
  return { internalChecked: internal.size, broken, external, imgMissingAlt, imgMissingDims, fail: broken.length > 0 };
}

// ---------- lighthouse ----------
function runLighthouse(url, outDir, enabled) {
  if (!enabled) return { skipped: 'pass --lighthouse to run', fail: false };
  if (!/^https?:/.test(url)) return { skipped: 'file:// URL', fail: false };
  const dir = outDir || fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'checks-lh-'));
  const file = path.join(dir, 'lighthouse.json');
  const args = ['--yes', 'lighthouse', url, '--output=json', `--output-path=${file}`, '--chrome-flags=--headless=new',
    '--only-categories=performance,accessibility,best-practices,seo', '--quiet'];
  const r = spawnSync('npx', args, { encoding: 'utf8', timeout: 180000, stdio: ['ignore', 'pipe', 'pipe'] });
  if (r.error || r.status !== 0 || !fs.existsSync(file)) {
    const why = r.error ? r.error.message : (r.stderr || '').trim().split('\n').pop() || `exit ${r.status}`;
    return { skipped: `npx lighthouse unavailable or failed (${why.slice(0, 120)})`, fail: false };
  }
  const cats = JSON.parse(fs.readFileSync(file, 'utf8')).categories;
  const scores = Object.fromEntries(Object.entries(cats).map(([k, v]) => [k, Math.round(v.score * 100)]));
  return { scores, report: file, fail: scores.performance < 90 || scores.accessibility < 90 };
}

// ---------- output ----------
function printHuman(out) {
  const w = (s) => process.stdout.write(s + '\n');
  const list = (items, fmt) => { items.slice(0, CAP).forEach((i) => w('  ' + fmt(i))); if (items.length > CAP) w(`  ... ${items.length - CAP} more`); };
  const pf = (x) => (x.fail ? 'FAIL' : 'PASS');
  w(`checks for ${out.url}`);
  if (out.axe) {
    w(`\naxe: ${pf(out.axe)} (${out.axe.violations.length} violations)`);
    list(out.axe.violations, (v) => `[${v.impact}] ${v.id}: ${v.help} (${v.nodes} nodes) ${v.targets.join(' | ')}`);
  }
  if (out.contrast) {
    const c = out.contrast;
    w(`\ncontrast: ${pf(c)} (${c.fails.length} fails, ${c.unknownBg} unknown bg, ${c.minTargetFails.length} small targets, axe color-contrast nodes: ${c.axeColorContrastNodes})`);
    list(c.fails, (f) => `${f.selector} "${f.text}" fg ${f.fg} on ${f.bg} ${f.size}px/${f.weight} ratio ${f.ratio}:1 Lc ${f.lc}${f.large ? ' (large)' : ''}`);
    if (c.unknownBg) w(`  ${c.unknownBg} element(s) over image or gradient background: unknown bg, check manually`);
    list(c.minTargetFails, (t) => `small target ${t.selector} "${t.text}" ${t.width}x${t.height}px (min 24x24)`);
  }
  if (out.html) {
    w(`\nhtml: ${pf(out.html)} (${out.html.errors.length} errors, ${out.html.warnings.length} warnings)`);
    list(out.html.errors, (e) => `error ${e.rule} line ${e.line}: ${e.message}`);
    list(out.html.warnings, (e) => `warning ${e.rule} line ${e.line}: ${e.message}`);
  }
  if (out.links) {
    const l = out.links;
    w(`\nlinks: ${pf(l)} (${l.internalChecked} internal checked, ${l.broken.length} broken, ${l.external} external not fetched)`);
    list(l.broken, (b) => `broken ${b.href} -> ${b.status}`);
    list(l.imgMissingAlt, (s) => `warning img without alt attribute: ${s || '(no src)'}`);
    list(l.imgMissingDims, (s) => `warning img without width/height: ${s || '(no src)'}`);
  }
  if (out.lighthouse) {
    if (out.lighthouse.skipped) w(`\nlighthouse: skipped (${out.lighthouse.skipped})`);
    else w(`\nlighthouse: ${pf(out.lighthouse)} ${Object.entries(out.lighthouse.scores).map(([k, v]) => `${k} ${v}`).join(', ')}`);
  }
  const counts = [['axe', out.axe && out.axe.violations.filter((v) => v.impact === 'critical' || v.impact === 'serious').length],
    ['contrast', out.contrast && out.contrast.fails.length], ['html', out.html && out.html.errors.length],
    ['links', out.links && out.links.broken.length], ['lighthouse', out.lighthouse && out.lighthouse.fail ? 1 : null]];
  w(out.result === 'PASS' ? '\nRESULT: PASS' : `\nRESULT: FAIL (${counts.filter(([k, n]) => n != null && out[k].fail).map(([k, n]) => `${k}: ${n}`).join(', ')})`);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  let target;
  try { target = resolveTarget(opts.target); } catch (err) { process.stderr.write(`error: ${err.message}\n`); process.exit(3); }
  if (opts.out) fs.mkdirSync(opts.out, { recursive: true });
  const out = { url: target.url, axe: null, contrast: null, html: null, links: null, lighthouse: null, result: 'PASS' };
  const on = (c) => opts.only.has(c);
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    try { await loadPage(page, target.url); } catch (err) {
      process.stderr.write(`error: page failed to load: ${err.message}\n`);
      await browser.close().catch(() => {}); process.exit(3);
    }
    const axe = on('axe') || on('contrast') ? await runAxe(page) : null;
    if (on('axe')) out.axe = axe;
    if (on('contrast')) out.contrast = await runContrast(page, axe);
    if (on('html')) out.html = await runHtml(target.url).catch((err) => ({ errors: [{ rule: 'fetch', line: 0, message: err.message }], warnings: [], fail: true }));
    if (on('links')) out.links = await runLinks(page, target.url);
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
  if (on('lighthouse')) out.lighthouse = runLighthouse(target.url, opts.out, opts.lighthouse);
  const failed = CHECKS.some((k) => out[k] && out[k].fail);
  out.result = failed ? 'FAIL' : 'PASS';
  if (opts.out) fs.writeFileSync(path.join(opts.out, 'checks.json'), JSON.stringify(out, null, 2) + '\n');
  if (opts.json) process.stdout.write(JSON.stringify(out, null, 2) + '\n'); else printHuman(out);
  process.exit(failed ? 1 : 0);
}

main().catch((err) => { process.stderr.write(`error: ${err.stack || err.message}\n`); process.exit(3); });
