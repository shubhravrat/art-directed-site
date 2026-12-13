#!/usr/bin/env node
// type_scale.mjs: fluid modular type scale as clamp() custom properties.
// Contract: CONTRACTS.md section 4.
//   node scripts/type_scale.mjs --ratio <n> [--base 16] [--min-vw 390] [--max-vw 1440] [--steps -2:6]
//                               [--min-ratio <n>] [--min-base <px>] [--format css|json]
// At the min viewport the scale uses min-ratio (default: ratio - 0.067, floor 1.125) on min-base (default: base), so step 0 stays at base;
// at the max viewport it uses ratio on base. Pass --min-ratio / --min-base to shrink on small screens. Exit 0 ok; 2 usage error.

import { fileURLToPath } from 'node:url';

export const USAGE =
  'usage: type_scale.mjs --ratio <n> [--base 16] [--min-vw 390] [--max-vw 1440] [--steps -2:6] [--min-ratio <n>] [--min-base <px>] [--format css|json]';

const round = (n, d) => Number(n.toFixed(d));

export function stepName(step) {
  return step < 0 ? `--step--${Math.abs(step)}` : `--step-${step}`;
}

// Returns the clamp() string and the px endpoints for one step.
export function clampFor(minPx, maxPx, minVw, maxVw) {
  const minRem = minPx / 16;
  const maxRem = maxPx / 16;
  // vw coefficient is px-based: 1vw = 1% of viewport width in px. Intercept is converted to rem.
  const slope = ((maxPx - minPx) / (maxVw - minVw)) * 100;
  const intercept = (minPx - (slope * minVw) / 100) / 16;
  const fmt = (n) => String(round(n, 3));
  const sign = slope < 0 ? '-' : '+';
  // Smaller endpoint first so clamp() stays valid when the scale shrinks upward (negative slope).
  const lo = Math.min(minRem, maxRem);
  const hi = Math.max(minRem, maxRem);
  const clamp = lo === hi ? `${fmt(lo)}rem` : `clamp(${fmt(lo)}rem, ${fmt(intercept)}rem ${sign} ${fmt(Math.abs(slope))}vw, ${fmt(hi)}rem)`;
  return { clamp, slope: round(slope, 3), intercept: round(intercept, 3) };
}

export function buildScale({ ratio, base = 16, minBase, minVw = 390, maxVw = 1440, steps = [-2, 6], minRatio } = {}) {
  if (typeof ratio !== 'number' || ratio < 1.067 || ratio > 2) throw new Error('--ratio must be in [1.067, 2]');
  if (!(maxVw > minVw)) throw new Error('--max-vw must be greater than --min-vw');
  // Defaults keep step 0 at base on every viewport (body never under 16px) and tighten the ratio a little on small
  // screens so display steps stay fluid. Steps below 0 use the full ratio at both ends. --min-ratio / --min-base override.
  const mr = minRatio ?? Math.max(1.125, round(ratio - 0.067, 3));
  if (mr < 1 || mr > 2) throw new Error('--min-ratio must be in [1, 2]');
  const [from, to] = steps;
  if (!(from <= to)) throw new Error('--steps must be from:to with from <= to');
  const mb = minBase ?? base;
  if (!(mb > 0)) throw new Error('--min-base must be positive');
  const out = [];
  for (let s = from; s <= to; s++) {
    const minPx = round(mb * (s < 0 ? ratio : mr) ** s, 2);
    const maxPx = round(base * ratio ** s, 2);
    const { clamp } = clampFor(minPx, maxPx, minVw, maxVw);
    out.push({ step: s, name: stepName(s), minPx, maxPx, clamp });
  }
  return { ratio, minRatio: mr, base, minBase: mb, minVw, maxVw, steps: out };
}

export function formatCss(scale) {
  const lines = [':root {'];
  for (const s of scale.steps) {
    lines.push(`  /* ${s.name}: ${s.minPx}px at ${scale.minVw}px viewport to ${s.maxPx}px at ${scale.maxVw}px */`);
    lines.push(`  ${s.name}: ${s.clamp};`);
  }
  lines.push('  --leading-tight: 1.1;', '  --leading-body: 1.5;', '  --leading-loose: 1.7;', '  --measure: 65ch;', '}');
  return lines.join('\n');
}

export function formatJson(scale) {
  const steps = scale.steps.map(({ step, minPx, maxPx, clamp }) => ({ step, minPx, maxPx, clamp }));
  return JSON.stringify({ ratio: scale.ratio, minRatio: scale.minRatio, base: scale.base, steps }, null, 2);
}

export function parseArgs(argv) {
  const out = { ratio: undefined, base: 16, minBase: undefined, minVw: 390, maxVw: 1440, steps: [-2, 6], minRatio: undefined, format: 'css', help: false };
  const num = (flag, v) => {
    const n = Number(v);
    if (v === undefined || v === '' || Number.isNaN(n)) throw new Error(`${flag} needs a number`);
    return n;
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--ratio') out.ratio = num(a, argv[++i]);
    else if (a === '--base') out.base = num(a, argv[++i]);
    else if (a === '--min-vw') out.minVw = num(a, argv[++i]);
    else if (a === '--max-vw') out.maxVw = num(a, argv[++i]);
    else if (a === '--min-ratio') out.minRatio = num(a, argv[++i]);
    else if (a === '--min-base') out.minBase = num(a, argv[++i]);
    else if (a === '--steps') {
      const m = /^(-?\d+):(-?\d+)$/.exec(argv[++i] ?? '');
      if (!m) throw new Error('--steps must look like -2:6');
      out.steps = [Number(m[1]), Number(m[2])];
    } else if (a === '--format') {
      out.format = argv[++i];
      if (!['css', 'json'].includes(out.format)) throw new Error('--format must be css or json');
    } else if (a === '--json') out.format = 'json';
    else if (a === '-h' || a === '--help') out.help = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  if (!out.help && out.ratio === undefined) throw new Error('--ratio is required');
  return out;
}

function main(argv) {
  let args, scale;
  try {
    args = parseArgs(argv);
    if (args.help) { process.stdout.write(USAGE + '\n'); return; }
    scale = buildScale(args);
  } catch (e) {
    process.stderr.write(`${e.message}\n${USAGE}\n`);
    process.exit(2);
  }
  process.stdout.write((args.format === 'json' ? formatJson(scale) : formatCss(scale)) + '\n');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2));
