import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseDesign, compare, deltaE, normalise, parseArgs } from '../similarity.mjs';

const fx = (p) => fileURLToPath(new URL(`./fixtures/${p}`, import.meta.url));
const script = fileURLToPath(new URL('../similarity.mjs', import.meta.url));
const design = (p) => parseDesign(readFileSync(fx(p), 'utf8'));

test('parser reads colour table, type and layout lines', () => {
  const a = design('design-a.md');
  assert.deepEqual(Object.keys(a.colour), ['surface', 'text', 'primary', 'accent']);
  assert.ok(Math.abs(a.colour.surface.l - 0.98) < 0.001);
  assert.equal(a.type.Display, 'Söhne (neo-grotesque)');
  assert.equal(a.layout.Grid, '12 col, 24px gutter');
  assert.equal(normalise('Type-only (big)'), 'type-only');
});

test('too-similar pair', () => {
  const r = compare(design('design-a.md'), design('design-b-similar.md'));
  assert.equal(r.verdict, 'too-similar');
  assert.equal(r.sharedRoles, 3);
  assert.equal(r.sharedDisplayBody, true);
  assert.equal(r.sharedLayout, 3);
  assert.equal(r.colour.find((c) => c.role === 'accent').deltaE, 0);
  assert.equal(r.colour.find((c) => c.role === 'primary').shared, false);
  const p = spawnSync('node', [script, fx('design-a.md'), fx('design-b-similar.md')], { encoding: 'utf8' });
  assert.equal(p.status, 1);
  assert.match(p.stdout, /verdict: too-similar/);
});

test('distinct pair', () => {
  const r = compare(design('design-a.md'), design('design-c-distinct.md'));
  assert.equal(r.verdict, 'distinct');
  assert.equal(r.sharedRoles, 0);
  assert.equal(r.sharedDisplayBody, false);
  assert.equal(r.sharedLayout, 1); // Footer colophon on both
  const p = spawnSync('node', [script, fx('design-a.md'), fx('design-c-distinct.md'), '--json'], { encoding: 'utf8' });
  assert.equal(p.status, 0);
  assert.equal(JSON.parse(p.stdout).verdict, 'distinct');
});

test('deltaE is euclidean in oklab and usage errors exit 2', () => {
  assert.equal(deltaE({ l: 0, a: 0, b: 0 }, { l: 0.03, a: 0.04, b: 0 }), 0.05);
  assert.throws(() => parseArgs(['only-one.md']));
  const p = spawnSync('node', [script, fx('design-a.md'), fx('scores-pass.json')], { encoding: 'utf8' });
  assert.equal(p.status, 2);
  assert.match(p.stderr, /no ## Colour table/);
});
