# Evals for art-directed-site

16 prompts in `prompts.json`, 3 of them same-category pairs. Each prompt runs twice, with the skill and without. Outputs land in `evals/runs/<id>-with/` and `evals/runs/<id>-without/` (create them, keep them out of git). All paths below are relative to the skill root.

## Running one prompt WITH the skill

1. `mkdir -p evals/runs/e01-with && cd evals/runs/e01-with`
2. `claude`, then type the prompt from `prompts.json` as written. The skill triggers on site-building requests. If it does not, invoke it directly: `/art-directed-site <prompt>`.
3. Let it finish. The directory must contain `DESIGN.md`, `review/`, and a built `dist/`. If `dist/` is missing, run `npm run build` and note it.

## Running one prompt WITHOUT the skill

1. `mkdir -p evals/runs/e01-without && cd evals/runs/e01-without`
2. Disable the skill: `claude --disallowedTools Skill`, or rename the folder for the session (`mv ~/.claude/skills/art-directed-site ~/.claude/skills/_art-directed-site`, rename back afterwards).
3. State the prompt plainly: `build a website for <prompt>`. No mention of design, slop, or tokens.
4. Let it finish. If no static build exists, ask for one so `dist/index.html` exists, and note it. Same model and day for both arms.

## Measuring

Screenshots, both arms (390, 768, 1440, full page):

```
node scripts/screenshot.mjs evals/runs/e01-with/dist/index.html --out evals/runs/e01-with/shots
node scripts/screenshot.mjs evals/runs/e01-without/dist/index.html --out evals/runs/e01-without/shots
```

Slop lint, both arms (exit 0 clean, 1 any red or yellow over threshold). Add `--json` to keep the report:

```
node scripts/slop_lint.mjs evals/runs/e01-with --design evals/runs/e01-with/DESIGN.md
node scripts/slop_lint.mjs evals/runs/e01-without --site-type auto
```

Similarity, with arm only, pairs only (exit 0 `distinct`, 1 `too-similar`):

```
node scripts/similarity.mjs evals/runs/e01-with/DESIGN.md evals/runs/e02-with/DESIGN.md
node scripts/similarity.mjs evals/runs/e03-with/DESIGN.md evals/runs/e04-with/DESIGN.md
node scripts/similarity.mjs evals/runs/e05-with/DESIGN.md evals/runs/e06-with/DESIGN.md
```

The without arm has no DESIGN.md: judge its pairs by eye from the 1440 screenshots and write the verdict in notes. Optional on both arms: `node scripts/checks.mjs <dir>/dist/index.html --out <dir>/review`.

## Human tests

On the 1440 screenshot, both arms, before reading DESIGN.md:
- Blind concept test: a viewer who did not see the prompt states the site's idea in one sentence. Pass if it matches `## Concept` (with arm) or a plausible intent (without arm).
- Swap test: could this design ship for another business in the same category with only the copy changed? Pass means no.
- Category test: could this pass as a generic SaaS landing page with the words changed: hero, three blocks, logos, pricing, footer; if yes, fail.

## Comparison table

Copy to `evals/results-<date>.md`. Slop columns are `red/yellow` counts. Test columns are `P` or `F`.

| id | slop fails with | slop fails without | similarity (pairs) | blind concept test | swap test | category test | notes |
|---|---|---|---|---|---|---|---|
| e01 | | | pair-restaurant: | | | | |
| e02 | | | pair-restaurant: | | | | |
| e03 | | | pair-devtools: | | | | |
| e04 | | | pair-devtools: | | | | |
| e05 | | | pair-craft: | | | | |
| e06 | | | pair-craft: | | | | |
| e07 | | | n/a | | | | |
| e08 | | | n/a | | | | |
| e09 | | | n/a | | | | |
| e10 | | | n/a | | | | |
| e11 | | | n/a | | | | |
| e12 | | | n/a | | | | |
| e13 | | | n/a | | | | |
| e14 | | | n/a | | | | |
| e15 | | | n/a | | | | |
| e16 | | | n/a | | | | |

## What counts as a win

The with-skill run wins a prompt when all hold:

- 0 red slop fails; any yellow fail is waived in `## Slop waivers` with a reason.
- Swap test pass, category test pass, blind concept test pass.
- Pair member: `similarity.mjs` verdict `distinct` against its partner.
- `checks.mjs` exit 0, or every failure explained in `## Review log`.

The without-skill run is expected to fail several of these per prompt: 2 or more red slop hits, a swap test fail, a `too-similar` pair by eye. If the without arm passes everything on a prompt, that prompt is too easy; replace it.

Suite: count prompts where with wins and without does not. 13 of 16 passes. Below 10, read the failing DESIGN.md sections and strengthen the reference they came from.

## Panel eval

The panel is where sameness creeps in. Test it on one prompt (e14 has no obvious visual default):

1. Run e14 with the skill in full mode (`- Mode: full` in `## Site facts`). Keep `review/pitches.json`.
2. Run e14 again in a fresh directory in quick mode. Keep that `review/pitches.json` too.
3. Read the 10 full-mode pitches with `director` stripped. Group them by concept source (product, place, material, sound, user routine, movement, joke, constraint).
4. More than 3 pitches sharing one concept source means the director doctrines need strengthening: sharpen the Refuses and Pushes for lines in `references/directors/` for the directors that converged.
5. The 3 shortlisted pitches from `tally.mjs --ballots` must differ on at least 4 of 6 axes (tally may relax to 3 or 2 and says so); if not, the shortlist rule in `panel-protocol.md` is not being applied.
6. Quick mode picks one random director. Its concept should be recognisably that director's, not a generic middle.

Record: pitch count, distinct concept sources, largest cluster, shortlist axis differences, quick-mode director id and doctrine match.

## Fixture smoke test

`fixtures/slop-sample` is a page built to trip the red rules (with a DESIGN.md carrying waivers); `fixtures/clean-sample` should pass; `fixtures/checks-sample` exercises `checks.mjs`. Run before any eval session:

```
node scripts/slop_lint.mjs evals/fixtures/slop-sample --design evals/fixtures/slop-sample/DESIGN.md; echo "exit $?"   # expect 1
node scripts/slop_lint.mjs evals/fixtures/clean-sample; echo "exit $?"                                                 # expect 0
node scripts/screenshot.mjs evals/fixtures/clean-sample/index.html --out /tmp/shots-smoke                               # browser launches
```

If slop-sample exits 0 or clean-sample exits 1, fix the linter or rules before trusting any table row.
