# Review rubric
Stage: 8 Reviewer. Read for: the gate order, the three blind tests with the exact prompt for a fresh reviewer, the 1 to 10 scoring anchors, the visual slop checklist by rule id, the revision rule and the final summary template.

### Review gates
- What: seven gates in fixed order. A later gate does not run until the earlier one passes. Scripts first, humans second, numbers last.
- Fits when: every build, both modes. Quick mode runs every gate with the same 4 directors that pitched (03, 09, 10 plus the rolled one); the ship bar is unchanged.
- In code: reports land in `<project>/review/` (the same set panel-protocol.md §Files the chair owns lists): `roll.json`, `pitches.json`, `ballots.json`, `shots/round<n>-<w>.png`, `scores-round<n>.json`, plus `lint.json`, `checks.json` and `summary.md`.
- On screenshot: gates 3 to 5 look only at `shots/`. No reviewer opens the code.
- Fails when: a gate is skipped "because it passed last round", or the panel sees the concept text before scoring.

Order of gates:

1. `scripts/slop_lint.mjs <src> --design DESIGN.md --json > review/lint.json` must exit 0. Any red hit, any yellow over threshold, any `invalid-waiver`: fix or waive (waivable rules only), rerun. Nothing else starts until this is 0.
2. `scripts/checks.mjs <url> --out review` must exit 0; `--out review` writes `review/checks.json` itself (`--json` only prints the same object to stdout, do not redirect it into the file a second time). Axe serious or critical, any contrast failure, any html-validate error, any broken internal link, Lighthouse perf or a11y below 90 when `--lighthouse` is passed: fix, rerun.
3. `scripts/screenshot.mjs <url> --out review/shots --widths 390,768,1440 --name round<n>` full page. Exit 3 means the page did not load; that is a build failure, not a review finding.
4. Panel review per panel-protocol.md (§review): fresh subagents, one director doctrine each, screenshots only. They receive no concept text, no DESIGN.md, no code. Each returns one entry for `review/scores-round<n>.json`. The contrarian critic (10-contrarian-critic) additionally runs the three blind tests and fills `tests`.
5. `scripts/tally.mjs --scores review/scores-round<n>.json --bar`. Prints mean, min, below-7 list, vetoes, `agreedFixes` most-named first, `ship: true|false`. Exit 1 means the bar is not met: no veto, every score ≥ 7, mean ≥ 8, all three tests pass.
6. Up to 3 revision rounds. Each round: apply agreed fixes, return to gate 1. After round 3 the build ships or stops as it is; the summary says which.
7. Final summary (template below) with the real numbers from the last round, every unresolved objection, every placeholder, every waiver, and the similarity verdict if a sibling DESIGN.md exists.

### Blind tests
- What: three yes/no tests on screenshots alone. Run by the contrarian critic inside the panel; also usable standalone by any fresh reviewer, human or subagent, when no panel is available.
- Fits when: every round. Tests are cheap and catch the failure the scores miss: a well-made generic page.
- In code: `tests` object in `scores-round<n>.json`: `concept: "pass|fail: <stated idea>"`, `swap: "pass|fail"`, `category: "pass|fail"`.
- On screenshot: the reviewer has the 1440 and 390 shots and nothing else.
- Fails when: the reviewer has seen the concept statement, the brief or the repo. The test is void and must be rerun with a fresh reviewer.

Concept test: state the idea of the site in one line from the screenshots alone. If no line can be stated, or the line is a mood ("warm bakery site"), fail. Pass requires a noun that is a thing, not a feeling.
Swap test: imagine a direct competitor's logo and copy dropped onto this layout, nothing else changed. If it would fit without looking wrong, fail.
Scan test: could this page be mistaken for a scanned document, a spreadsheet or a 1990s brochure page? If yes, fail. A contemporary site carries imagery, a scene or display-scale type in the first viewport and one moment that moves real objects.
Category test: could this pass as a generic SaaS landing page with the words changed: hero, three blocks, logos, pricing, footer; if yes, fail.

Prompt to hand a blind reviewer, verbatim. Attach only the screenshots:

```
You are reviewing a website from screenshots only. You have not seen its brief, concept, code or name, and you must not guess at them from outside knowledge.

Attached: full-page screenshots at 390px, 768px and 1440px.

Answer three questions, each in one or two lines:

1. CONCEPT: In one sentence, what is the idea behind this design? Name the object, material or printed thing it is built on. If you cannot name one, write "none".
2. SWAP: If a competitor in the same trade put their logo and text on this exact layout and palette, would it look wrong? Answer "would fit" or "would look wrong", then one reason.
3. CATEGORY: Could this pass as a generic SaaS landing page with the words changed: hero, three blocks, logos, pricing, footer? Answer "yes" or "no", then one reason.

Then score 1 to 10 on: hierarchy, focal point, spacing rhythm, type contrast, colour discipline, craft. One number each, one sentence total.

Finish with the single change that would most improve the page.
```

Scoring the answers: CONCEPT pass if a concrete noun is named and it matches `## Concept` in substance (the reviewer need not use the same word). SWAP pass on "would look wrong". CATEGORY pass on "no".

### Scoring dimensions
- What: six dimensions, 1 to 10 each, one per director entry. Anchors at 3, 6 and 9 so two directors mean the same thing by a 7.
- Fits when: every panel round and every standalone review.
- In code: `score` in `scores-round<n>.json` is the director's overall number; the six dimension scores go in `reason` as `h7 f8 s6 t8 c9 k7` followed by the sentence.
- On screenshot: each dimension is judged at 1440 first, then checked at 390 for collapse.
- Fails when: a 10 is given. Nothing is a 10. A director who scores 10 is asked to rescore with the anchor for 9 in front of them.

Hierarchy
- 3: everything the same weight; the eye has no first stop; the primary action is one of several equal buttons.
- 6: a clear first and second read; the third level muddles; the primary action is findable but not dominant.
- 9: first, second, third read are unambiguous at a glance; the primary action is the largest interactive thing above the fold at every width.

Focal point
- 3: no single point; or the focal point is decoration (a blob, a gradient) not content.
- 6: one focal point exists but competes with a secondary element of similar size or saturation.
- 9: one point, it is content (the signature element, the key image, the headline), and everything else is built to lead to it.

Spacing rhythm
- 3: arbitrary gaps; sections of unrelated heights; padding differs between equivalent elements.
- 6: a scale is visible but broken in two or three places; vertical rhythm drifts after the fold.
- 9: every gap is a step on one scale; related things are closer than unrelated things everywhere; rhythm holds at 390.

Type contrast
- 3: one size and weight throughout, or six faces; headings differ from body by colour alone.
- 6: a scale and a pairing exist; one step is too close to its neighbour; measure runs past 80ch somewhere.
- 9: display and body are clearly two voices with a reason; size steps are legible as steps; measure 45 to 75ch; tabular figures where numbers align.

Colour discipline
- 3: more than three hues doing decorative work; gradients; accent used on non-interactive things.
- 6: a palette exists; accent leaks onto one or two things that are not actions; ground is a default (cream, pure white) without a waiver.
- 9: every hue has one job; the accent appears only on the primary action and its states; the ground is a chosen value traceable to the concept.

Craft
- 3: misaligned edges; orphaned words in headings; images stretched; text over images unreadable; horizontal scroll at 390.
- 6: aligned and legible; small faults (a widow, an inconsistent icon stroke, a radius that differs on one element).
- 9: nothing to fix on inspection at 1440 or 390; optical alignment, not just numeric; the signature element looks hand-made and finished.

### Visual slop checklist
- What: what to look for in a screenshot, per rule group, mapped to the slop-rules.yaml ids. The lint caught the code pattern; this catches the same thing when it was built another way.
- Fits when: gate 4, every director, before scoring. Any red id seen on a screenshot is a veto regardless of lint.
- In code: a sighting is written in `fix` as `<rule-id>: <where>`. Red sightings set `veto`.
- On screenshot: see lists below.
- Fails when: a reviewer marks a sighting as "minor". Red is red.

color-surface
- hero-glow, radial-orbs: blurred colour shapes behind or beside the headline.
- harsh-gradients, rainbow: violet to cyan, gradient text, full-spectrum anything.
- purple-black: violet accent on near-black ground.
- liquid-glass: translucent panels over flat colour (waivable only with a concept reason).
- cream, pure-white: default off-white or undecided white ground with no waiver.
- drop-shadows, soft-radius: shadows on static sections, one big radius on everything.
- dot-grid: graph-paper dots or grid lines as texture.
- neon, pastel: max-saturation hues, glowing text, one -100 tint of every hue.

layout
- pill-above-headline: rounded badge over the h1.
- bento-grid: mismatched tiles each holding an icon and four words.
- card-everything, three-cards: every block a bordered rounded card; exactly three in a row.
- numbered-sections: 01 02 03 on sections that are not a sequence.
- left-border: coloured left rule on every emphasised block.

type
- italic-word: one slanted word in the headline.
- instrument-serif: the face itself, recognisable by its narrow high-contrast italics.
- inter-font: Inter alone as the whole system (waivable).
- eyebrow: uppercase letterspaced label above every heading.

motion stills (judge from two screenshots or from a load recording when the panel has one)
- pulsing-dot: a green dot labelled live with no state behind it.
- scroll-fade: sections absent from a full-page screenshot because they had not faded in yet (waivable).
- animated-arrows, hover-animations: arrows mid-nudge, cards mid-lift in a capture.

graphics
- sparkle, emoji: sparkle glyphs or emoji used as icons.
- terminal-window: traffic-light dots over a fake install.
- dither: noise or halftone texture with no print, hardware or retro reason (waivable).
- lucide-default: the stock 24px stroke-2 icon set, untouched.
- checkmark-bullets: walls of ticks.

copy (read from the screenshots)
- fake-stats: 99.9%, 10x, 2.3M users.
- fake-testimonials: Jane Doe, stock portraits, Lorem ipsum.
- not-x-its-y, two-word-sentences, word-quiet, word-real, em-dash, dots, arrows: read the hero and the first section aloud.
- three-tiers: Free / Pro / Enterprise with "Most popular".

structure and absence (from checks and lint output, not screenshots)
- no-tos, no-privacy, no-demo, no-skeleton: conditional on `## Site facts`. The reviewer confirms the lint ran with `--design DESIGN.md` so the conditions were evaluated.

### Revision rule
- What: fixes are applied by agreement count, one round at a time, then the whole gate sequence runs again.
- Fits when: `tally.mjs --scores --bar` exits 1 and the round count is below 3.
- In code: `agreedFixes` from tally.mjs output, most-named first. Apply every veto fix and every fix named by two or more directors; a fix named by one director is applied if cheap and consistent with the concept, otherwise it is recorded as an unresolved objection with the reason (panel-protocol.md §Review). Log each applied fix in `## Review log` row notes.
- On screenshot: the next round's shots differ from the previous round's only where a fix was applied.
- Fails when: fixes from one director are applied because they were loudest; several rounds are collapsed into one; the reviewer rescores from memory instead of fresh screenshots.

Procedure per round:
1. Read `agreedFixes`. Apply in order. Do not add fixes nobody asked for.
2. Re-run gate 1 (lint) and gate 2 (checks). Fixes introduce slop too.
3. Re-screenshot at 390, 768, 1440 with `--name round<n+1>`.
4. Re-review with fresh subagents. Not the same instances. They have not seen round n.
5. Re-tally. Append a row to `## Review log`.
6. Stop at ship, or after round 3. Never claim the result is perfect. Deliver with the real numbers either way.

### Final summary
- What: the last thing written. Real numbers from the last tally, every open item, nothing softened.
- Fits when: after ship, or after round 3 without ship.
- In code: `review/summary.md`, and the last row of DESIGN.md `## Review log`.
- On screenshot: not applicable.
- Fails when: a number is rounded up, an objection is dropped because it was "addressed in spirit", or placeholders are omitted because they are the client's job.

Template:

```markdown
# Review summary: <site name>

Rounds run: <n> of 3. Ship: <yes|no>. Lint: <red>/<yellow>/<waived>. Checks: axe <n>, contrast <n>, html <n>, links <n>, lighthouse perf <n> a11y <n>.

## Scores (round <n>)
| director | score | hierarchy | focal | spacing | type | colour | craft | veto |
|---|---|---|---|---|---|---|---|---|
| 01-swiss-modernist | 8 | 8 | 8 | 9 | 8 | 8 | 7 | none |
| … | | | | | | | | |
Mean <x.x>, min <n>, below 7: <list or none>.
Blind tests: concept <pass|fail: stated idea>, swap <pass|fail>, category <pass|fail>.

## Vetoes
- <director>: <problem>. Fix proposed: <fix>. Status: <resolved round n | unresolved>.
(or: none)

## Unresolved objections
- <director>: <objection, verbatim>. Not applied because: <reason>.
(or: none)

## Placeholders
- [PLACEHOLDER: <what>] at <location>
(copied from DESIGN.md ## Placeholders; or: none)

## Waivers
- <rule-id>: <reason>
(copied from DESIGN.md ## Slop waivers; or: none)

## Similarity
<distinct|too-similar> against <sibling DESIGN.md>: max ΔE <x>, shared families <list|none>, layout fields equal <n>/5.
(or: no sibling build)
```
