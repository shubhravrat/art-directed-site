#!/usr/bin/env node
// tally.mjs: panel vote tally. Ballots mode runs instant-runoff voting over director rankings;
// scores mode checks a review round against the ship bar.
// Contract: CONTRACTS.md section 4 (CLI, ballot and score JSON formats).
//   node scripts/tally.mjs --ballots <json> [--shortlist 3] [--json]
//   node scripts/tally.mjs --scores <json> [--bar] [--json]
// Exit 0 ok; 1 with --bar when ship is false; 2 usage error.

import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const USAGE =
  'usage: tally.mjs --ballots <json> [--shortlist 3] [--json]\n       tally.mjs --scores <json> [--bar] [--json]';

const AXIS_KEYS = ['type', 'layout', 'colour', 'graphics', 'surface', 'motion'];

// ---------- instant-runoff ----------
export function bordaPoints(ballots, candidates) {
  const pts = Object.fromEntries(candidates.map((c) => [c, 0]));
  for (const b of ballots) {
    const r = b.ranking ?? [];
    r.forEach((id, i) => { if (id in pts) pts[id] += r.length - i; });
  }
  return pts;
}

export function runIrv(ballots) {
  const candidates = [...new Set(ballots.flatMap((b) => b.ranking ?? []))].sort();
  const borda = bordaPoints(ballots, candidates);
  let remaining = [...candidates];
  const rounds = [];
  const eliminated = [];
  while (remaining.length > 1) {
    const tally = Object.fromEntries(remaining.map((c) => [c, 0]));
    let active = 0;
    for (const b of ballots) {
      const first = (b.ranking ?? []).find((id) => remaining.includes(id));
      if (first) { tally[first] += 1; active += 1; }
    }
    // Lowest first-preference count goes; ties by lower Borda total, then the later pitch id.
    const loser = [...remaining].sort((a, b) =>
      tally[a] - tally[b] || borda[a] - borda[b] || b.localeCompare(a))[0];
    const leader = [...remaining].sort((a, b) => tally[b] - tally[a])[0];
    rounds.push({ round: rounds.length + 1, tally, active, majority: tally[leader] * 2 > active ? leader : null, eliminated: loser });
    eliminated.push(loser);
    remaining = remaining.filter((c) => c !== loser);
  }
  const ranking = [...remaining, ...eliminated.reverse()];
  return { candidates, borda, rounds, ranking, winner: ranking[0] ?? null };
}

export function axisDifferences(a, b) {
  if (!a || !b) return AXIS_KEYS.length; // unknown axes are treated as distinct
  return AXIS_KEYS.filter((k) => String(a[k] ?? '').toLowerCase() !== String(b[k] ?? '').toLowerCase()).length;
}

export function shortlist(ranking, axesById, n = 3) {
  const result = { pitches: [], threshold: 4, relaxed: false };
  if (!ranking.length) return result;
  for (const threshold of [4, 3, 2]) {
    const picked = [ranking[0]];
    for (const id of ranking.slice(1)) {
      if (picked.length >= n) break;
      if (picked.every((p) => axisDifferences(axesById[p], axesById[id]) >= threshold)) picked.push(id);
    }
    result.pitches = picked;
    result.threshold = threshold;
    result.relaxed = threshold < 4;
    if (picked.length >= Math.min(n, ranking.length)) break;
  }
  return result;
}

export function tallyBallots(data, pitches, n = 3) {
  const ballots = data.ballots ?? [];
  const irv = runIrv(ballots);
  const axesById = Object.fromEntries((pitches?.pitches ?? []).map((p) => [p.id, p.axes]));
  const flaws = {};
  for (const b of ballots) for (const [id, text] of Object.entries(b.flaws ?? {})) {
    (flaws[id] ??= { count: 0, notes: [] }).count += 1;
    flaws[id].notes.push({ director: b.director, flaw: text });
  }
  const steal = ballots.filter((b) => b.steal?.from === irv.winner)
    .map((b) => ({ director: b.director, element: b.steal.element }));
  return { ...irv, shortlist: shortlist(irv.ranking, axesById, n), vetoes: data.vetoes ?? [], flaws, steal,
    axesKnown: Object.keys(axesById).length > 0 };
}

export function formatBallots(r) {
  const out = [];
  r.rounds.forEach((rd) => {
    const t = Object.entries(rd.tally).map(([id, c]) => `${id}=${c}`).join(' ');
    out.push(`round ${rd.round}: ${t}  eliminated ${rd.eliminated}${rd.majority ? ` (majority ${rd.majority})` : ''}`);
  });
  out.push(`ranking: ${r.ranking.join(' > ')}`, `winner: ${r.winner}`);
  const sl = r.shortlist;
  out.push(`shortlist: ${sl.pitches.join(', ')}${sl.relaxed ? ` (axis difference relaxed to ${sl.threshold} of 6)` : ''}`);
  if (!r.axesKnown) out.push('note: no pitches.json axes found, shortlist diversity not checked');
  out.push(`vetoes: ${r.vetoes.length ? r.vetoes.map((v) => `${v.director} on ${v.pitch}: ${v.problem}`).join(' | ') : 'none'}`);
  const fl = Object.entries(r.flaws).sort((a, b) => b[1].count - a[1].count).map(([id, f]) => `${id}=${f.count}`);
  out.push(`flaws: ${fl.length ? fl.join(' ') : 'none'}`);
  out.push(`steal for ${r.winner}: ${r.steal.length ? r.steal.map((s) => `${s.element} (${s.director})`).join(' | ') : 'none'}`);
  return out.join('\n');
}

// ---------- scores ----------
const STOP = new Set(['the', 'and', 'for', 'with', 'that', 'this', 'into', 'from', 'are', 'not', 'but', 'its',
  'use', 'make', 'more', 'less', 'one', 'all', 'too', 'any', 'you', 'can', 'should', 'than', 'then', 'onto']);

export function significantWords(text) {
  return new Set(String(text ?? '').toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/)
    .filter((w) => w.length >= 3 && !STOP.has(w)));
}

export function groupFixes(reviews) {
  // Two fixes agree when they share at least 2 significant words AND a Jaccard overlap of 0.15 or more with the
  // group's first fix (not with any member), so long fixes cannot chain the whole panel into one group.
  const groups = [];
  const overlap = (a, b) => {
    const inter = [...a].filter((w) => b.has(w)).length;
    const union = new Set([...a, ...b]).size;
    return { inter, jaccard: union ? inter / union : 0 };
  };
  for (const rv of reviews) {
    if (!rv.fix) continue;
    const words = significantWords(rv.fix);
    const g = groups.find((grp) => { const o = overlap(grp.seed, words); return o.inter >= 2 && o.jaccard >= 0.15; });
    if (g) { g.directors.push(rv.director); }
    else groups.push({ fix: rv.fix, seed: words, directors: [rv.director] });
  }
  return groups.sort((a, b) => b.directors.length - a.directors.length)
    .map(({ fix, directors }) => ({ fix, count: directors.length, directors }));
}

export function tallyScores(data) {
  const reviews = data.reviews ?? [];
  const unscored = (r) => r.score == null || Number.isNaN(Number(r.score));
  const invalid = reviews.filter(unscored).map((r) => r.director);
  const scored = reviews.filter((r) => !unscored(r));
  const scores = scored.map((r) => Number(r.score));
  const mean = scores.length ? Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)) : 0;
  const min = scores.length ? Math.min(...scores) : 0;
  const below7 = scored.filter((r) => Number(r.score) < 7).map((r) => ({ director: r.director, score: r.score, fix: r.fix }));
  const vetoes = reviews.filter((r) => r.veto).map((r) => ({ director: r.director, veto: r.veto }));
  const tests = {};
  const keys = ['concept', 'swap', 'category', ...(data.tests && 'scan' in data.tests ? ['scan'] : [])];
  for (const k of keys) tests[k] = { pass: /^pass/i.test(String(data.tests?.[k] ?? '')), text: data.tests?.[k] ?? 'missing' };
  const allPass = Object.values(tests).every((t) => t.pass);
  const ship = vetoes.length === 0 && min >= 7 && mean >= 8 && allPass && scores.length > 0;
  return { round: data.round ?? null, count: scores.length, invalid, mean, min, below7, vetoes, agreedFixes: groupFixes(reviews), tests, ship };
}

export function formatScores(r) {
  const out = [`round ${r.round ?? '?'}: ${r.count} reviews, mean ${r.mean.toFixed(2)}, min ${r.min}`];
  out.push(`below 7: ${r.below7.length ? r.below7.map((b) => `${b.director} (${b.score}) fix: ${b.fix}`).join(' | ') : 'none'}`);
  const vtxt = (v) => (v && typeof v === 'object') ? `${v.problem ?? ''}${v.fix ? ` (fix: ${v.fix})` : ''}` : String(v);
  out.push(`vetoes: ${r.vetoes.length ? r.vetoes.map((v) => `${v.director}: ${vtxt(v.veto)}`).join(' | ') : 'none'}`);
  if (r.invalid.length) out.push(`invalid (no score, excluded): ${r.invalid.join(', ')}`);
  out.push('agreed fixes:');
  for (const f of r.agreedFixes) out.push(`  ${f.count}x ${f.fix} [${f.directors.join(', ')}]`);
  for (const [k, t] of Object.entries(r.tests)) out.push(`test ${k}: ${t.pass ? 'pass' : 'FAIL'} (${t.text})`);
  out.push(`ship: ${r.ship}`);
  return out.join('\n');
}

// ---------- cli ----------
export function parseArgs(argv) {
  const out = { ballots: null, scores: null, shortlist: 3, bar: false, json: false, help: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const val = () => { const v = argv[++i]; if (v === undefined) throw new Error(`${a} needs a value`); return v; };
    if (a === '--ballots') out.ballots = val();
    else if (a === '--scores') out.scores = val();
    else if (a === '--shortlist') { out.shortlist = Number(val()); if (!Number.isInteger(out.shortlist) || out.shortlist < 1) throw new Error('--shortlist must be a positive integer'); }
    else if (a === '--bar') out.bar = true;
    else if (a === '--json') out.json = true;
    else if (a === '-h' || a === '--help') out.help = true;
    else throw new Error(`unknown argument: ${a}`);
  }
  if (!out.help && !!out.ballots === !!out.scores) throw new Error('give exactly one of --ballots or --scores');
  return out;
}

function readJson(p) {
  try { return JSON.parse(readFileSync(p, 'utf8')); } catch (e) { throw new Error(`cannot read ${p}: ${e.message}`); }
}

function main(argv) {
  let args;
  try {
    args = parseArgs(argv);
    if (args.help) { process.stdout.write(USAGE + '\n'); return; }
    if (args.ballots) {
      const pitchPath = join(dirname(args.ballots), 'pitches.json');
      const pitches = existsSync(pitchPath) ? readJson(pitchPath) : null;
      if (!pitches) process.stderr.write(`warning: ${pitchPath} not found, axes unknown\n`);
      const r = tallyBallots(readJson(args.ballots), pitches, args.shortlist);
      process.stdout.write((args.json ? JSON.stringify(r, null, 2) : formatBallots(r)) + '\n');
      return;
    }
    const r = tallyScores(readJson(args.scores));
    process.stdout.write((args.json ? JSON.stringify(r, null, 2) : formatScores(r)) + '\n');
    if (args.bar && !r.ship) process.exit(1);
  } catch (e) {
    process.stderr.write(`${e.message}\n${USAGE}\n`);
    process.exit(2);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main(process.argv.slice(2));
