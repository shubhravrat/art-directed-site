#!/usr/bin/env node
// palette.mjs: OKLCH tokens, tonal scales, derived shades and contrast report for DESIGN.md roles.
// Contract: CONTRACTS.md section 4.
//   node scripts/palette.mjs --roles surface=#hex,text=#hex,primary=#hex,accent=#hex [--name <x>] [--format css|json|md] [--strict]
// Exit 0 ok; 1 with --strict when text/surface fails WCAG 4.5 or APCA Lc 60; 2 usage error.

import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// The four roles every DESIGN.md colour table must carry (CONTRACTS §3); similarity.mjs compares these only.
export const REQUIRED_ROLES = ['surface', 'text', 'primary', 'accent'];
const require = createRequire(import.meta.url);
const culori = require('culori');
const { oklch, rgb, p3, parse, formatHex, clampChroma, interpolate, wcagContrast } = culori;

const USAGE = 'usage: palette.mjs --roles surface=#hex,text=#hex,primary=#hex,accent=#hex [--name <x>] [--format css|json|md] [--strict]';

function usageError(msg) {
  process.stderr.write(`${msg ? msg + '\n' : ''}${USAGE}\n`);
  process.exit(2);
}

// ---------- argv ----------
function parseArgs(argv) {
  const out = { roles: [], name: 'palette', format: 'md', strict: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--roles') out.roles.push(argv[++i] ?? usageError('--roles needs a value'));
    else if (a.startsWith('--roles=')) out.roles.push(a.slice(8));
    else if (a === '--name') out.name = argv[++i] ?? usageError('--name needs a value');
    else if (a.startsWith('--name=')) out.name = a.slice(7);
    else if (a === '--format') out.format = argv[++i] ?? usageError('--format needs a value');
    else if (a.startsWith('--format=')) out.format = a.slice(9);
    else if (a === '--strict') out.strict = true;
    else if (a === '--json') out.format = 'json';
    else if (a === '-h' || a === '--help') { process.stdout.write(USAGE + '\n'); process.exit(0); }
    else usageError(`unknown argument: ${a}`);
  }
  if (!['css', 'json', 'md'].includes(out.format)) usageError(`bad --format: ${out.format}`);
  if (out.roles.length === 0) usageError('--roles is required');
  return out;
}

function parseColour(str) {
  let s = String(str).trim();
  if (/^[0-9a-f]{3}([0-9a-f]{3})?([0-9a-f]{2})?$/i.test(s)) s = '#' + s;
  const c = parse(s);
  if (!c) return null;
  return c;
}

function parseRoles(list) {
  const roles = {};
  for (const chunk of list) {
    // split on commas not inside parentheses (oklch(...) has no commas in modern syntax, but be safe)
    const parts = chunk.split(/,(?![^(]*\))/).map((p) => p.trim()).filter(Boolean);
    for (const p of parts) {
      const eq = p.indexOf('=');
      if (eq < 1) usageError(`bad role assignment: ${p}`);
      const role = p.slice(0, eq).trim().toLowerCase();
      if (!/^[a-z][a-z0-9-]*$/.test(role)) usageError(`bad role name: ${role}`);
      const col = parseColour(p.slice(eq + 1));
      if (!col) usageError(`cannot parse colour for ${role}: ${p.slice(eq + 1)}`);
      roles[role] = col;
    }
  }
  for (const r of REQUIRED_ROLES) if (!roles[r]) usageError(`missing role: ${r}`);
  return roles;
}

// ---------- colour helpers ----------
const clamp01 = (x) => Math.min(1, Math.max(0, x));

function toLch(c) {
  const o = oklch(c);
  return { mode: 'oklch', l: clamp01(o.l ?? 0), c: Math.max(0, o.c ?? 0), h: Number.isFinite(o.h) ? o.h : 0 };
}
function inGamutLch(l, c, h) {
  return clampChroma({ mode: 'oklch', l: clamp01(l), c: Math.max(0, c), h }, 'oklch', 'rgb');
}
function fmtOklch(c) {
  const o = toLch(c);
  return `oklch(${(o.l * 100).toFixed(1)}% ${o.c.toFixed(3)} ${o.h.toFixed(1)})`;
}
// Every sRGB read goes through one gamut-clamped conversion.
function toSrgb(c) { const o = toLch(c); return rgb(inGamutLch(o.l, o.c, o.h)); }
function fmtHex(c) {
  return formatHex(toSrgb(c));
}
function fmtP3(c) {
  const q = p3(c);
  const f = (v) => clamp01(v).toFixed(4);
  return `color(display-p3 ${f(q.r)} ${f(q.g)} ${f(q.b)})`;
}
function describe(c) {
  return { oklch: fmtOklch(c), hex: fmtHex(c), p3: fmtP3(c) };
}

// ---------- WCAG 2.x ----------
function wcagRatio(a, b) {
  return wcagContrast(toSrgb(a), toSrgb(b));
}

// ---------- APCA-W3 0.1.9 (constants 0.0.98G-4g), implemented from the public algorithm ----------
const APCA = {
  mainTRC: 2.4,
  sRco: 0.2126729, sGco: 0.7151522, sBco: 0.0721750,
  normBG: 0.56, normTXT: 0.57, revTXT: 0.62, revBG: 0.65,
  blkThrs: 0.022, blkClmp: 1.414, scaleBoW: 1.14, scaleWoB: 1.14,
  loBoWoffset: 0.027, loWoBoffset: 0.027, loClip: 0.1, deltaYmin: 0.0005,
};
function apcaY(c) {
  const s = toSrgb(c);
  const lin = (v) => Math.pow(clamp01(v), APCA.mainTRC);
  return APCA.sRco * lin(s.r) + APCA.sGco * lin(s.g) + APCA.sBco * lin(s.b);
}
function apcaLc(text, bg) {
  let Ytxt = apcaY(text), Ybg = apcaY(bg);
  const soft = (Y) => (Y > APCA.blkThrs ? Y : Y + Math.pow(APCA.blkThrs - Y, APCA.blkClmp));
  Ytxt = soft(Ytxt); Ybg = soft(Ybg);
  if (Math.abs(Ybg - Ytxt) < APCA.deltaYmin) return 0;
  let sapc, out;
  if (Ybg > Ytxt) {
    sapc = (Math.pow(Ybg, APCA.normBG) - Math.pow(Ytxt, APCA.normTXT)) * APCA.scaleBoW;
    out = sapc < APCA.loClip ? 0 : sapc - APCA.loBoWoffset;
  } else {
    sapc = (Math.pow(Ybg, APCA.revBG) - Math.pow(Ytxt, APCA.revTXT)) * APCA.scaleWoB;
    out = sapc > -APCA.loClip ? 0 : sapc + APCA.loWoBoffset;
  }
  return out * 100;
}

// ---------- scale and derived ----------
const SCALE_STEPS = [
  [50, 0.975], [100, 0.95], [200, 0.90], [300, 0.83], [400, 0.74], [500, 0.65],
  [600, 0.56], [700, 0.47], [800, 0.38], [900, 0.29], [950, 0.21],
];
function tonalScale(role) {
  const base = toLch(role);
  const headroom = Math.max(0.02, Math.min(base.l, 1 - base.l));
  const scale = {};
  for (const [step, L] of SCALE_STEPS) {
    // chroma falls toward both ends so 50 and 950 stay clean, never above the role's own chroma
    const ratio = Math.min(1, Math.min(L, 1 - L) / headroom);
    const c = base.c * ratio;
    scale[step] = describe(inGamutLch(L, c, base.h));
  }
  return scale;
}

function derived(roleName, role, roles) {
  const r = toLch(role);
  const s = toLch(roles.surface);
  const t = toLch(roles.text);
  const lightColour = r.l > 0.5;
  const lightGround = s.l > 0.5;
  const dir = lightColour ? -1 : 1;
  const hover = inGamutLch(r.l + dir * 0.06, r.c, r.h);
  const active = inGamutLch(r.l + dir * 0.10, r.c, r.h);
  const mixed = toLch(interpolate([r, s], 'oklch')(0.5));
  const border = inGamutLch(lightGround ? 0.80 : 0.30, r.c * 0.25, Number.isFinite(mixed.h) ? mixed.h : r.h);
  const muted = inGamutLch(r.l + (s.l - r.l) * 0.35, r.c * 0.4, r.h);
  // text-on-<role>: black-ish or white-ish, tinted with the role hue, derived from the text role
  const dark = inGamutLch(t.l < 0.5 ? t.l : 0.15, Math.min(0.02, Math.max(t.c, 0.01)), r.h);
  const light = inGamutLch(t.l >= 0.5 ? t.l : 0.97, Math.min(0.015, Math.max(t.c, 0.006)), r.h);
  // pick by the weaker of the two normalised scores so WCAG and APCA both count
  const score = (cand) => Math.min(wcagRatio(cand, role) / 4.5, Math.abs(apcaLc(cand, role)) / 60);
  const textOn = score(dark) >= score(light) ? dark : light;
  const out = { hover: describe(hover), active: describe(active), border: describe(border), muted: describe(muted) };
  out[`text-on-${roleName}`] = describe(textOn);
  return { out, raw: { hover, active, border, muted, textOn } };
}

// ---------- contrast ----------
function pairReport(pair, fg, bg, level) {
  const ratio = wcagRatio(fg, bg);
  const lc = apcaLc(fg, bg);
  const wcagMin = level === 'body' ? 4.5 : 3;
  const apcaMin = level === 'body' ? 60 : 45;
  return {
    pair, level,
    ratio: Math.round(ratio * 100) / 100,
    lc: Math.round(lc * 10) / 10,
    wcag: ratio >= wcagMin ? 'pass' : 'fail',
    apca: Math.abs(lc) >= apcaMin ? 'pass' : 'fail',
    apcaPreferred: level === 'body' ? (Math.abs(lc) >= 75 ? 'pass' : 'fail') : undefined,
  };
}

function build(args) {
  const roles = parseRoles(args.roles);
  const result = { name: args.name, roles: {}, contrast: [] };
  const raw = {};
  for (const [name, col] of Object.entries(roles)) {
    const d = derived(name, col, roles);
    raw[name] = d.raw;
    result.roles[name] = { ...describe(col), scale: tonalScale(col), derived: d.out };
  }
  const C = result.contrast;
  C.push(pairReport('text/surface', roles.text, roles.surface, 'body'));
  C.push(pairReport('text/primary', roles.text, roles.primary, 'body'));
  C.push(pairReport('accent/surface', roles.accent, roles.surface, 'ui'));
  C.push(pairReport('text-on-primary/primary', raw.primary.textOn, roles.primary, 'body'));
  C.push(pairReport('text-on-accent/accent', raw.accent.textOn, roles.accent, 'body'));
  C.push(pairReport('muted-text/surface', raw.text.muted, roles.surface, 'body'));
  for (const extra of Object.keys(roles)) {
    if (['surface', 'text', 'primary', 'accent'].includes(extra)) continue;
    C.push(pairReport(`text-on-${extra}/${extra}`, raw[extra].textOn, roles[extra], 'body'));
  }
  return result;
}

// ---------- output ----------
function renderCss(r) {
  const fb = [], ok = [];
  for (const [name, role] of Object.entries(r.roles)) {
    fb.push(`  --color-${name}: ${role.hex};`); ok.push(`  --color-${name}: ${role.oklch};`);
    for (const [step, v] of Object.entries(role.scale)) { fb.push(`  --color-${name}-${step}: ${v.hex};`); ok.push(`  --color-${name}-${step}: ${v.oklch};`); }
    for (const [k, v] of Object.entries(role.derived)) {
      const key = k.startsWith('text-on-') ? k : `${name}-${k}`;
      fb.push(`  --color-${key}: ${v.hex};`); ok.push(`  --color-${key}: ${v.oklch};`);
    }
  }
  const lines = [];
  lines.push(`/* ${r.name}: generated by palette.mjs. Hex fallbacks first, OKLCH wins where supported. */`);
  lines.push('@supports not (color: oklch(0% 0 0)) {');
  lines.push('  :root {');
  lines.push(...fb.map((l) => '  ' + l));
  lines.push('  }');
  lines.push('}');
  lines.push(':root {');
  lines.push(...ok);
  lines.push('}');
  lines.push('');
  lines.push('/* contrast */');
  for (const c of r.contrast) lines.push(`/* ${c.pair}: ${c.ratio}:1 ${c.wcag} WCAG, Lc ${c.lc} ${c.apca} APCA (${c.level}) */`);
  return lines.join('\n');
}

function renderMd(r) {
  const lines = [];
  lines.push('| role | oklch | hex |');
  lines.push('|---|---|---|');
  for (const [name, role] of Object.entries(r.roles)) lines.push(`| ${name} | ${role.oklch} | ${role.hex} |`);
  for (const [name, role] of Object.entries(r.roles)) {
    for (const [k, v] of Object.entries(role.derived)) {
      const key = k.startsWith('text-on-') ? k : `${name}-${k}`;
      lines.push(`| ${key} | ${v.oklch} | ${v.hex} |`);
    }
  }
  lines.push('');
  lines.push('| pair | level | WCAG ratio | WCAG | APCA Lc | APCA |');
  lines.push('|---|---|---|---|---|---|');
  for (const c of r.contrast) {
    const apca = c.apca === 'pass' && c.apcaPreferred === 'fail' ? 'pass (below 75 preferred)' : c.apca;
    lines.push(`| ${c.pair} | ${c.level} | ${c.ratio.toFixed(2)}:1 | ${c.wcag} | ${c.lc.toFixed(1)} | ${apca} |`);
  }
  return lines.join('\n');
}

// ---------- main ----------
function main(argv) {
  const args = parseArgs(argv);
  const result = build(args);
  if (args.format === 'json') process.stdout.write(JSON.stringify(result, null, 2) + '\n');
  else if (args.format === 'css') process.stdout.write(renderCss(result) + '\n');
  else process.stdout.write(renderMd(result) + '\n');

  if (args.strict) {
    const body = result.contrast.find((c) => c.pair === 'text/surface');
    if (body.wcag === 'fail' || body.apca === 'fail') {
      process.stderr.write(`strict: text/surface fails (${body.ratio}:1, Lc ${body.lc})\n`);
      process.exit(1);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
