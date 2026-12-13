# CONTRACTS.md — shared contracts for art-directed-site

Everything else in this skill is written against this file. Change it first, then the dependants.

## 1. Folder layout

```
art-directed-site/
  SKILL.md                      workflow, <300 lines, written last
  CONTRACTS.md                  this file
  slop-rules-source.txt         the rule table the YAML was converted from
  package.json                  deps for scripts (yaml, culori, playwright, @axe-core/playwright, html-validate)
  references/
    concept-method.md  design-principles.md  typography.md  color.md  layout.md
    surface-styles.md  movements.md  graphics.md  motion-interaction.md  ux-laws.md
    quality.md  copy-rules.md  toolbox.md  design-md-template.md  review-rubric.md
    panel-protocol.md  slop-rules.yaml
    directors/01-swiss-modernist.md … 10-contrarian-critic.md
  scripts/
    roll_axes.mjs palette.mjs type_scale.mjs slop_lint.mjs screenshot.mjs
    checks.mjs similarity.mjs tally.mjs
  assets/starter-astro/          minimal Astro project, empty tokens.css, no styling opinions
  evals/prompts.json  evals/README.md
```

Project output (per site built): `<project>/DESIGN.md` at the project root, `<project>/review/` for screenshots, lint and check reports, pitches and ballots.

## 2. slop-rules.yaml schema

```yaml
version: 1
severities:
  red:    { fails: any_instance, waivable: false }
  yellow: { fails: above_threshold, waivable: false }   # waivers need an explicit waivable: true on the rule
  white:  { fails: never, waivable: false }
conditions:            # when a rule runs; resolved from DESIGN.md "## Site facts" or --site-type
  always: {}
  signup-or-payment: { fact: "Signup or payment", equals: "yes" }
  async-data:        { fact: "Async data", equals: "yes" }
rules:
  - id: hero-glow                 # kebab-case, unique
    group: color-surface          # copy | color-surface | layout | type | motion | graphics | structure | absence
    severity: red                 # red | yellow | white
    detect: "blur-3xl|blur-\\[\\d{2,}px\\]"   # one regex string, OR a list of regex strings (OR-ed),
                                               # OR the literal "visual" (human/vision check only),
                                               # OR the literal "absence" (project-tree probe, see `probe`)
    flags: "i"                    # optional JS RegExp flags; default none. Multiline scanning: patterns run over whole file text
    scope: code                   # code (default) | copy. copy rules run on comment-blanked text and skip README/CHANGELOG/docs
    threshold: 0                  # hits across the whole scan above which the rule fails. red is always 0.
    waivable: false               # optional override of the severity default. Set true on concept-material rules
                                  # (cream, bento-grid, dither, liquid-glass, scroll-fade, inter-font) so DESIGN.md can keep them with a reason.
    probe: ["privacy", "datenschutz"]   # only when detect: absence. Regexes matched against relative path list (lower-cased)
    dont: "Blurred colour blobs behind the headline"
    do:   "Fix the emptiness with real content"
    condition: always             # always | signup-or-payment | async-data
```

Rules: every rule from `slop-rules-source.txt` appears once; ids are stable and referenced by waivers and the review rubric.

## 3. DESIGN.md headings (exact, in this order)

```
# DESIGN.md: <site name>
## Brief
## Site facts
## Panel record
## Concept
## Divergence axes
## Type
## Colour
## Spacing and radius
## Shadows
## Motion
## Graphics language
## Surface style
## Layout structure
## Signature element
## Tools
## Baseline departures
## Copy voice
## Placeholders
## Slop waivers
## Review log
```

Line formats inside DESIGN.md (keep exact; `## Site facts` and `## Slop waivers` are parsed by slop_lint.mjs, `## Type`, `## Colour` and `## Layout structure` by similarity.mjs, the rest are human-read but fixed so reviews can diff them):

- `## Divergence axes`: lines `- Type personality: <v>`, `- Layout structure: <v>`, `- Colour logic: <v>`, `- Graphics approach: <v>`, `- Surface style: <v>`, `- Motion character: <v>`, values from the vocabularies below.
- `## Site facts`: lines `- Signup or payment: yes|no`, `- Async data: yes|no`, `- Product with UI: yes|no`, `- Mode: full|quick`, `- Attended: yes|no`.
- `## Type`: lines `- Display: <family> (<classification>)`, `- Body: <family> (<classification>)`, `- Mono: <family>|none`, `- Scale ratio: <n>`.
- `## Colour`: a markdown table `| role | oklch | hex |` with roles at least `surface`, `text`, `primary`, `accent`. OKLCH as `oklch(L% C H)`.
- `## Layout structure`: lines `- Hero: <type>`, `- Nav: <type>`, `- Features: <type>`, `- Footer: <type>`, `- Grid: <description>`, then `- Sections: a → b → c`.
- `## Motion`: lines `- Character: <motion character>`, `- Moment: <the one choreographed moment>`, `- Budget: <what else may move>`, `- Reduced motion: <what the reduced version shows>`, `- Waivers needed: <rule ids or none>`.
- `## Copy voice`: lines `- Concept noun: <x>`, `- Adjectives: <a, b, c>`, `- Banned: <words>`.
- `## Slop waivers`: lines `- <rule-id>: <one-line reason>`. Only `waivable: true` rules are honoured; others are reported as invalid waivers.
- `## Panel record`: paste of `tally.mjs` output plus dissent and veto text.
- `## Placeholders`: lines `- [PLACEHOLDER: <what>] at <location>`.

Type vocabularies (used by `## Divergence axes`, `roll_axes.mjs`, `similarity.mjs`):

- type personality: `grotesque | neo-grotesque | geometric | humanist | old-style serif | transitional serif | didone | slab | mono | display | script`
- layout structure: `single-column | split | asymmetric | broken-grid | editorial-columns | poster | index-list | sidebar | horizontal-scroll | modular-blocks | full-bleed`
- colour logic: `mono-tonal | neutral-plus-one | two-colour | complementary | analogous | duotone | colour-blocking | dark-ground | material-derived`
- graphics approach: `type-only | photography | line-illustration | geometric | generative | data-graphic | 3d | collage | pattern | diagram`
- surface style: one id from `surface-styles.md` (`flat | print | paper | neo-brutalist | soft-skeuomorphic | blueprint | terminal | risograph | duotone | line-art | isometric | pixel | …`)
- motion character: `none | one-load-moment | scroll-narrative | hover-only | kinetic-type | path-draw | ambient | mechanical`
- hero type: `type-only | full-bleed-image | split | product-in-use | index-list | interactive | poster | data`
- nav type: `top-bar | hidden-menu | sidebar | index | sticky-strip | footer-only | none`
- features type: `list | table | annotated-image | timeline | comparison | prose | single-image | steps`
- footer type: `colophon | index | minimal-line | sitemap | masthead | none`

## 4. Scripts: CLI, output, exit codes

All scripts: Node ≥ 20, ESM, run from any cwd, `--json` prints machine output on stdout, human text otherwise. Exit `2` on usage error for all.

| script | arguments | output | exit |
|---|---|---|---|
| `roll_axes.mjs` | `[--seed <int>] [--constraints 1\|2] [--mode full\|quick] [--austere] [--json]` | starting value for each of the 6 divergence axes, 1 to 2 creative constraints from the default pool (austerity constraints such as type-only hero or no photography only with `--austere`), and (quick mode) one random director id | 0 |
| `palette.mjs` | `--roles surface=#hex,text=#hex,primary=#hex,accent=#hex [--name <x>] [--format css\|json\|md] [--strict]` | OKLCH tokens for each role, 11-step tonal scale per role (`<role>-50…950`), derived `hover`, `active`, `border`, `muted`, `text-on-<role>`, WCAG ratios and APCA Lc for text/surface, text/primary, accent/surface, text-on-primary/primary, text-on-accent/accent, muted/surface | 0; with `--strict` 1 if body text < 4.5:1 or Lc < 60 |
| `type_scale.mjs` | `--ratio <n> [--base 16] [--min-base <px>] [--min-vw 390] [--max-vw 1440] [--steps -2:6] [--min-ratio <n>] [--format css\|json]` (defaults: min-base = base so step 0 never drops below 16px; min-ratio = ratio - 0.067 so display steps stay fluid; negative steps are fixed) | `--step--2 … --step-6` as `clamp()` custom properties, plus `--leading-tight/body/loose` and `--measure` | 0 |
| `slop_lint.mjs` | `<path…> [--rules <yaml>] [--design <DESIGN.md>] [--site-type auto\|signup\|static] [--no-absence] [--json]` | per-rule hits with file:line, severity, status `fail\|warn\|report\|waived\|clean\|skipped` plus `invalidWaiver: true` when a waiver names a non-waivable rule, totals | 0 clean or all waived; 1 any red hit, yellow over threshold, or invalid waiver; 2 usage |
| `screenshot.mjs` | `<url\|file.html> --out <dir> [--widths 390,768,1440] [--name <prefix>] [--full\|--fold] [--json]` | files `<prefix>-<width>.png` (full page by default), JSON list of paths | 0; 3 page failed to load |
| `checks.mjs` | `<url\|file.html> [--out <dir>] [--only axe,contrast,html,links,lighthouse] [--lighthouse] [--json]` | axe violations (impact ≥ serious listed), contrast failures per element, html-validate errors, broken internal links, Lighthouse scores when `--lighthouse` | 0 all pass; 1 any critical/serious axe, contrast fail, html error, broken link, or Lighthouse perf/a11y < 90; 3 page failed to load |
| `similarity.mjs` | `<DESIGN.md A> <DESIGN.md B> [--json]` | palette ΔE (OKLab) per role, shared font families, shared layout fields; verdict `distinct\|too-similar` | 0 distinct; 1 too-similar (any: ≥2 roles ΔE<0.08, any shared display/body family, ≥3 of 5 layout fields equal) |
| `tally.mjs` | `--ballots <json>` or `--scores <json>` `[--shortlist 3] [--bar] [--json]` | ballots: instant-runoff rounds, final ranking, shortlist of 3 differing on axes; scores: mean, min, below-7 list, vetoes, agreed fixes (most-named first), `ship: true\|false` | 0; with `--bar` 1 if ship bar not met |

### Vote and score formats (used by panel-protocol.md and tally.mjs)

Pitch file `review/pitches.json`:
```json
{ "pitches": [ { "id": "P01", "director": "04-luxury-minimalist", "concept": "...", "axes": { "type": "didone", "layout": "poster", "colour": "two-colour", "graphics": "type-only", "surface": "print", "motion": "one-load-moment" }, "text": "<=120 words" } ] }
```
Directors see pitches with `director` stripped. Ballot file `review/ballots.json`:
```json
{ "ballots": [ { "director": "01-swiss-modernist", "ranking": ["P03","P07","P01"], "flaws": { "P02": "...", "P05": "..." }, "steal": { "from": "P07", "element": "..." } } ],
  "vetoes": [ { "director": "09-experience-director", "pitch": "P03", "problem": "...", "fix": "..." } ] }
```
Ranking: 3 pitches, own pitch excluded. Score file `review/scores-round<n>.json`:
```json
{ "round": 1, "reviews": [ { "director": "06-typographer", "score": 8, "reason": "one sentence", "fix": "one concrete fix", "veto": null } ],
  "tests": { "concept": "pass|fail: <stated idea>", "swap": "pass|fail", "category": "pass|fail", "scan": "pass|fail" } }
```
Ship bar: no veto, every score ≥ 7, mean ≥ 8, the concept, swap, category and scan tests pass. Max 3 rounds. Quick mode reviews with the same 4 directors that pitched (03, 09, 10 plus the rolled one); the bar is unchanged.

`## Review log` rows: `| round | date | lint | checks | mean | min | vetoes | tests | ship |`.

## 5. Reference file structure

Every `references/*.md` starts with:

```
# <Title>
Stage: <which workflow stage loads this>. Read for: <one line>.
```

Then items. Each item uses the same five labels:

```
### <Item name>
- What: …
- Fits when: …
- In code: …
- On screenshot: …
- Fails when: …
```

Lists of one-liners (ux-laws, movements vocabulary) may compress to a table with the same columns. Directors' doctrine files use: a `School:` line, then Believes / Pushes for / Refuses / Asks / Pitch habits / Scores / Blind review prompt (the last inside a fenced block, pasted verbatim by the chair at stage 8).

## 6. Stage → reference table

| Stage | Role | Loads | Scripts |
|---|---|---|---|
| 0 | Intake | none | `roll_axes.mjs` |
| 1 | Strategist | concept-method.md (§brief), ux-laws.md, color.md (§baselines only) | none |
| 2 | Creative director (panel) | panel-protocol.md, concept-method.md, directors/* (one per subagent), movements.md | `tally.mjs --ballots` |
| 3 | Art director | design-principles.md, typography.md, color.md, layout.md, surface-styles.md, graphics.md | `palette.mjs` |
| 4 | Design-systems architect | design-md-template.md, toolbox.md, typography.md (§scales), color.md (§palette techniques, §modern CSS) | `palette.mjs`, `type_scale.mjs`, `similarity.mjs` (against a sibling build) |
| 5 | Copywriter | copy-rules.md | none |
| 6 | Motion designer | motion-interaction.md | none |
| 7 | Front-end engineer | toolbox.md, quality.md, layout.md (§responsive) | none |
| 8 | Reviewer | slop-rules.yaml, review-rubric.md, quality.md, panel-protocol.md (§review) | `slop_lint.mjs`, `screenshot.mjs`, `checks.mjs`, `tally.mjs --scores`, `similarity.mjs` |

A stage loads only its row. Nothing loads all references at once.
