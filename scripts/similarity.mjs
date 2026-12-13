#!/usr/bin/env node
// similarity.mjs: compare two DESIGN.md files on palette, type families and layout fields.
// Contract: CONTRACTS.md section 3 (machine-read formats) and section 4 (CLI, verdict).
//   node scripts/similarity.mjs <DESIGN.md A> <DESIGN.md B> [--json]
// Exit 0 distinct; 1 too-similar; 2 usage error or a file without a ## Colour table.

import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { REQUIRED_ROLES } from './palette.mjs';

const require = createRequire(import.meta.url);
const { converter, parse } = require('culori');
const toOklab = converter('oklab');

export const USAGE = 'usage: similarity.mjs <DESIGN.md A> <DESIGN.md B> [--json]';
export const DE_THRESHOLD = 0.08;
export const TYPE_FIELDS = ['Display', 'Body', 'Mono'];
export const LAYOUT_FIELDS = ['Hero', 'Nav', 'Features', 'Footer', 'Grid'];

// Split markdown into { heading: bodyText } keyed by the text after "## ".
export function sections(md) {
  const out = {};
  let current = null;
  for (const line of md.split(/\r?\n/)) {
    const m = /^##\s+(.+?)\s*$/.exec(line);
    if (m) { current = m[1].toLowerCase(); out[current] = []; continue; }
    if (current) out[current].push(line);
  }
  for (const k of Object.keys(out)) out[k] = out[k].join('\n');
  return out;
}

export function parseColourTable(text) {
  const roles = {};
  for (const line of (text ?? '').split('\n')) {
    if (!line.trim().startsWith('|')) continue;
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells.length < 2) continue;
    const role = cells[0].toLowerCase();
    if (role === 'role' || /^:?-{2,}:?$/.test(role) || !role) continue;
    const candidate = cells.slice(1).map((c) => parse(c)).find(Boolean);
    if (!candidate) continue;
    const lab = toOklab(candidate);
    roles[role] = { l: lab.l, a: lab.a ?? 0, b: lab.b ?? 0, source: cells.slice(1).find((c) => parse(c)) };
  }
  return roles;
}

export function parseDashLines(text, fields) {
  const out = {};
  for (const f of fields) {
    const m = new RegExp(`^-\\s*${f}\\s*:\\s*(.+)$`, 'im').exec(text ?? '');
    out[f] = m ? m[1].trim() : null;
  }
  return out;
}

export function parseDesign(md) {
  const s = sections(md);
  return {
    colour: parseColourTable(s['colour']),
    hasColour: 'colour' in s,
    type: parseDashLines(s['type'], TYPE_FIELDS),
    hasType: 'type' in s,
    layout: parseDashLines(s['layout structure'], LAYOUT_FIELDS),
    hasLayout: 'layout structure' in s,
  };
}

export const deltaE = (p, q) => Math.hypot(p.l - q.l, p.a - q.a, p.b - q.b);

// Value before any parenthesis, lowercased and trimmed.
export const normalise = (v) => (v ? v.split('(')[0].trim().toLowerCase() : null);

export function compare(a, b) {
  const colour = [];
  // Only the contract's base roles count; derived shades (hover, border, muted) track their base role and would inflate the tally.
  for (const role of REQUIRED_ROLES) {
    if (!(role in a.colour) || !(role in b.colour)) continue;
    const de = deltaE(a.colour[role], b.colour[role]);
    colour.push({ role, a: a.colour[role].source, b: b.colour[role].source, deltaE: Number(de.toFixed(4)), shared: de < DE_THRESHOLD });
  }
  const type = TYPE_FIELDS.map((f) => {
    const na = normalise(a.type[f]);
    const nb = normalise(b.type[f]);
    return { field: f, a: a.type[f], b: b.type[f], shared: !!na && na === nb && na !== 'none' };
  });
  const layout = LAYOUT_FIELDS.map((f) => {
    const na = normalise(a.layout[f]);
    const nb = normalise(b.layout[f]);
    return { field: f, a: a.layout[f], b: b.layout[f], shared: !!na && na === nb };
  });
  const sharedRoles = colour.filter((c) => c.shared).length;
  const sharedDisplayBody = type.some((t) => t.shared && t.field !== 'Mono');
  const sharedLayout = layout.filter((l) => l.shared).length;
  const reasons = [];
  if (sharedRoles >= 2) reasons.push(`${sharedRoles} colour roles within deltaE ${DE_THRESHOLD}`);
  if (sharedDisplayBody) reasons.push('shared display or body family');
  if (sharedLayout >= 3) reasons.push(`${sharedLayout} of ${LAYOUT_FIELDS.length} layout fields equal`);
  return { colour, type, layout, sharedRoles, sharedDisplayBody, sharedLayout, reasons,
    verdict: reasons.length ? 'too-similar' : 'distinct' };
}

const pad = (s, n) => String(s ?? '-').padEnd(n);

export function formatText(r) {
  const out = ['colour'];
  out.push(`  ${pad('role', 10)} ${pad('A', 26)} ${pad('B', 26)} ${pad('dE', 8)} shared`);
  for (const c of r.colour) out.push(`  ${pad(c.role, 10)} ${pad(c.a, 26)} ${pad(c.b, 26)} ${pad(c.deltaE.toFixed(3), 8)} ${c.shared ? 'yes' : 'no'}`);
  out.push('type');
  for (const t of r.type) out.push(`  ${pad(t.field, 10)} ${pad(t.a, 26)} ${pad(t.b, 26)} ${pad('', 8)} ${t.shared ? 'yes' : 'no'}`);
  out.push('layout');
  for (const l of r.layout) out.push(`  ${pad(l.field, 10)} ${pad(l.a, 26)} ${pad(l.b, 26)} ${pad('', 8)} ${l.shared ? 'yes' : 'no'}`);
  out.push(`verdict: ${r.verdict}${r.reasons.length ? ' (' + r.reasons.join('; ') + ')' : ''}`);
  return out.join('\n');
}

export function parseArgs(argv) {
  const out = { files: [], json: false, help: false };
  for (const a of argv) {
    if (a === '--json') out.json = true;
    else if (a === '-h' || a === '--help') out.help = true;
    else if (a.startsWith('-')) throw new Error(`unknown argument: ${a}`);
    else out.files.push(a);
  }
  if (!out.help && out.files.length !== 2) throw new Error('two DESIGN.md paths are required');
  return out;
}

function load(path) {
  let md;
  try { md = readFileSync(path, 'utf8'); } catch (e) { throw new Error(`cannot read ${path}: ${e.message}`); }
  const d = parseDesign(md);
  if (!d.hasColour || Object.keys(d.colour).length === 0) throw new Error(`${path}: no ## Colour table found`);
  if (!d.hasType) process.stderr.write(`warning: ${path} has no ## Type section\n`);
  if (!d.hasLayout) process.stderr.write(`warning: ${path} has no ## Layout structure section\n`);
  return d;
}

function main(argv) {
  let args, result;
  try {
    args = parseArgs(argv);
    if (args.help) { process.stdout.write(USAGE + '\n'); return; }
    result = compare(load(args.files[0]), load(args.files[1]));
  } catch (e) {
    process.stderr.write(`${e.message}\n${USAGE}\n`);
    process.exit(2);
  }
  process.stdout.write((args.json ? JSON.stringify(result, null, 2) : formatText(result)) + '\n');
  process.exit(result.verdict === 'too-similar' ? 1 : 0);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2));
