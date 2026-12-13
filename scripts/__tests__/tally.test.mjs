import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tallyBallots, tallyScores, groupFixes, parseArgs } from '../tally.mjs';

const fx = (p) => fileURLToPath(new URL(`./fixtures/${p}`, import.meta.url));
const script = fileURLToPath(new URL('../tally.mjs', import.meta.url));
const load = (p) => JSON.parse(readFileSync(fx(p), 'utf8'));

test('IRV over the 5-ballot fixture picks P03 and a diverse shortlist', () => {
  const r = tallyBallots(load('ballots/ballots.json'), load('ballots/pitches.json'));
  assert.equal(r.winner, 'P03');
  assert.deepEqual(r.ranking, ['P03', 'P04', 'P02', 'P01']);
  assert.equal(r.rounds.length, 3);
  assert.equal(r.rounds[0].eliminated, 'P01');
  assert.equal(r.rounds[1].eliminated, 'P02');
  assert.deepEqual(r.rounds[2].tally, { P03: 3, P04: 2 });
  assert.deepEqual(r.shortlist, { pitches: ['P03', 'P04', 'P01'], threshold: 4, relaxed: false });
  assert.equal(r.flaws.P05.count, 3);
  assert.equal(r.flaws.P01.count, 3);
  assert.equal(r.steal.length, 3);
  assert.equal(r.vetoes[0].pitch, 'P05');
});

test('ballots cli reads pitches.json from the same directory', () => {
  const p = spawnSync('node', [script, '--ballots', fx('ballots/ballots.json'), '--json'], { encoding: 'utf8' });
  assert.equal(p.status, 0, p.stderr);
  assert.equal(JSON.parse(p.stdout).winner, 'P03');
  assert.equal(JSON.parse(p.stdout).axesKnown, true);
});

test('scores fixture that misses the bar', () => {
  const r = tallyScores(load('scores-fail.json'));
  assert.equal(r.mean, 7.5);
  assert.equal(r.min, 6);
  assert.equal(r.below7.length, 1);
  assert.equal(r.vetoes.length, 1);
  assert.equal(r.tests.swap.pass, false);
  assert.equal(r.ship, false);
  assert.equal(r.agreedFixes[0].count, 2);
  assert.equal(r.agreedFixes[1].count, 2);
  const p = spawnSync('node', [script, '--scores', fx('scores-fail.json'), '--bar'], { encoding: 'utf8' });
  assert.equal(p.status, 1);
  assert.match(p.stdout, /ship: false/);
});

test('scores fixture that passes the bar', () => {
  const r = tallyScores(load('scores-pass.json'));
  assert.equal(r.mean, 8.25);
  assert.equal(r.min, 8);
  assert.equal(r.ship, true);
  assert.equal(r.agreedFixes[0].count, 2);
  assert.deepEqual(r.agreedFixes[0].directors, ['01-swiss-modernist', '06-typographer']);
  const p = spawnSync('node', [script, '--scores', fx('scores-pass.json'), '--bar'], { encoding: 'utf8' });
  assert.equal(p.status, 0);
});

test('fix grouping ignores punctuation and case', () => {
  const g = groupFixes([{ director: 'a', fix: 'Sticky NAV, mobile.' }, { director: 'b', fix: 'make the nav sticky' }, { director: 'c', fix: 'drop the icons' }]);
  assert.equal(g[0].count, 2);
  assert.equal(g.length, 2);
});

test('usage errors', () => {
  assert.throws(() => parseArgs([]));
  assert.throws(() => parseArgs(['--ballots', 'a', '--scores', 'b']));
  assert.equal(spawnSync('node', [script, '--scores', '/nonexistent.json']).status, 2);
});
