import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { roll, AXES, CONSTRAINTS, DIRECTORS, parseArgs } from '../roll_axes.mjs';

const script = fileURLToPath(new URL('../roll_axes.mjs', import.meta.url));

test('seeded rolls are reproducible and draw from the vocabularies', () => {
  const a = roll({ seed: 42 });
  const b = roll({ seed: 42 });
  assert.deepEqual(a, b);
  for (const k of Object.keys(AXES)) assert.ok(AXES[k].includes(a.axes[k]), k);
  assert.equal(a.constraints.length, 1);
  assert.ok(CONSTRAINTS.includes(a.constraints[0]));
  assert.equal(a.director, undefined);
  assert.notDeepEqual(roll({ seed: 43 }).axes, a.axes);
});

test('two constraints are distinct and quick mode adds a director', () => {
  for (let s = 0; s < 50; s++) {
    const r = roll({ seed: s, constraints: 2, mode: 'quick' });
    assert.equal(new Set(r.constraints).size, 2);
    assert.ok(DIRECTORS.includes(r.director));
  }
});

test('cli json output matches the library and bad args exit 2', () => {
  const out = JSON.parse(execFileSync('node', [script, '--seed', '7', '--json'], { encoding: 'utf8' }));
  assert.deepEqual(out, roll({ seed: 7 }));
  const text = execFileSync('node', [script, '--seed', '7'], { encoding: 'utf8' });
  assert.match(text, /^type: /m);
  assert.match(text, /^seed: 7$/m);
  assert.throws(() => parseArgs(['--constraints', '3']));
  assert.throws(() => execFileSync('node', [script, '--bogus'], { stdio: 'pipe' }), (e) => e.status === 2);
});
