import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildScale, clampFor, formatCss, parseArgs } from '../type_scale.mjs';

const script = fileURLToPath(new URL('../type_scale.mjs', import.meta.url));

test('step 0 at ratio 1.25 has the known clamp', () => {
  const s = buildScale({ ratio: 1.25 });
  assert.equal(s.minRatio, 1.183);
  const step0 = s.steps.find((x) => x.step === 0);
  assert.equal(step0.minPx, 16);
  assert.equal(step0.maxPx, 16);
  assert.equal(step0.clamp, '1rem');
  const m2 = s.steps.find((x) => x.step === -2);
  assert.equal(m2.minPx, m2.maxPx);
  const shrunk = buildScale({ ratio: 1.25, minRatio: 1.2, minBase: 15 });
  assert.equal(shrunk.steps.find((x) => x.step === 0).minPx, 15);
  assert.equal(s.steps.length, 9);
  assert.equal(s.steps[0].name, '--step--2');
  assert.equal(s.steps.at(-1).name, '--step-6');
});

test('clamp math: slope and intercept follow the contract formula', () => {
  const { slope, intercept, clamp } = clampFor(20, 40, 390, 1440);
  // px endpoints 20 and 40; slope = 20/1050*100 = 1.905vw; intercept = (20 - 1.905*3.9)/16 = 0.786rem
  assert.equal(slope, 1.905);
  assert.equal(intercept, 0.786);
  assert.equal(clamp, 'clamp(1.25rem, 0.786rem + 1.905vw, 2.5rem)');
});

test('min-ratio floor and validation', () => {
  assert.equal(buildScale({ ratio: 1.125 }).minRatio, 1.125);
  assert.throws(() => buildScale({ ratio: 1.25, minRatio: 2.5 }));
  assert.throws(() => buildScale({ ratio: 2.5 }));
  assert.throws(() => parseArgs([]));
  assert.throws(() => execFileSync('node', [script, '--ratio', '1'], { stdio: 'pipe' }), (e) => e.status === 2);
});

test('css output carries the leading and measure tokens', () => {
  const css = formatCss(buildScale({ ratio: 1.2 }));
  assert.match(css, /--step-6: clamp\(/);
  assert.match(css, /--leading-body: 1.5;/);
  assert.match(css, /--measure: 65ch;/);
  const json = JSON.parse(execFileSync('node', [script, '--ratio', '1.2', '--format', 'json'], { encoding: 'utf8' }));
  assert.equal(json.ratio, 1.2);
  assert.equal(json.steps.length, 9);
});
