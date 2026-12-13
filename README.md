# art-directed-site

A Claude Code skill that builds websites which look designed with intent and cannot be mistaken for a generic AI-generated page.

Give it an industry plus one line. A panel of ten creative-director archetypes pitches concepts sourced from the subject's own world, critiques each other blind, votes by instant runoff, and the winner is written into a `DESIGN.md` before a line of code exists. The build is then gated by a 48-rule slop linter, axe and contrast checks, and a blind screenshot review by the same panel. Real scores are reported, never rounded up.

<p align="center">
  <img src="docs/images/tech-1440.png" alt="Vellum One: a dark product page, a 3D render of over-ear headphones lit like a studio shot, the name set at display scale" width="100%">
</p>
<p align="center"><sub>"consumer hardware: wireless over-ear headphones, one product, pre-orders not open". Concept: the object, taken apart in your hands. A Three.js scene scrubbed by GSAP ScrollTrigger: the headphones turn, come apart into labelled parts, change colourway and reassemble as you scroll. Single HTML file, lint clean, checks pass. Example product, specifications illustrative.</sub></p>
<p align="center">
  <img src="docs/images/tech-scene-50.png" alt="Mid-scroll: the headphones exploded into ear cup, cushion, driver and headband with hairline labels" width="49%">
  <img src="docs/images/tech-scene-75.png" alt="Later scroll: the second colourway tweened onto the materials" width="49%">
</p>

<p align="center">
  <img src="docs/images/e01-1440.png" alt="Bologna trattoria site at 1440px: OGGI set in a didone, a live clock sentence, a 24-hour kitchen day row" width="49%">
  <img src="docs/images/e02-1440.png" alt="Berlin izakaya site at 1440px: a navy sidebar and a twelve-line reservation ledger in two riso inks" width="49%">
</p>
<p align="center"><sub>The first two runs, same category, unattended, no assets: a kitchen clock and a reservation ledger. Honest and distinct (<code>similarity.mjs</code>: distinct) but they read as documents. That run is why the skill now has a contemporary register rule, a scan test and an <code>--austere</code> flag for the constraints that produced them.</sub></p>

## Why

Models pick the most probable design at every step, so every generated page converges on the same hero glow, three cards, Inter, cream ground and em dashes. Banning the patterns is not enough. This skill changes where the design comes from (a concept lifted from the subject's objects, printed matter, tools and rituals, chosen by a panel that argues) and then filters the result (a linter with severities and thresholds, a blind review with a concept test, a swap test and a category test).

## Install

```bash
git clone https://github.com/shubhravrat/art-directed-site.git ~/.claude/skills/art-directed-site
cd ~/.claude/skills/art-directed-site && npm install
```

Node 20 or newer. Playwright's Chromium is installed on first use (`npx playwright install chromium`) if it is not already cached.

## Use

In Claude Code, in an empty project folder:

```
build a site for a family bakery in Essen, open since 1962
```

The skill triggers on requests to build, design or redesign a website, landing page or site for a business. It asks five skippable questions, runs the panel, shows you three concepts, builds, lints, reviews and reports. Say "quick" for a four-director panel.

## What you get

```
your-project/
  DESIGN.md          concept, tokens (OKLCH), type, layout, signature element, tools, waivers, placeholders, panel record, review log
  index.html | src/  the site (one self-contained file, or an Astro project from assets/starter-astro)
  review/            roll.json, pitches.json, ballots.json, shots/*.png, scores-round<n>.json, lint and check reports
```

And a final summary with the real numbers. This is the actual one from the Bologna example:

```
L'orologio della cucina: the kitchen clock  (lead: 08-creative-technologist, P10, instant-runoff round 7)
Built: one self-contained HTML file, Bodoni Moda + Source Sans 3, enamel grey-white ground, one red
Panel review round 3 of 3: mean 7.2, min 5 (05-expressive-maximalist), vetoes none
Tests: concept pass, swap pass, category pass. Ship bar: not met (mean under 8, one score under 7)
Slop lint: 0 fails; waivers: none
Checks: axe 0, contrast 0, html 0, links 0
Placeholders: family name, phone, address, prices, kitchen hours (assumed, marked on the page)
Unresolved objections: 01 wants one type family; 05 wants colour-blocked sections (breaks the two-colour rule);
  10 and 07 want the red "adesso" tag off the dish rows
```

## With and without

Same brief, same day. Left: the skill (Claude Fable 5.1 as chair and directors). Right: a plain "build a website for this brief" with no skill (Claude Sonnet 5, one shot). Different models, so read it as a shape comparison, not a benchmark.

<p align="center">
  <img src="docs/images/e02-1440.png" alt="With the skill: the reservation ledger" width="49%">
  <img src="docs/images/baseline-1440.png" alt="Without the skill: a generic restaurant landing page with a hero, feature blocks and a reservation form" width="49%">
</p>

| | with the skill | without |
|---|---|---|
| slop lint | 0 red, 0 yellow over threshold | 2 red (liquid-glass, 13 em dashes), 3 yellow over threshold (eyebrows, cream, "real") |
| blind swap test | pass: a different counter breaks the twelve-line book | not run (the page is the category template) |
| concept a stranger can name from screenshots | the reservation ledger | none |
| invented facts | none (every missing fact is a visible placeholder) | a name (Kuro), prices in euros, opening hours, a signup form |

## How it works

| Stage | Role | Loads |
|---|---|---|
| 0 | Intake | `roll_axes.mjs` rolls starting axes and 1 to 2 creative constraints before the category is read |
| 1 | Strategist | brief, primary action, category conventions to break |
| 2 | Panel | ten doctrines, independent pitches, blind cross-critique, instant-runoff vote, one lead concept |
| 3 | Art director | type, colour, layout, surface, graphics derived from the concept noun |
| 4 | Design-systems architect | `DESIGN.md` from `palette.mjs` and `type_scale.mjs` output |
| 5 to 7 | Copywriter, motion designer, front-end engineer | real claims only, one choreographed moment, build from DESIGN.md |
| 8 | Reviewer | `slop_lint.mjs`, `checks.mjs`, `screenshot.mjs`, blind panel review, `tally.mjs --bar`, up to 3 rounds |

Read more: [How it works](docs/how-it-works.md) · [The panel](docs/panel.md) · [Slop rules](docs/slop-rules.md) · [Scripts](docs/scripts.md) · [DESIGN.md anatomy](docs/design-md.md) · [Contracts](CONTRACTS.md)

## The panel

Swiss modernist, editorial art director, brand strategist, luxury minimalist, expressive maximalist, typographer, motion director, creative technologist, experience director (holds a veto for usability and accessibility), contrarian critic (holds a veto for cliche and runs the three blind tests). Archetypes with written doctrines, no real people.

On the first live run 7 of 10 pitches converged on the same signature element because every director got the same random axes. The protocol now rolls axes per director and forbids the signature from being the literal illustration of a rolled axis or of the brief's headline fact. The rerun produced ten distinct sources: a reservation ledger, a rail of order slips, a bill on a paper tablecloth, the sfoglia sheet, a knife-scored board, a typed daily menu, a carbon-copy order pad, the kitchen clock, the booking book, a tide table.

## The slop linter

48 rules converted from a hand-written tell list into `references/slop-rules.yaml`, plus 3 visual report-only checks. Red fails on one instance (hero glow, Instrument Serif, fake stats, em dashes, purple on black, bento, glass, fake testimonials). Yellow fails above a density threshold (cards everywhere, three icon cards, eyebrows, hover lifts, soft radius) and can be waived in DESIGN.md only when the rule is marked waivable and the concept has a reason. White reports. Absence checks (terms, privacy, demo) run only for sites that take signups or payment.

```
node scripts/slop_lint.mjs ./site --design ./site/DESIGN.md
```

## Scripts

`roll_axes` · `palette` (OKLCH scales, WCAG and APCA) · `type_scale` (fluid clamp) · `slop_lint` · `screenshot` (390, 768, 1440) · `checks` (axe, contrast, html-validate, links, Lighthouse) · `similarity` (two DESIGN.md files) · `tally` (instant runoff, ship bar). Seventeen unit tests: `npm test`.

## Evaluate it

`evals/prompts.json` holds 16 prompts across industries including three same-category pairs. `evals/README.md` explains running each with and without the skill and comparing screenshots, lint results and similarity verdicts.

## Honesty rules

No invented statistics, testimonials, people, logos, awards or prices. Missing material becomes a visible `[PLACEHOLDER: …]` listed in DESIGN.md and in the final summary. "Met the ship bar" is the strongest claim the skill is allowed to make.

## Licence

MIT
