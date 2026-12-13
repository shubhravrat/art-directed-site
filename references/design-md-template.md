# DESIGN.md template
Stage: 4 Design-systems architect. Read for: the exact DESIGN.md skeleton (headings in CONTRACTS.md §3 order, machine-read line formats) pre-filled with the bakery "paper bag" example, and the rules for filling it.

### DESIGN.md
- What: the single source of truth for one site. Every token, tool, waiver and panel decision lives here. Scripts parse the sections marked machine-read.
- Fits when: every build. Written at stage 4 from the chosen concept, then appended by stages 5 to 8.
- In code: `<project>/DESIGN.md`. Headings exactly as below, same order, none skipped. An empty section keeps its heading and says `none`.
- On screenshot: every visible choice on the page can be pointed back to a line in this file.
- Fails when: a heading is renamed or reordered (scripts stop parsing), a token appears in CSS that is not here, or a section is filled with intent instead of values.

Copy the block below, replace the example values, keep every heading.

```markdown
# DESIGN.md: Brotzeit Bäckerei

## Brief
Purpose and primary action: call the shop to pre-order bread for Saturday. Secondary: find opening hours and the address.
Audience: neighbours within 2 km, arriving from Google Maps on a phone, mostly before 9:00.
Assets: shopfront photo (green awning), 1 oven photo, logo as rubber stamp scan, price list (14 items), opening hours, phone, address. No reviews supplied.
Feeling to leave: "They start at four in the morning and you can taste it."
Avoid: stock photography of bread, cursive "artisan" type, anything that looks like a chain.
Category conventions observed: full-bleed bread hero, menu as PDF, Instagram embed, cream ground.
Competitors: baeckerei-kuhn.de: hero slider, 4 fonts. brotwerk-essen.de: cream ground, tomato buttons, menu PDF.
- Assumed: online ordering: none (not mentioned, phone number on shopfront)
- Assumed: languages: German only (neighbourhood shop)

## Site facts
- Signup or payment: no
- Async data: no
- Product with UI: no
- Mode: full
- Attended: yes

## Panel record
round 1: P03=4 P07=3 P01=2  eliminated P01
round 2: P03=5 P07=4  eliminated P07 (majority 5)
winner: P03 "The paper bag"
Shortlist: P03 (paper bag, index-list, material-derived), P07 (timetable, editorial-columns, two-colour), P01 (chalkboard, poster, dark-ground).
Dissent: 06-typographer: stamped display face risks illegibility under 24px; fix: stamp texture only at step-4 and above.
Veto: none.
Steal: from P07, tabular figures in the price list.

## Concept
The paper bag. Kraft-brown ground, stamped ink lettering, prices set like a handwritten counter list, one photograph of the oven.

## Divergence axes
Rolled: type=didone, layout=split, colour=duotone, graphics=geometric, surface=risograph, motion=ambient; constraints: a single image; no hover states (seed 41817)
- Type personality: slab (rolled didone; a bag is stamped with a slab, not engraved)
- Layout structure: index-list (rolled split; the price list is the page)
- Colour logic: material-derived (rolled duotone; the bag has one ink)
- Graphics approach: photography (rolled geometric; one image, the oven, constraint kept)
- Surface style: paper (rolled risograph; kraft is the texture, no second print effect)
- Motion character: one-load-moment (rolled ambient; a stamp lands once)
Constraints kept: a single image; no hover states.

## Type
- Display: Zilla Slab (slab)
- Body: Source Serif 4 (transitional serif)
- Mono: JetBrains Mono (prices only, tabular figures)
- Scale ratio: 1.25
Scale (node scripts/type_scale.mjs --ratio 1.25 --format css, pasted):
:root {
  /* --step--2: 10.24px at 390px viewport to 10.24px at 1440px */
  --step--2: 0.64rem;
  /* --step--1: 12.8px at 390px viewport to 12.8px at 1440px */
  --step--1: 0.8rem;
  /* --step-0: 16px at 390px viewport to 16px at 1440px */
  --step-0: 1rem;
  /* --step-1: 18.93px at 390px viewport to 20px at 1440px */
  --step-1: clamp(1.183rem, 1.158rem + 0.102vw, 1.25rem);
  /* --step-2: 22.39px at 390px viewport to 25px at 1440px */
  --step-2: clamp(1.399rem, 1.339rem + 0.249vw, 1.563rem);
  /* --step-3: 26.49px at 390px viewport to 31.25px at 1440px */
  --step-3: clamp(1.656rem, 1.545rem + 0.453vw, 1.953rem);
  /* --step-4: 31.34px at 390px viewport to 39.06px at 1440px */
  --step-4: clamp(1.959rem, 1.78rem + 0.735vw, 2.441rem);
  /* --step-5: 37.07px at 390px viewport to 48.83px at 1440px */
  --step-5: clamp(2.317rem, 2.044rem + 1.12vw, 3.052rem);
  /* --step-6: 43.86px at 390px viewport to 61.04px at 1440px */
  --step-6: clamp(2.741rem, 2.342rem + 1.636vw, 3.815rem);
  --leading-tight: 1.1;
  --leading-body: 1.5;
  --leading-loose: 1.7;
  --measure: 65ch;
}
Minimum rendered size: 16px. The constraint "nothing smaller than 16px" was not rolled, but step--2 and step--1 are unused anyway; the Impressum footer line sits at step-0.

## Colour
| role | oklch | hex |
|---|---|---|
| surface | oklch(80% 0.04 75) | #cdbba2 |
| text | oklch(22% 0.01 60) | #1e1a16 |
| primary | oklch(30% 0.03 55) | #3a2a1f |
| accent | oklch(38% 0.09 150) | #1b4f2a |
| border | oklch(68% 0.05 75) | #ab9476 |
| muted | oklch(42% 0.03 70) | #574b3c |
| text-on-primary | oklch(90% 0.03 80) | #e9dcc8 |
| text-on-accent | oklch(95% 0.01 150) | #eff3ee |
Contrast (palette.mjs --strict, exit 0):
| pair | level | WCAG ratio | WCAG | APCA Lc | APCA |
|---|---|---|---|---|---|
| text/surface | body | 9.25:1 | AAA | 78.4 | pass |
| text/primary | large | 1.26:1 | fail | 6.1 | not used as text pair |
| accent/surface | body | 5.02:1 | AA | 62.3 | pass |
| text-on-primary/primary | body | 10.18:1 | AAA | 80.9 | pass |
| muted-text/surface | body | 4.61:1 | AA | 60.4 | pass |
Tonal scales: surface-50 … surface-950 and primary-50 … primary-950 pasted from palette.mjs --format css into tokens.css, not repeated here.

## Spacing and radius
Spacing (six steps on a 4px base, 4/8/16/24/40/64 at 390 growing to 6/12/24/36/64/112 at 1440, layout.md scheme):
--space-1: clamp(0.25rem, 0.2143rem + 0.1905vw, 0.375rem)
--space-2: clamp(0.5rem, 0.4286rem + 0.381vw, 0.75rem)
--space-3: clamp(1rem, 0.8571rem + 0.7619vw, 1.5rem)
--space-4: clamp(1.5rem, 1.2857rem + 1.1429vw, 2.25rem)
--space-5: clamp(2.5rem, 2.0714rem + 2.1905vw, 4rem)
--space-6: clamp(4rem, 3.1429rem + 4.5714vw, 7rem)
Radius: --radius-0: 0 (all blocks, images, inputs); --radius-1: 2px (the phone button only, a stamp has soft corners); --radius-2: 6px (focus ring outline offset). Nothing else.

## Shadows
Policy: none. Paper is flat. Separation by rule lines (1px border token) and spacing only.

## Motion
- Character: one-load-moment
- Moment: the h1 "Brotzeit" stamps in, 9 glyphs, each scale 1.08 → 1.0 and opacity 0 → 1 over 420ms with `--ease-out: cubic-bezier(0.22,1,0.36,1)`, 60ms stagger; total 8 × 60 + 420 = 900ms (`--dur-moment`), runs once per session
- Budget: focus ring only (2px outline in accent, no transition); no hover states (constraint); nothing else moves
- Reduced motion: the sequence lives inside `@media (prefers-reduced-motion: no-preference)`; the reduced version renders the final frame statically
- Waivers needed: none

## Graphics language
One photograph: the oven, full width at 768 and above, inset at 390, desaturated 20%, no filter beyond that.
Logo: the rubber stamp scan as SVG, ink only, no background plate.
No icons. The phone number is text. The address is text.
Rule lines: 1px border token, full measure, between price rows and sections.

## Surface style
paper (surface-styles.md). Kraft ground, flat ink, no texture overlay (dither rule honoured), no shadows, no glass.

## Layout structure
- Hero: index-list
- Nav: none
- Features: list
- Footer: colophon
- Grid: single 62ch measure, left-aligned, price list as two-column definition list (item, price) with tabular figures, oven photo breaks the measure to full width
- Sections: price list → opening hours and phone → the oven → where we are → colophon

## Signature element
The stamped price list. Each row is item name in slab, dotted leader in border colour, price in mono with tabular figures, set as a `<dl>`. Built by hand in CSS (leader is a repeating 1px/3px background on an inline flex spacer). No component library. Visible first at every width.

## Tools
- Astro (starter-astro): static output, zero client JS except the load sequence (a price list is a document, not an app)
- GSAP SplitText: splits the h1 into glyph spans for the stamped-letter load sequence (the bag is stamped, not printed)
- Fontsource: self-hosts Zilla Slab, Source Serif 4 and JetBrains Mono as woff2 (no third-party font request; the bag carries its own ink)
Rejected: three.js: a bag is flat, no 3D; Lenis: a list is read, not glided; Framer Motion: one sequence does not need a runtime; Tailwind: tokens are nine custom properties, a utility layer adds nothing; any icon set: no icons on a bag

## Baseline departures
Baseline (restaurant, color.md §baselines): cream ground, tomato primary, olive accent, full-bleed hero, top-bar nav.
- surface: baseline cream → oklch(80% 0.04 75) (kraft paper of the bag)
- text: baseline charcoal → oklch(22% 0.01 60) (stamp ink, slightly warm)
- primary: baseline tomato → dropped; primary is the ink itself (the bag has one ink)
- accent: baseline olive → oklch(38% 0.09 150) (the green awning in the shopfront photo)
- hero: baseline full-bleed-image → index-list (the price list is the counter board)
- nav: baseline top-bar → none (one page, five sections, nothing to navigate)
Similarity: checked against ../brotwerk-rebuild/DESIGN.md with similarity.mjs: distinct (max ΔE pair 0.19, no shared families, 1 of 5 layout fields equal).

## Copy voice
- Concept noun: the paper bag (the owner speaking at the counter; short declaratives, present tense, German only, prices as "3,20")
- Adjectives: warm, early, plain
- Banned: quiet, real, artisan, handcrafted, Qualität, any adjective for bread (name the flour and the hour instead), em dashes

## Placeholders
- [PLACEHOLDER: oven photograph at 2400px, client to supply; current file is a 1200px phone shot] at hero image, src/assets/oven.jpg
- [PLACEHOLDER: Impressum legal text, client to confirm Handelsregister number] at /impressum

## Slop waivers
none (the kraft ground #cdbba2 sits outside the cream regex, so no waiver is needed)

## Review log
| round | date | lint | checks | mean | min | vetoes | tests | ship |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | 0 red, 0 yellow | axe 0, contrast 0, html 0, links 0 | 7.6 | 6 | 0 | concept pass, swap pass, category pass | no |
| 2 | 2026-12-13 | 0 red, 0 yellow | axe 0, contrast 0, html 0, links 0 | 8.3 | 7 | 0 | concept pass, swap pass, category pass | yes |
```

## Rules for filling it

1. Headings: exactly the twenty in CONTRACTS.md §3, same order, same text. No other heading is added at `##` level; subsections inside a section use plain text or tables.
2. `## Site facts`: all five lines present, values exactly `yes|no` and `full|quick`. `slop_lint.mjs` reads these to decide which conditional rules run (no-tos, no-privacy, no-demo, no-skeleton).
3. `## Colour`: paste the role table straight from `palette.mjs --format md`. Do not hand-edit OKLCH or hex. Rerun palette.mjs if a value changes. Roles `surface`, `text`, `primary`, `accent` are mandatory; `border`, `muted`, `text-on-<role>` are the derived rows palette.mjs emits. Keep the contrast table under it; `--strict` must have exited 0.
4. `## Type`: the four machine-read lines first, exactly `- Display:`, `- Body:`, `- Mono:`, `- Scale ratio:`. Classification in parentheses uses the type personality vocabulary. Then paste `type_scale.mjs --format css` output. Never type a clamp() by hand.
5. `## Spacing and radius`: spacing as the six `--space-1` to `--space-6` clamp() custom properties from layout.md, one base, every preferred value a rem term plus a vw term. Radius as a scale of at most three values, each tied to a named element. "Everything 12px" is a soft-radius hit waiting to happen.
6. `## Shadows`: a policy word (`none` or `float-only`) and the one case where a shadow is allowed, if any.
7. `## Tools`: every library, font loader, plugin and effect, one line each as `- <tool>: <what it does here> (<concept reason>)` (concept-method.md). Then one `Rejected: <tool>: <reason>; …` line with the reason each candidate does not serve the concept. "Available" is not a reason. "No libraries" is a valid section and is written out.
8. `## Signature element`: exactly one, built by hand, described so an engineer can build it without a mockup. Not a component from a library. Visible at 390.
9. `## Layout structure`: the five machine-read lines use the hero, nav, features, footer vocabularies from CONTRACTS.md §3, then `- Grid:` free text, then `- Sections:` with ` → ` between section names. `similarity.mjs` compares these five fields.
10. `## Divergence axes`: a `Rolled:` line written by the chair from the `roll_axes.mjs` output as `Rolled: type=…, layout=…, colour=…, graphics=…, surface=…, motion=…; constraints: a; b (seed n)` (the script prints no such line), then six `- <Axis>: <value>` lines using the exact vocabularies. Any value that differs from the roll carries its reason in parentheses.
11. `## Baseline departures`: one line per token or field changed, `baseline <value> → <value> (<source object>)`. If no baseline exists for the category, write `none: no baseline for <category>`. Add the similarity.mjs verdict line when a sibling build exists.
12. `## Slop waivers`: one line per waiver, `- <rule-id>: <one-line reason>`. Only rules with `waivable: true` in slop-rules.yaml are honoured (cream, bento-grid, dither, liquid-glass, scroll-fade, inter-font). A waiver on any other id is reported as `invalid-waiver` and the build does not pass lint. A waiver names the concept source, not "looks better".
13. `## Placeholders`: every piece of missing real material, `- [PLACEHOLDER: <what>] at <location>`. The reviewer's final summary lists these. A site with zero placeholders and no supplied photos is lying.
14. `## Panel record`: paste `tally.mjs --ballots` output (rounds, ranking, shortlist), then dissent and veto text verbatim from the ballots. Solo mode writes `Solo spread:` with the three surviving concepts and the pick reason.
15. `## Review log`: one row per round, filled from `slop_lint.mjs`, `checks.mjs` and `tally.mjs --scores` output. Numbers are copied, not rounded up. The final row's `ship` column is the one the summary quotes.
16. `## Copy voice`: exactly three lines, `- Concept noun: <x>`, `- Adjectives: <a, b, c>`, `- Banned: <words>`. Who is speaking, tense and number format ride in parentheses on the first line. The copywriter at stage 5 reads nothing else.
17. `## Motion`: exactly five lines, `- Character:` from the vocabulary, `- Moment:` the one choreographed sequence with every animated property, duration, easing token and trigger, `- Budget:` what else may move, `- Reduced motion:` what the reduced version shows (motion is opt-in inside `@media (prefers-reduced-motion: no-preference)`), `- Waivers needed:` rule ids or `none`. "Subtle animations" is not a value.
18. Nothing in tokens.css that is not in this file. Nothing in this file that is not in tokens.css or the page.
