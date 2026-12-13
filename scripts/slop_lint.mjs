#!/usr/bin/env node
// slop_lint.mjs: run references/slop-rules.yaml over a site tree or files.
// Contract: CONTRACTS.md section 2 (rule schema), section 3 (DESIGN.md formats), section 4 (CLI).
//   node scripts/slop_lint.mjs <path…> [--rules <yaml>] [--design <DESIGN.md>]
//        [--site-type auto|signup|static] [--no-absence] [--json] [--help]
// Exit 0 clean or all waived; 1 any rule status `fail`; 2 usage error or unreadable rules file.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

export const USAGE =
  'usage: slop_lint.mjs <path…> [--rules <yaml>] [--design <DESIGN.md>] [--site-type auto|signup|static] [--no-absence] [--json] [--help]';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_RULES = path.resolve(HERE, '..', 'references', 'slop-rules.yaml');
const SCAN_EXT = new Set(['.html', '.htm', '.astro', '.jsx', '.tsx', '.js', '.ts', '.mjs', '.vue', '.svelte',
  '.css', '.scss', '.sass', '.less', '.mdx', '.md', '.json']);
const SKIP_DIRS = new Set(['node_modules', '.git', '.cache', 'coverage', '.vercel', '.netlify', 'review']);
const DOC_FILE = /(^|\/)(readme|changelog|contributing|license|todo|notes)\.mdx?$/i;
const MAX_BYTES = 2 * 1024 * 1024;
const MAX_PER_FILE = 50;
const SEV_ORDER = { red: 0, yellow: 1, white: 2 };

class UsageError extends Error {}

export function parseArgs(argv) {
  const o = { paths: [], rules: DEFAULT_RULES, design: undefined, siteType: 'auto', absence: true, json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => { if (i + 1 >= argv.length) throw new UsageError(`${a} needs a value`); return argv[++i]; };
    if (a === '--help' || a === '-h') o.help = true;
    else if (a === '--json') o.json = true;
    else if (a === '--no-absence') o.absence = false;
    else if (a === '--rules') o.rules = next();
    else if (a === '--design') o.design = next();
    else if (a === '--site-type') {
      o.siteType = next();
      if (!['auto', 'signup', 'static'].includes(o.siteType)) throw new UsageError(`bad --site-type ${o.siteType}`);
    } else if (a.startsWith('--')) throw new UsageError(`unknown option ${a}`);
    else o.paths.push(a);
  }
  return o;
}

// ---- file collection ------------------------------------------------------
function walk(dir, out, rel = '') {
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}/${ent.name}` : ent.name;
    if (ent.isDirectory()) {
      if (SKIP_DIRS.has(ent.name)) continue;
      out.push(r + '/');
      walk(path.join(dir, ent.name), out, r);
    } else out.push(r);
  }
}

function scannable(abs, rel, rulesPath) {
  const ext = path.extname(abs).toLowerCase();
  if (!SCAN_EXT.has(ext)) return false;
  if (ext === '.json' && !/(^|\/)(src\/content|data)\//.test(rel)) return false;
  const base = path.basename(abs);
  if (base === 'DESIGN.md' || path.resolve(abs) === path.resolve(rulesPath)) return false;
  try { return fs.statSync(abs).size <= MAX_BYTES; } catch { return false; }
}

function collectFiles(paths, rulesPath) {
  const files = []; const dirTrees = [];
  for (const p of paths) {
    const abs = path.resolve(p);
    if (!fs.existsSync(abs)) throw new UsageError(`path not found: ${p}`);
    if (fs.statSync(abs).isDirectory()) {
      const list = []; walk(abs, list);
      dirTrees.push({ dir: abs, list: list.map((x) => x.toLowerCase()) });
      for (const rel of list) if (!rel.endsWith('/')) {
        const f = path.join(abs, rel);
        if (scannable(f, rel, rulesPath)) files.push({ abs: f, rel, display: path.join(p, rel) });
      }
    } else if (scannable(abs, path.basename(abs), rulesPath)) files.push({ abs, rel: path.basename(abs), display: p });
  }
  return { files, dirTrees };
}

// ---- comment blanking (offsets preserved) ---------------------------------
export function blankComments(text) {
  const blank = (m) => m.replace(/[^\n]/g, ' ');
  return text
    .replace(/<!--[\s\S]*?-->/g, blank)
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, blank)
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[;,){}]\s*|^\s+)\/\/[^\n]*/gm, (m, pre) => pre + blank(m.slice(pre.length)));
}

// ---- DESIGN.md ------------------------------------------------------------
function section(md, heading) {
  const m = md.match(new RegExp(`^## ${heading}\\s*$([\\s\\S]*?)(?=^## |$(?![\\r\\n]))`, 'm'));
  return m ? m[1] : '';
}

export function readDesign(file) {
  if (!file || !fs.existsSync(file)) return { facts: {}, waivers: [] };
  const md = fs.readFileSync(file, 'utf8');
  const facts = {};
  for (const m of section(md, 'Site facts').matchAll(/^- ([^:]+):\s*(.+?)\s*$/gm)) facts[m[1].trim().toLowerCase()] = m[2].trim().toLowerCase();
  const waivers = [...section(md, 'Slop waivers').matchAll(/^- ([a-z0-9-]+):\s*(.+?)\s*$/gm)].map((m) => ({ id: m[1], reason: m[2] }));
  return { facts, waivers };
}

function resolveConditions(cfg, siteType, facts, hasDesign, texts) {
  const truth = { always: true };
  const fromFacts = (c) => (facts[c.fact.toLowerCase()] ?? '') === c.equals;
  const all = texts.join('\n');
  const guess = {
    'signup-or-payment': /<form[\s\S]*?type=["']?(password|email)/i.test(all) || /\b(checkout|pricing|sign ?up|subscribe)\b/i.test(all),
    'async-data': /\b(fetch\(|axios|useQuery|await\s+.*\.json\()/.test(all),
  };
  for (const [name, c] of Object.entries(cfg.conditions || {})) {
    if (name === 'always') continue;
    if (siteType === 'signup') truth[name] = true;
    else if (siteType === 'static') truth[name] = false;
    else if (hasDesign && c.fact) truth[name] = fromFacts(c);
    else truth[name] = guess[name] ?? false;
  }
  return truth;
}

// ---- detection ------------------------------------------------------------
function compile(rule) {
  const pats = Array.isArray(rule.detect) ? rule.detect : [rule.detect];
  return pats.map((p) => new RegExp(p, 'g' + (rule.flags || '')));
}

// Matches arrive in ascending index order, so count newlines incrementally instead of from zero each time.
function lineCounter(text) {
  let pos = 0, line = 1;
  return (idx) => { for (; pos < idx; pos++) if (text.charCodeAt(pos) === 10) line++; return line; };
}

function excerpt(text, m) {
  const start = text.lastIndexOf('\n', m.index) + 1;
  let end = text.indexOf('\n', m.index + Math.max(m[0].length, 1)); if (end < 0) end = text.length;
  const line = text.slice(start, end).trim();
  if (line.length <= 100) return line;
  const off = Math.max(0, m.index - start - 30);
  return (off ? '…' : '') + line.slice(off, off + 100).trim() + '…';
}

function scanRegex(rule, regs, docs) {
  const matches = [];
  for (const d of docs) {
    if (rule.scope === 'copy' && d.isDoc) continue;
    const text = rule.scope === 'copy' ? d.copy : d.raw;
    let count = 0;
    for (const re of regs) {
      re.lastIndex = 0;
      const lineAt = lineCounter(text);
      for (const m of text.matchAll(re)) {
        if (count++ >= MAX_PER_FILE) break;
        matches.push({ file: d.display, line: lineAt(m.index), excerpt: excerpt(text, m) });
      }
    }
  }
  return matches;
}

function statusOf(sev, hits, threshold) {
  if (hits === 0) return 'clean';
  if (sev === 'red') return 'fail';
  if (sev === 'yellow') return hits > threshold ? 'fail' : 'warn';
  return 'report';
}

// ---- main entry ------------------------------------------------------------
export function lint(paths, options = {}) {
  if (!paths.length) throw new UsageError('no paths given');
  const rulesPath = path.resolve(options.rules || DEFAULT_RULES);
  let cfg;
  try { cfg = YAML.parse(fs.readFileSync(rulesPath, 'utf8')); } catch (e) { throw new UsageError(`cannot read rules: ${e.message}`); }
  if (!cfg || !Array.isArray(cfg.rules)) throw new UsageError('rules file has no rules list');

  const first = path.resolve(paths[0]);
  const firstDir = fs.existsSync(first) && fs.statSync(first).isDirectory() ? first : path.dirname(first);
  const designPath = options.design ? path.resolve(options.design) : path.join(firstDir, 'DESIGN.md');
  const hasDesign = fs.existsSync(designPath);
  const { facts, waivers } = readDesign(hasDesign ? designPath : null);

  const { files, dirTrees } = collectFiles(paths, rulesPath);
  const docs = files.map((f) => {
    const raw = fs.readFileSync(f.abs, 'utf8');
    return { ...f, raw, copy: blankComments(raw), isDoc: DOC_FILE.test(f.rel) };
  });
  const truth = resolveConditions(cfg, options.siteType || 'auto', facts, hasDesign, docs.map((d) => d.raw));
  const waiverMap = new Map(waivers.map((w) => [w.id, w.reason]));
  const sevs = cfg.severities || {};
  const rules = [];
  const invalidWaivers = [];

  for (const rule of cfg.rules) {
    const sev = rule.severity;
    const threshold = rule.threshold ?? 0;
    const detect = rule.detect === 'visual' ? 'visual' : rule.detect === 'absence' ? 'absence' : 'regex';
    const r = { id: rule.id, group: rule.group, severity: sev, detect, threshold, hits: 0, status: 'clean',
      waived: false, waiverReason: null, invalidWaiver: false, matches: [], dont: rule.dont, do: rule.do };
    const waivable = rule.waivable ?? sevs[sev]?.waivable ?? false;
    const reason = waiverMap.get(rule.id);
    const cond = rule.condition || 'always';
    if (truth[cond] === false) { r.status = 'skipped'; rules.push(r); continue; }
    if (detect === 'visual') { r.status = 'visual'; rules.push(r); continue; }
    if (detect === 'absence') {
      if (options.absence === false || !dirTrees.length) { r.status = 'skipped'; rules.push(r); continue; }
      const probes = (rule.probe || []).map((p) => new RegExp(p, 'im'));
      for (const t of dirTrees) {
        const joined = t.list.join('\n');
        if (!probes.some((re) => re.test(joined))) { r.hits++; r.matches.push({ file: t.dir, line: 0, excerpt: `no path matches ${JSON.stringify(rule.probe)}` }); }
      }
    } else {
      let regs;
      try { regs = compile(rule); } catch (e) { throw new UsageError(`rule ${rule.id}: bad regex (${e.message})`); }
      r.matches = scanRegex(rule, regs, docs);
      r.hits = r.matches.length;
    }
    r.status = statusOf(sev, r.hits, threshold);
    if (reason !== undefined) {
      if (waivable) { r.waived = true; r.waiverReason = reason; r.status = 'waived'; }
      else { r.invalidWaiver = true; r.waiverReason = reason; invalidWaivers.push(rule.id); }
    }
    rules.push(r);
  }

  const count = (s) => rules.filter((r) => r.status === s).length;
  const summary = { fail: count('fail'), warn: count('warn'), report: count('report'), waived: count('waived'),
    invalidWaivers: invalidWaivers.length, skipped: count('skipped'), visual: count('visual') };
  return { files: docs.map((d) => d.display), design: hasDesign ? designPath : null, siteType: options.siteType || 'auto',
    conditions: truth, rules, summary, exit: summary.fail || summary.invalidWaivers ? 1 : 0 };
}

// ---- output ---------------------------------------------------------------
export function formatHuman(res) {
  const out = [];
  const run = res.rules.filter((r) => !['skipped', 'visual'].includes(r.status)).length;
  out.push(`slop_lint: ${res.files.length} files scanned, ${run} rules run` +
    (res.design ? `, DESIGN.md ${path.relative(process.cwd(), res.design) || res.design}` : ', no DESIGN.md') +
    `, conditions ${Object.entries(res.conditions).filter(([k]) => k !== 'always').map(([k, v]) => `${k}=${v ? 'yes' : 'no'}`).join(' ')}`);
  const shown = res.rules.filter((r) => !['clean', 'skipped', 'visual'].includes(r.status))
    .sort((a, b) => SEV_ORDER[a.severity] - SEV_ORDER[b.severity]);
  for (const r of shown) {
    const flag = r.invalidWaiver ? '  [invalid waiver: not waivable]' : '';
    out.push('', `[${r.severity.toUpperCase()}] ${r.id}  ${r.status}  ${r.hits} hit${r.hits === 1 ? '' : 's'}` +
      (r.severity === 'yellow' && r.detect !== 'absence' ? ` (threshold ${r.threshold})` : '') + flag);
    if (r.status === 'waived') out.push(`  waiver: ${r.waiverReason}`);
    for (const m of r.matches.slice(0, 5)) out.push(`  ${m.file}${m.line ? ':' + m.line : ''}  ${m.excerpt}`);
    if (r.matches.length > 5) out.push(`  … ${r.matches.length - 5} more`);
    out.push(`  don't: ${r.dont}`, `  do: ${r.do}`);
  }
  const visual = res.rules.filter((r) => r.status === 'visual');
  if (visual.length) out.push('', `needs screenshot review (visual): ${visual.map((r) => r.id).join(', ')}`);
  const skipped = res.rules.filter((r) => r.status === 'skipped');
  if (skipped.length) out.push('', `skipped (condition): ${skipped.map((r) => r.id).join(', ')}`);
  const redFails = res.rules.filter((r) => r.status === 'fail' && r.severity === 'red').length;
  const yelFails = res.rules.filter((r) => r.status === 'fail' && r.severity === 'yellow').length;
  out.push('', `FAIL: ${redFails} red, ${yelFails} yellow over threshold | WARN: ${res.summary.warn} | waived: ${res.summary.waived} | invalid waivers: ${res.summary.invalidWaivers}`);
  return out.join('\n');
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
    if (opts.help) { console.log(USAGE); process.exit(0); }
    const res = lint(opts.paths, opts);
    console.log(opts.json ? JSON.stringify(res, null, 2) : formatHuman(res));
    process.exit(res.exit);
  } catch (e) {
    if (e instanceof UsageError) { console.error(`slop_lint: ${e.message}\n${USAGE}`); process.exit(2); }
    throw e;
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
