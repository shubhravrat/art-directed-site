#!/usr/bin/env node
// roll_axes.mjs: random starting values for the six divergence axes plus creative constraints.
// Contract: CONTRACTS.md section 3 (vocabularies) and section 4 (CLI).
//   node scripts/roll_axes.mjs [--seed <int>] [--constraints 1|2] [--mode full|quick] [--austere] [--json]
// Exit 0 ok; 2 usage error.

import { randomInt } from 'node:crypto';
import { fileURLToPath } from 'node:url';

export const USAGE =
  'usage: roll_axes.mjs [--seed <int>] [--constraints 1|2] [--mode full|quick] [--austere] [--json]';

export const AXES = {
  type: ['grotesque', 'neo-grotesque', 'geometric', 'humanist', 'old-style serif', 'transitional serif',
    'didone', 'slab', 'mono', 'display', 'script'],
  layout: ['single-column', 'split', 'asymmetric', 'broken-grid', 'editorial-columns', 'poster',
    'index-list', 'sidebar', 'horizontal-scroll', 'modular-blocks', 'full-bleed'],
  colour: ['mono-tonal', 'neutral-plus-one', 'two-colour', 'complementary', 'analogous', 'duotone',
    'colour-blocking', 'dark-ground', 'material-derived'],
  graphics: ['type-only', 'photography', 'line-illustration', 'geometric', 'generative', 'data-graphic',
    '3d', 'collage', 'pattern', 'diagram'],
  surface: ['flat', 'print', 'paper', 'neo-brutalist', 'soft-skeuomorphic', 'blueprint', 'terminal',
    'risograph', 'duotone', 'line-art', 'isometric', 'pixel', 'collage', 'kinetic-type', 'material-you'],
  motion: ['none', 'one-load-moment', 'scroll-narrative', 'hover-only', 'kinetic-type', 'path-draw',
    'ambient', 'mechanical'],
};

// Default pool: constraints that sharpen a page without stripping it of material.
export const CONSTRAINTS = [
  'two colours only', 'one typeface', 'visible grid', 'no cards', 'no icons', 'one page one scroll',
  'monochrome plus one accent', 'no rounded corners', 'horizontal narrative', 'nothing smaller than 16px',
  'no section backgrounds', 'every number tabular', 'one sentence per section', 'one oversized image',
  'the signature element fills the first viewport', 'motion only on the signature element',
];
// Austerity pool: only with --austere. These produced pages that read as scanned documents when rolled blind.
export const AUSTERE = ['no photography', 'type-only hero', 'a single image', 'hand-drawn only', 'no hover states'];

// Directors eligible for the random quick-mode seat. 03, 09 and 10 are fixed panel members.
export const DIRECTORS = ['01-swiss-modernist', '02-editorial-art-director', '04-luxury-minimalist',
  '05-expressive-maximalist', '06-typographer', '07-motion-director', '08-creative-technologist'];

// mulberry32: small seeded PRNG, returns a function yielding ints in [0, max).
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function nextInt(max) {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const f = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return Math.floor(f * max);
  };
}

export function roll({ seed, constraints = 1, mode = 'full', austere = false } = {}) {
  const realSeed = Number.isInteger(seed) ? seed : randomInt(0, 2 ** 31 - 1);
  const next = mulberry32(realSeed);
  const pick = (arr) => arr[next(arr.length)];
  const axes = {};
  for (const k of Object.keys(AXES)) axes[k] = pick(AXES[k]);
  const pool = [...CONSTRAINTS, ...(austere ? AUSTERE : [])];
  const chosen = [];
  while (chosen.length < constraints && pool.length) chosen.push(pool.splice(next(pool.length), 1)[0]);
  const out = { seed: realSeed, axes, constraints: chosen };
  if (mode === 'quick') out.director = pick(DIRECTORS);
  return out;
}

export function formatText(r) {
  const lines = Object.entries(r.axes).map(([k, v]) => `${k}: ${v}`);
  lines.push(`constraints: ${r.constraints.join('; ')}`);
  if (r.director) lines.push(`director: ${r.director}`);
  lines.push(`seed: ${r.seed}`);
  return lines.join('\n');
}

export function parseArgs(argv) {
  const out = { seed: undefined, constraints: 1, mode: 'full', austere: false, json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => { const v = argv[++i]; if (v === undefined) throw new Error(`${a} needs a value`); return v; };
    if (a === '--seed') {
      const n = Number(val());
      if (!Number.isInteger(n) || n < 0) throw new Error('--seed must be a non-negative integer');
      out.seed = n;
    } else if (a === '--constraints') {
      const n = Number(val());
      if (n !== 1 && n !== 2) throw new Error('--constraints must be 1 or 2');
      out.constraints = n;
    } else if (a === '--austere') {
      out.austere = true;
    } else if (a === '--mode') {
      out.mode = val();
      if (!['full', 'quick'].includes(out.mode)) throw new Error('--mode must be full or quick');
    } else if (a === '--json') out.json = true;
    else if (a === '-h' || a === '--help') out.help = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  return out;
}

function main(argv) {
  let args;
  try { args = parseArgs(argv); } catch (e) {
    process.stderr.write(`${e.message}\n${USAGE}\n`);
    process.exit(2);
  }
  if (args.help) { process.stdout.write(USAGE + '\n'); return; }
  const r = roll(args);
  process.stdout.write((args.json ? JSON.stringify(r, null, 2) : formatText(r)) + '\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2));
