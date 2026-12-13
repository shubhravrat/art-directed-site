---
name: art-directed-site
description: Build or redesign a website, landing page, marketing site, or single-page site for a business, product, person or project so it looks designed with intent and cannot be mistaken for a generic AI-generated page. Use whenever the user asks to build, design, redesign, restyle or "make a site/landing page/homepage for <business or category>", gives an industry plus one line ("family bakery in Essen, open since 1962"), or asks for a site that does not look like AI slop. Runs a panel of ten creative-director archetypes who pitch, vote and blind-review; writes DESIGN.md before code; enforces a slop linter and a blind screenshot review as final gates. Not for app UI inside an existing product, dashboards, or component libraries.
---

# art-directed-site

A designer's brain for websites. Given a short request (industry plus one line) it produces a site whose idea comes from the subject's own world, is written down before any code, and is checked by a slop linter and a blind panel.

## Governing rule

The skill knows everything in `references/` and uses very little of it on any one site. Every technique, style, tool or effect on the page must be justified by the concept and recorded in `DESIGN.md`. Breadth exists for range across sites, never for piling effects onto one page. Reference knowledge (colour baselines, movements, surface styles) is a starting point to depart from, never a menu. Where a reference conflicts with a slop rule, the slop rule wins unless `DESIGN.md` records a one-line waiver for a waivable rule.

Contemporary register: the concept comes from the subject's world, the execution is a 2026 website. First viewport carries imagery, a 3D or generative scene, or display-scale kinetic type; one choreographed moment moves real objects; depth comes from imagery and lighting, never glass or glow. A page that reads as a scanned document, a form or a brochure fails the scan test (`concept-method.md` §Contemporary register). Austerity constraints (type-only hero, no photography, hand-drawn only) are rolled only with `--austere`.

Never invent facts: no statistics, testimonials, people, client logos, awards or prices. Omit the section or insert `[PLACEHOLDER: what is needed]` with class `placeholder`, and list every placeholder in `## Placeholders` and in the final summary.

## Setup (once per machine)

```
cd ~/.claude/skills/art-directed-site && npm install
```
Scripts need Node 20+. Playwright uses the Chromium already in `~/Library/Caches/ms-playwright`; run `npx playwright install chromium` only if `screenshot.mjs` reports a missing browser. Contracts for every file, script and format live in `CONTRACTS.md`; read it when anything below is unclear.

Paths: `S=~/.claude/skills/art-directed-site`. Site work happens in the user's project directory (`P`), with `P/DESIGN.md` and `P/review/`. Start a new Astro project from `S/assets/starter-astro` unless the user asks for a single self-contained HTML file or names another stack.

## Workflow by role

Load only the row of the stage table for the current stage. Nothing loads every reference at once.

### Stage 0: Intake (chair)
1. Run `node $S/scripts/roll_axes.mjs --constraints 2 --seed <base> --json > P/review/roll.json` before reading anything about the category, so the roll is not biased toward the default. Add `--mode quick` if the user asked for speed. Then one axis roll per director: `--seed <base+n> --json > P/review/roll-<id>.json`. Constraints are shared, axes are per director.
2. Ask the five intake questions in one batch, all skippable (AskUserQuestion when available). Verbatim:
   - What should a visitor do on this site (book, buy, call, read)?
   - Who is it for?
   - What real material do you have (logo, photos, prices, names, reviews)?
   - What should people feel or remember?
   - Anything you dislike or must avoid?
3. Skipped question or unattended run: write `- Assumed: <question>: <assumption> (<reason>)` lines and continue. Never stall on intake.
4. Decide `Site facts`: signup or payment yes/no, async data yes/no, product with UI yes/no, mode full/quick, attended yes/no.

### Stage 1: Strategist
Write the brief per `concept-method.md` §Brief: purpose and one primary action, audience, assets and facts, feeling, things to avoid, category conventions observed, 2 to 3 competitor observations only if researched (`screenshot.mjs` works on competitor URLs). Note the category baseline from `color.md` §baselines as the thing to depart from. Apply `ux-laws.md` to decide the primary action's placement.

### Stage 2: Creative director (panel)
Follow `panel-protocol.md` exactly. Summary:
- Round 1: launch all directors as parallel fresh subagents. Each gets only the brief, intake and assumptions, `concept-method.md`, its own doctrine from `references/directors/`, the shared constraints from `roll.json` and its own axes from `roll-<id>.json`, plus the signature rule (no literal illustration of a rolled axis or of the brief's headline fact). 120-word pitch plus six axis values, returned as JSON. Shuffle, assign P ids, write `review/pitches.json`.
- Divergence check: more than 3 pitches sharing a source, a signature element type, or 4+ identical axes means re-roll axes for those directors and rerun only them, once.
- Round 2: each director (fresh) sees all pitches with authors hidden and returns a ranking of 3 (own pitch excluded), fatal flaws in 2, one element to steal. Directors 09 and 10 may veto with problem plus fix. Write `review/ballots.json`.
- Round 3: `node $S/scripts/tally.mjs --ballots P/review/ballots.json --shortlist 3`. One lead concept wins whole, at most 2 grafted elements from `steal` fields, never a merge. A veto revises the lead, replaces it only if the fix is impossible.
- User pick: show the 3 shortlisted concepts, two lines each, with the panel's ranking. Attended: ask. Unattended: auto-pick rank 1 and state the reason.
- Record vote, dissent, vetoes and reasons in `DESIGN.md` `## Panel record`.

Full panel is 10 directors. Quick mode is 4: 03 brand strategist, 09 experience director, 10 contrarian critic, plus the one `roll.json` names. If the Agent tool is unavailable, use `concept-method.md` §Solo divergence: write 5 concepts, discard the first 2, force the remaining 3 apart on every axis, show 3, pick.

### Stage 3: Art director
The winning director's doctrine is loaded with this stage's references. Derive the visual language from the concept noun: type personality and pairing (`typography.md`), palette derived from the source object and checked with `palette.mjs` (`color.md`), composition and hero/nav/features/footer types from the alternatives library (`layout.md`), one surface style applied to few elements (`surface-styles.md`), one graphics language (`graphics.md`). Change any baseline you start from and keep a note of each change for `## Baseline departures`. Name the one signature element that will be hand-built.

### Stage 4: Design-systems architect
Write `P/DESIGN.md` from `design-md-template.md` with every heading in CONTRACTS §3 order, before any code. Tokens come from scripts, pasted:
```
node $S/scripts/palette.mjs --roles surface=<hex>,text=<hex>,primary=<hex>,accent=<hex> --format md
node $S/scripts/palette.mjs --roles ... --format css   > P/src/styles/tokens.css   (or the single file's :root)
node $S/scripts/type_scale.mjs --ratio <n> --format css >> P/src/styles/tokens.css
```
Fill: type, colour table (OKLCH plus hex), spacing and radius scale, shadow policy, motion timing and easing, graphics language, surface style, layout structure lines, signature element, tools chosen with reasons and tools rejected, baseline departures, copy voice, placeholders, slop waivers (one line each, waivable rules only), review log. Pick tools from `toolbox.md`: default is Astro plus plain CSS custom properties (or Tailwind configured only from tokens), hand-written SVG, CSS motion first. Anything else is added only when the signature element cannot be built without it.

### Stage 5: Copywriter
`copy-rules.md`. Voice derived from the concept noun. Specific claims, sourced numbers or none, headline rules (one idea, subject verb object, no italic word, no pill, no eyebrow, no "it's not X it's Y", no staccato fragments, no em dashes, no "quiet", no "real"). Buttons are verb plus object. Placeholders where material is missing.

### Stage 6: Motion designer
`motion-interaction.md`. One choreographed moment per page (a load sequence or one scroll narrative), micro-interactions on press and focus, stillness everywhere else. 150 to 400 ms, transform and opacity only, `prefers-reduced-motion` as the opt-in gate. Scroll fades and hover lifts on non-interactive elements are slop rules; a scroll narrative needs a `scroll-fade` waiver and must be the one moment.

### Stage 7: Front-end engineer
Build from `DESIGN.md` only. `toolbox.md` for the stack, `quality.md` for WCAG 2.2 AA, Core Web Vitals, meta and Open Graph, favicon set, 404, structured data; `layout.md` §Responsive to recompose rather than stack at 390 and 768. Hand-build the signature element. Legal pages (terms, privacy, Impressum for German sites) only when the site takes signups or payment. Build to static output and serve it (`npm run build && npm run preview`, or open the single HTML file).

### Stage 8: Reviewer
Gates in order, per `review-rubric.md`:
1. `node $S/scripts/slop_lint.mjs P --design P/DESIGN.md` must exit 0. Red: any instance fails. Yellow: fails above its threshold, waivable in `DESIGN.md`. White and visual rules: report only. Absence checks run only when `Site facts` says signup or payment yes.
2. `node $S/scripts/checks.mjs <url> --out P/review` must exit 0 (axe, contrast and APCA, html-validate, internal links; add `--lighthouse` on http URLs when time allows).
3. `node $S/scripts/screenshot.mjs <url> --out P/review/shots --name round<n>` at 390, 768, 1440.
4. Panel review per `panel-protocol.md` §Review: the same directors as fresh subagents, each seeing only the three screenshots and its own blind review prompt. Scores 1 to 10, one sentence, one fix. Director 10 runs the concept, swap and category tests.
5. `node $S/scripts/tally.mjs --scores P/review/scores-round<n>.json --bar`. Ship bar: no veto, no score below 7, mean 8 or higher, three tests pass.
6. Below the bar: apply veto fixes and fixes named by 2 or more directors, DESIGN.md first, then code; re-lint, re-check, re-shoot, re-review. Maximum 3 rounds.
7. If a sibling build in the same category exists: `node $S/scripts/similarity.mjs A/DESIGN.md B/DESIGN.md` must say `distinct`.

## Stage to reference table

| Stage | Role | Loads | Scripts |
|---|---|---|---|
| 0 | Intake | none | `roll_axes.mjs` |
| 1 | Strategist | concept-method.md (§Brief), ux-laws.md, color.md (§baselines only) | |
| 2 | Creative director (panel) | panel-protocol.md, concept-method.md, directors/* (one per subagent), movements.md | `tally.mjs --ballots` |
| 3 | Art director | winning doctrine, design-principles.md, typography.md, color.md, layout.md, surface-styles.md, graphics.md | `palette.mjs` |
| 4 | Design-systems architect | design-md-template.md, toolbox.md, typography.md (§scales), color.md (§tokens) | `palette.mjs`, `type_scale.mjs` |
| 5 | Copywriter | copy-rules.md | |
| 6 | Motion designer | motion-interaction.md | |
| 7 | Front-end engineer | toolbox.md, quality.md, layout.md (§Responsive) | |
| 8 | Reviewer | slop-rules.yaml, review-rubric.md, quality.md, panel-protocol.md (§Review) | `slop_lint.mjs`, `checks.mjs`, `screenshot.mjs`, `tally.mjs --scores`, `similarity.mjs` |

## Divergence

Six axes, vocabularies in CONTRACTS §3: type personality, layout structure, colour logic, graphics approach, surface style, motion character. `roll_axes.mjs` supplies a random starting value per axis and 1 or 2 creative constraints (two colours only, one typeface, no photography, visible grid, type-only hero, no cards, and others). A roll is a push, not an order; overruling it needs a stated reason next to the chosen value. Two sites in the same category must not share a palette, a type pairing or a layout.

## Final summary (always, in this shape)

```
<Site name>: <concept in one line>  (lead: <director id>, <P id>, instant-runoff round <k>)
Built: <stack>, <n> pages, output at <path>, served at <url>
Panel review round <n> of 3: mean <x.x>, min <m> (<director>), vetoes <none | …>
Tests: concept <pass|fail>, swap <pass|fail>, category <pass|fail>. Ship bar: <met | not met>
Slop lint: <0 fails | …>; waivers: <rule: reason, …>
Checks: axe <n>, contrast <n>, html <n>, links <n>[, lighthouse perf/a11y]
Placeholders: <list, or none>
Unresolved objections: <director: reason (proposed fix), or none>
Tools used and why: <one line>
```
State the real numbers. "Met the ship bar" is the strongest claim allowed. Never call the result perfect.

## Hard rules

- Concept before layout; `DESIGN.md` before code; tokens from scripts, not typed from memory.
- One lead concept, at most 2 grafts, no merges. One surface style. One signature element. One choreographed moment.
- Slop linter and blind panel are the final gates; a page that fails lint is not reviewed.
- Directors never see each other's pitches in round 1, never see the concept in review.
- Every effect on the page has a line in `## Tools` or `## Signature element`; every departure from a baseline has a line in `## Baseline departures`.
- No real designers, studios or brands as references in pitches or copy.
