# Colour
Stage: 1 Strategist (§baselines only), 3 Art director, 4 Design-systems architect (§tokens). Read for: choosing a colour model, a harmony scheme and a palette technique for the concept, deriving tokens with `scripts/palette.mjs`, checking contrast with WCAG and APCA, and knowing what the category default looks like so you can leave it.

All hue angles in this file are OKLCH hue degrees. OKLCH hue is not HSL hue: red sits near 30, yellow near 100, green near 145, cyan near 195, blue near 265, magenta near 330.

## Models

### OKLCH and OKLab
- What: OKLab is a perceptual colour space (Björn Ottosson, 2020). OKLCH is its polar form: L lightness 0 to 1, C chroma 0 to about 0.4, H hue 0 to 360. Equal numeric steps look like equal visual steps, and changing L or C does not shift the perceived hue the way HSL does.
- Fits when: every project. Tokens, scales, hover states and gradients are all derived in OKLCH; hex is only the fallback.
- In code: `oklch(58.5% 0.201 31.9)`. `palette.mjs` emits every token in this form. Browser support: `oklch()` is Baseline widely available since May 2023 (MDN).
- On screenshot: a tonal scale built in OKLCH reads as one hue stepping evenly from light to dark; an HSL scale of the same hue drifts (blues go purple, yellows go green) and the middle steps look brighter than the ends.
- Fails when: you push C past the sRGB gamut and let the browser clamp it. Clamp yourself (`palette.mjs` uses culori `clampChroma`) or the hue shifts on screen.

### Display P3 with sRGB fallback
- What: Display P3 is a wider gamut than sRGB (about 25% more colours, mostly saturated greens, oranges and reds). Most Apple screens and many Android flagships display it.
- Fits when: the concept depends on a saturated accent (signal orange, acid green, fluorescent pink) and the ground is quiet enough to carry it.
- In code:
```css
:root { --color-accent: #ff4f00; }
@supports (color: color(display-p3 1 0 0)) {
  @media (color-gamut: p3) {
    :root { --color-accent: color(display-p3 0.9512 0.3659 0.0588); }
  }
}
```
  `palette.mjs --format json` prints the `p3` string per role. OKLCH values with C inside P3 but outside sRGB also work: browsers gamut-map `oklch()` to the display, so one `oklch()` token can serve both screens.
- On screenshot: on a P3 screen the accent is visibly more saturated at the same lightness; on sRGB it is the hex fallback. Compare screenshots on both before approving a saturated accent.
- Fails when: body text or large grounds use P3-only colours. Keep wide gamut for accents and imagery; keep text and surfaces inside sRGB so contrast numbers hold on every screen.

## Harmony schemes

Offsets are from the primary hue. Hold L and C steady when testing a scheme; judge hue relationships first, then tune lightness for contrast.

### Monochromatic
- What: one hue, palette built from L and C alone (offset 0).
- Fits when: tone-on-tone, luxury, editorial, print-like work; when type or imagery carries the interest.
- In code: `--color-primary-50 … 950` from `palette.mjs` is already a monochrome scheme; set surface to `primary-50` or `primary-950`.
- On screenshot: everything reads as one material; hierarchy comes from lightness only.
- Fails when: there is no high-chroma step for states and links, so interactive elements disappear.

### Analogous
- What: two or three hues within 30 to 60 degrees (offsets +30, +60 or -30, -60).
- Fits when: natural, botanical, warm or cool moods; gradients (the only hue pairing that gradients safely).
- In code: `oklch(from var(--color-primary) l c calc(h + 30))` for the neighbour.
- On screenshot: colours feel related; no colour fights.
- Fails when: all three sit at the same L and C and nothing leads.

### Complementary
- What: two hues 180 degrees apart.
- Fits when: a single strong accent against a dominant hue, sport, food, poster work.
- In code: accent hue = primary hue + 180; drop the accent to under 10% of the page area.
- On screenshot: the accent pops hard; the eye goes to it first.
- Fails when: both are used at equal weight and chroma, which vibrates (classic red/green and blue/orange at full C).

### Split-complementary
- What: primary plus the two hues flanking its complement (offsets +150, +210).
- Fits when: you want complementary punch with more room for secondary elements.
- In code: three tokens, two of them demoted in C by half.
- On screenshot: one leader, two supporters, less vibration than a pure complement.
- Fails when: all three carry equal chroma; it becomes a rainbow.

### Triadic
- What: three hues 120 degrees apart (offsets +120, +240).
- Fits when: playful, kids, Bauhaus and De Stijl primaries, event graphics.
- In code: keep two of the three as fills on under 10% of the page and lower their C to 0.10 to 0.15.
- On screenshot: bold and evenly distributed colour; needs a neutral ground to breathe.
- Fails when: used on a dark ground at full chroma (trips `neon` in spirit) or on every component (trips `rainbow`).

### Tetradic and square
- What: four hues. Tetradic (rectangle): offsets +60, +180, +240. Square: +90, +180, +270.
- Fits when: category colour coding (four product lines, four data series) with a neutral UI around it.
- In code: assign each hue to a category token, never to UI chrome.
- On screenshot: four distinct families; one should dominate.
- Fails when: four hues appear in one component or one headline.

### Neutral plus one accent
- What: tinted neutrals (C 0.004 to 0.02 at the accent hue or its complement) plus one accent hue.
- Fits when: most product and editorial sites; default for `colour logic: neutral-plus-one`.
- In code: run `palette.mjs` with surface and text as low-chroma tints and a single accent; use `accent` only for links, focus, one button per view.
- On screenshot: calm page with one obvious hot spot per view.
- Fails when: the neutrals are pure grey (0 chroma) and the accent is the default framework blue; that is the templated look.

## Palette techniques

### 60-30-10
- What: dominant colour on 60% of the surface area, secondary on 30%, accent on 10%.
- Fits when: any site; a guard against accent overuse.
- In code: surface token covers 60, a second surface or the primary covers 30, accent gets 10 at most.
- On screenshot: count the accent instances above the fold; more than three usually means the ratio is broken.
- Fails when: the accent becomes the button colour, the link colour, the icon colour and the headline colour at once.

### Tinted neutrals
- What: greys that carry 0.004 to 0.02 chroma at a chosen hue, so black is not #000 and white is not #fff.
- Fits when: everything except brutalist work (see Rules).
- In code: `oklch(24.5% 0.009 75)` for text, `oklch(97% 0.01 80)` for surface (chroma 0.012 and above at this lightness lands in cream territory and needs a cream waiver). `palette.mjs` keeps the tint through the whole scale.
- On screenshot: compare against a pure grey screenshot; the tinted version feels like a material (paper, slate, linen), not a wireframe.
- Fails when: the tint hue fights the accent (warm neutrals under a cold blue accent need intent, not accident).

### Tonal scales (11 steps per hue)
- What: `role-50, 100, 200 … 900, 950`, generated in OKLCH with fixed hue, L stepping from 0.975 to 0.21, and chroma falling toward both ends so 50 and 950 stay clean.
- Fits when: components need more than one shade of a role: fills, borders, hover, disabled.
- In code: `node scripts/palette.mjs --roles … --format css` writes `--color-primary-50` through `--color-primary-950` with hex fallbacks in a preceding `@supports not (color: oklch(0% 0 0))` block.
- On screenshot: adjacent steps are distinguishable; 50 is not muddy and 950 is not black.
- Fails when: a scale is generated in HSL (hue drift) or when designers hand-pick 11 hexes that do not step evenly.

### Semantic roles
- What: `surface`, `text`, `primary`, `accent` are required by `DESIGN.md ## Colour`; add `border`, `muted`, state colours (`success`, `warning`, `danger`, `info`) and `text-on-<role>` as needed. `palette.mjs` derives `hover`, `active`, `border`, `muted`, `text-on-<role>` per role.
- Fits when: any site with components; always for Stage 4.
- In code: components reference roles (`var(--color-border)`), never scale steps directly, so a palette change is one file.
- On screenshot: hover states shift about 6 L points, active about 10; borders sit near L 80 on light grounds and L 30 on dark grounds.
- Fails when: state colours are the default red/amber/green at full chroma on a muted palette; derive them from the palette's chroma level instead.

### Duotone
- What: the whole page, including imagery, in two colours (one dark, one light, or one hue plus a neutral).
- Fits when: `colour logic: duotone`; music, culture, campaign sites, risograph-style work.
- In code: `filter: grayscale(1) contrast(1.1)` plus `mix-blend-mode: multiply` over a coloured ground, or an SVG `feComponentTransfer` map.
- On screenshot: photos and UI share the same two colours; nothing full-colour survives.
- Fails when: body text uses one of the two duotone colours at a lightness that fails contrast; keep text as a third near-neutral if needed and record the exception.

### Colour blocking
- What: large flat fields of two or three colours meeting at hard edges; sections or columns in different grounds.
- Fits when: `colour logic: colour-blocking`; fashion, kids, creative studios, poster layouts.
- In code: each block sets `--color-surface` and `--color-text` for its own subtree so text-on-colour is explicit.
- On screenshot: the page reads as shapes before it reads as content.
- Fails when: blocks are gradients, or the text colour is inherited from the page and fails on a block.

### Tone-on-tone
- What: one hue, components distinguished by 2 to 4 L steps of the same scale.
- Fits when: luxury, Japandi, quiet editorial, mono-tonal logic.
- In code: cards `primary-100` on surface `primary-50`, borders `primary-200`, text `primary-950`.
- On screenshot: low drama, soft but legible edges; no shadows needed.
- Fails when: adjacent steps differ by under 2 L points on a laptop screen and the structure vanishes.

### Accent-only
- What: neutrals everywhere plus one accent applied to one class of element (links, or one CTA, or the signature element).
- Fits when: developer tools, science, legal; any dense-information site.
- In code: `--color-accent` referenced from one selector family only.
- On screenshot: the accent appears once or twice per viewport.
- Fails when: a second accent is "just for the badge".

### Dark mode as its own palette
- What: a dark palette designed separately, not the light palette inverted. Dark surfaces sit at L 14 to 22 with a hue tint; text at L 85 to 93, not pure white; accents lose 10 to 20% chroma because saturated colours on dark grounds bloom.
- Fits when: the brief needs both modes or the concept is dark-ground.
- In code: run `palette.mjs` twice with two role sets, write both under `[data-theme]` or in `light-dark()` pairs; `color-scheme: light dark` on `:root`.
- On screenshot: dark mode screenshot keeps the same hierarchy and the same accent count; nothing glows.
- Fails when: `filter: invert(1)` or a flipped scale is used; shadows become light haloes and images go negative.

### High-contrast mode
- What: respecting `prefers-contrast: more` and Windows `forced-colors: active`, where the browser replaces your colours with system colours.
- Fits when: always; it is free to do right and expensive to do wrong.
- In code:
```css
@media (prefers-contrast: more) { :root { --color-border: var(--color-text); --color-muted: var(--color-text); } }
@media (forced-colors: active) { .button { border: 1px solid ButtonText; } .icon { forced-color-adjust: auto; } }
```
- On screenshot: in forced colours, every interactive element still has a visible edge and focus ring; nothing is conveyed by background colour alone.
- Fails when: buttons are flat fills with no border (they vanish in forced colours) or when `forced-color-adjust: none` is sprinkled to "protect the brand".

## Gradients

Slop rules `harsh-gradients`, `rainbow`, `hero-glow` and `radial-orbs` apply to this whole section. `conic-gradient` and `hue-rotate` are red (`rainbow`) and are not used. Blurred gradient blobs behind headlines are red (`hero-glow`, `radial-orbs`). Gradient text (`background-clip: text`) is red (`harsh-gradients`).

### Linear gradient
- What: a smooth ramp between two colours along one axis.
- Fits when: a material cue (paper grain, metal, sky) called for by the concept; a soft section edge.
- In code: `background: linear-gradient(in oklch 180deg, var(--color-surface), var(--color-surface-100));` Interpolating in OKLCH avoids the grey dead zone of sRGB interpolation.
- On screenshot: the ramp is barely noticed; it reads as light falling on a surface.
- Fails when: the two stops differ by more than about 60 degrees of hue (violet to cyan is the canonical slop), or the gradient sits behind text.

### Radial gradient
- What: a ramp from a centre outward.
- Fits when: vignette on photography; a single spotlight on a product.
- In code: `radial-gradient(in oklch circle at 50% 30%, var(--color-surface-100), var(--color-surface))`, no `filter: blur`, no `opacity` tricks.
- On screenshot: at most one radial on the page and it is not behind the headline.
- Fails when: more than one circle, any blur, any `opacity` under 1, or an element named orb or blob (`radial-orbs` red).

### Conic gradient
- What: a ramp swept around a centre.
- Fits when: never on a site built with this skill; it is `rainbow` red. Charts with genuine angular data use SVG instead.
- In code: do not write `conic-gradient`.
- On screenshot: any pie-like colour wheel is a fail.
- Fails when: present.

### Mesh gradient
- What: multiple colour points blended across a plane, usually several radial layers or an SVG filter.
- Fits when: a concept explicitly about colour as material (a paint brand, a print studio), using near-neighbour hues only.
- In code: layered `radial-gradient(in oklch …)` with hues within 30 degrees, or a pre-rendered image with real grain; no CSS blur.
- On screenshot: looks like dyed cloth or paper, not a lava lamp.
- Fails when: it uses three or more hue families or sits behind the hero headline (`hero-glow`).

## Modern CSS

Support below was checked on 2026-12-13 against MDN and webstatus.dev feature data.

### color-mix()
- What: mixes two colours in a chosen space with a percentage.
- Fits when: tints, hover states and translucent overlays derived from one token at runtime.
- In code: `color-mix(in oklch, var(--color-primary) 85%, var(--color-surface))`. Baseline widely available since 2023-05-09 (Chrome 111, Firefox 113, Safari 16.2).
- On screenshot: derived shades match their `palette.mjs` equivalents within a step.
- Fails when: mixing in sRGB (`in srgb`) produces muddy middles; always name the space.

### Relative colour syntax
- What: build a colour from another colour's channels: `oklch(from var(--color-primary) calc(l - 0.1) c h)`.
- Fits when: hover, active and border derivatives need to follow a token that themes can swap.
- In code: channel values resolve to numbers, so `calc(l - 0.1)` not `calc(l - 10%)`. Baseline newly available since 2024-09-16 (Chrome 125, Firefox 128, Safari 18). Older Safari (16.4 to 17.x) shipped an earlier draft where channels kept units; test with `@supports (color: oklch(from red calc(l + 0.1) c h))`.
- On screenshot: identical to static tokens; the gain is maintenance, not looks.
- Fails when: a fallback is missing and a user on a pre-2024 browser gets the initial value (often transparent or black). Ship `palette.mjs` hex fallbacks in the `@supports not` block.

### light-dark()
- What: picks one of two colours by the active colour scheme without a media query.
- Fits when: a site ships both modes and each token has a designed dark counterpart.
- In code: `:root { color-scheme: light dark; --color-surface: light-dark(oklch(97% 0.01 80), oklch(16% 0.008 80)); }`. Baseline widely available (low 2024-05-13, high 2026-11-13; Chrome 123, Firefox 120, Safari 17.5).
- On screenshot: both modes screenshot from the same build with the OS preference flipped.
- Fails when: `color-scheme` is not set on `:root` (the function then always returns the light value) or when the dark value is a mechanical inversion.

### Custom-property theming
- What: all colour lives in `--color-*` custom properties on `:root`; components never hold literal colours.
- Fits when: always. `assets/starter-astro` ships an empty `tokens.css` for this.
- In code: paste `palette.mjs --format css` into `tokens.css`; override under `[data-theme="dark"]` or a `@media (prefers-color-scheme: dark)` block; sections that change ground re-declare `--color-surface` and `--color-text` on themselves.
- On screenshot: `slop_lint` finds no hex literals outside `tokens.css`.
- Fails when: a component carries `#fff` or `white` (that is also how `pure-white` gets tripped).

## Meaning

### Colour psychology across cultures
- What: associations are learnt and regional; the list below gives widely cited pairings, which you verify for the actual audience before relying on them.
  - White: purity and weddings in Europe and the Americas; mourning and funerals in much of East Asia and in Hindu traditions in India.
  - Red: luck, celebration and prosperity in China and much of East Asia; danger, stop, debt and error in Europe and North America; mourning in parts of South Africa.
  - Green: nature, go, eco and money (US) in the West; sacred colour in Islam; in Chinese idiom a green hat implies infidelity, so avoid green for personal or gift products aimed at that market.
  - Yellow: caution and cowardice in the US; imperial and sacred in China; the Thai monarchy's colour; mourning in some Egyptian and Latin American traditions.
  - Purple: royalty and luxury in Europe; mourning for widows in Thailand; penitence and Lent in Catholic Brazil and Italy.
  - Gold: wealth and quality nearly everywhere; religious and auspicious in Hindu and Buddhist contexts (temples, weddings in India); gaudy if used at large area in Scandinavian and Japanese minimal contexts.
- Fits when: the brief names a market; check the primary hue against that market before the panel.
- In code: nothing; this is a DESIGN.md `## Concept` and `## Baseline departures` note.
- On screenshot: nothing visual to check; ask the strategist line in the brief.
- Fails when: a palette is "international" by being grey plus blue, which reads as nothing to everyone.

### Colour for state and category
- What: state colours (success, warning, danger, info) and category colours (product lines, tags) are separate systems.
- Fits when: the site has forms, async data or more than one product line.
- In code: state tokens derived from the palette's chroma level (a muted palette gets muted states); category tokens from a tetradic or square scheme; never reuse a state hue for a category.
- On screenshot: red appears only for errors and destructive actions; the accent is not also the error colour.
- Fails when: the accent is red or green and so collides with state meaning.

### Temperature
- What: warm hues (OKLCH roughly 20 to 110) advance and feel close; cool hues (roughly 180 to 300) recede and feel distant.
- Fits when: setting figure against ground: warm accent on a cool ground, or cool detail on a warm ground.
- In code: tint neutrals toward the opposite temperature of the accent when you want the accent to come forward.
- On screenshot: the warm element reads as nearer.
- Fails when: everything is warm or everything is cool and the page has no depth.

### Saturation as volume
- What: chroma is loudness. C above 0.2 shouts, 0.08 to 0.15 speaks, below 0.04 whispers.
- Fits when: deciding how much chroma the accent gets relative to its area; small area can take high C, large area needs low C.
- In code: large fills at C ≤ 0.06; buttons and links at C 0.12 to 0.22; never both at the top.
- On screenshot: the page has one loud element, a few speaking ones and a quiet ground.
- Fails when: the ground itself carries C above 0.05 and every element on it has to shout to be seen.

## Accessibility

### WCAG 2.2 contrast
- What: luminance contrast ratio. 4.5:1 for body text, 3:1 for large text (24px, or 18.66px bold) and for UI components and graphical objects (SC 1.4.3, 1.4.11). AAA is 7:1 body, 4.5:1 large.
- Fits when: always; it is the legal standard in most jurisdictions.
- In code: `palette.mjs` reports the ratio for text/surface, text/primary, accent/surface (UI 3:1), text-on-primary/primary, text-on-accent/accent, muted-text/surface; `--strict` exits 1 when text/surface fails. `checks.mjs` re-checks per element in the built page.
- On screenshot: no body text under 4.5:1; no icon or border under 3:1 against its ground.
- Fails when: the ratio passes but the colours are a mid-orange and white (4.5:1 can still look weak; that is why APCA runs too).

### APCA as a second check
- What: Accessible Perceptual Contrast Algorithm (APCA-W3 0.1.9), a lightness-contrast value Lc from -108 to 106, polarity aware. `palette.mjs` implements it from the public formula: sRGB linearised with exponent 2.4, Y weights 0.2126729 / 0.7151522 / 0.0721750, black soft clamp 0.022 / 1.414, exponents 0.56 / 0.57 (dark text) and 0.65 / 0.62 (light text), scale 1.14, offset 0.027. Sanity: #000 on #fff gives Lc 106.0; #fff on #000 gives Lc -107.9.
- Fits when: always, alongside WCAG; it catches thin light text on mid colours that WCAG lets through, and it is fairer to dark grounds.
- In code: thresholds in this skill: |Lc| ≥ 60 body (minimum), ≥ 75 preferred body, ≥ 45 large text and UI. APCA's own readability guidance puts fluent body text at Lc 75 and preferred at Lc 90; treat 60 as the floor, not the goal.
- On screenshot: nothing; read the `palette.mjs` contrast table and `checks.mjs` output.
- Fails when: APCA is used to justify a WCAG failure. WCAG is the compliance bar; APCA refines inside it.

### Colour-blind safe pairs
- What: about 8% of men have some red-green deficiency (protan or deutan); tritan is rare. Pairs that keep lightness difference survive; pairs that rely on red versus green do not.
- Fits when: any chart, status, map or category colouring.
- In code: safe pairings: blue and orange (OKLCH about 265 and 55); dark blue and yellow (265 and 100); purple and teal green at different L (320 and 175). Unsafe: red and green at similar L; green and brown; blue and purple at similar L (indistinguishable for many deutans). The Okabe-Ito set is a tested eight-colour palette.
- On screenshot: run the screenshot through a deuteranopia simulation (Chrome DevTools Rendering panel) and confirm every distinction survives.
- Fails when: a legend needs the colour to decode anything.

### Never colour alone for meaning
- What: WCAG 1.4.1. Any meaning carried by colour is also carried by text, shape, icon, position or weight.
- Fits when: always.
- In code: error states get an icon and a message; links in body text get an underline; chart series get labels or patterns.
- On screenshot: desaturate the screenshot (`filter: grayscale(1)` in DevTools) and check that every distinction is still readable.
- Fails when: required fields are "the red ones", or the active tab differs only by colour.

## Category baselines

These show what each category conventionally looks like so the skill can depart from it. A baseline is never used as-is. The concept derives the palette, and DESIGN.md `## Baseline departures` records what changed and why. Stage 1 reads this table only; Stage 3 decides the departure.

| Category | background | text | primary | accent |
|---|---|---|---|---|
| Editorial | #F5F0E8 | #1A1A1A | #2F4F3E | #C8401E |
| Luxury | #0E0E0C | #E8E2D4 | #E8E2D4 | #B8975A |
| Fintech | #F7F5F0 | #0B1F3A | #0B1F3A | #C6F24E |
| Wellness | #F2EEE6 | #22392E | #A8B5A0 | #C9785C |
| Medical | #F4F8F9 | #102027 | #0F4C5C | #FB8B6E |
| Restaurant | #FFF4E0 | #23201C | #D9381E | #4A5A2A |
| Developer tools | #0A0A0A | #EDEDED | #EDEDED | #FF4F00 |
| Fashion and beauty | #FAF6F0 | #111111 | #5A1A2B | #EBD4CB |
| Architecture and real estate | #D9D6D0 | #2B2B2B | #2B2B2B | #A67C37 |
| Eco and organic | #EDE6D6 | #1F1F1A | #3B5D3A | #8C5A2B |
| Kids and playful | #FFF8EC | #1B1B3A | #3A86FF | #FFD23F, #FF5D8F |
| Brutalist | #FFFFFF | #000000 | #000000 | #0000FF |
| Legal and professional | #F3F1EC | #1C1F26 | #1F3A34 | #9C6B3E |
| Education | #FBF7EE | #1D2433 | #2B4C9B | #F2B33D |
| Nonprofit | #F6F2EA | #1E1B18 | #D1462F | #1F5F5B |
| Travel and hospitality | #F4EDE1 | #17302E | #0E6F6B | #E8833A |
| Fitness and sport | #0F0F0F | #F2F2F2 | #E6FF3F | #FF3D2E |
| Music and entertainment | #121016 | #F1ECE4 | #FF2E63 | #F9C80E |
| Automotive and industrial | #E7E7E4 | #151515 | #151515 | #E10600 |
| Coffee and craft goods | #EEE5D8 | #2A1D14 | #6B3F23 | #D98E32 |
| Science and research | #F2F0EB | #141414 | #141414 | #3D5AFE |
| Jewellery | #F7F3EF | #1B1A1F | #3A2E5C | #C2A36B |
| Agriculture and farm | #F1EBDD | #232A1C | #556B2F | #C4572E |
| Creative studio | #EDEDED | #0B0B0B | #0B0B0B | #FF5A1F |
| Public service | #FFFFFF | #0B0C0C | #1D4F91 | #FFDD00 |
| Pet care | #FFF6E9 | #2B2118 | #2F7F6F | #F2A541 |

All 26 rows pass body contrast for text on background (lowest: Architecture 9.76:1, Lc 77). Accent-on-background fails the 3:1 UI bar in 13 rows (Fintech, Wellness, Medical, Fashion, Architecture, Kids, Education, Travel, Coffee, Jewellery, Creative studio, Public service, Pet care): those accents are fills behind dark text, not text or icon colours.

Cream slop rule, checked against `references/slop-rules.yaml` on 2026-12-13:
- The `cream` regex `#(?![fF]{6}\b)[fF][0-9a-fA-F][eEfF][0-9a-fA-F][b-fB-F][0-9a-fA-F]\b` matches 6-digit hex grounds that start with `F`, have `E` or `F` in the third place and `B` to `F` in the fifth, and are not pure white (pure white is the `pure-white` rule's business).
- Run over the 26 baseline rows it matches these grounds: Editorial, Fintech, Wellness, Medical, Restaurant, Fashion, Kids, Legal, Education, Nonprofit, Travel, Science, Jewellery, Agriculture, Pet care.
- Run over the era palettes below it matches: Bauhaus, Mid-century, Risograph, Newspaper, Scandinavian, Mediterranean, Nautical, Solarpunk.
- Using any of those grounds needs a `## Slop waivers` line `- cream: <concept reason>` (cream is one of the few `waivable: true` rules) or a changed ground: cool the hue past 110, drop C under 0.01, or lower L under 93 so it reads as paper or stone and the hex falls outside the pattern.

## Movement and era palettes

Four role colours per palette, chosen to be historically defensible, run through `scripts/palette.mjs --format json` on 2026-12-13. WCAG and Lc are text on surface. None of these trip a colour slop regex as written; the flags below are by judgement against the rule intent and bind as if they had matched.

| Palette | surface | text | primary | accent | text/surface WCAG | Lc | note |
|---|---|---|---|---|---|---|---|
| Bauhaus primaries | #F2EFE6 | #1A1A1A | #D02B1F | #F2C318 | 15.14:1 | 94.8 | Yellow on off-white is 1.45:1: fill only, never text. Blue #1F4AA8 as secondary. Three primaries at equal weight trip `rainbow` intent. |
| De Stijl | #FFFFFF | #111111 | #E3202B | #0F4FA8 | 18.88:1 | 105.4 | Pure white ground is faithful and trips `pure-white` above threshold (yellow, not waivable): stay under threshold 5 or use a #F7F7F4 ground. Yellow #F9D616 fill only. |
| Art Deco | #0B1A24 | #E9DCC0 | #C9A14A | #1E6F6A | 13.02:1 | -84.8 | Jade accent on the dark ground is 2.98:1, Lc -21: use it as a fill with ivory text, not as line or text. Gold needs dark text (8.13:1). |
| Art Nouveau | #EDE4CF | #2E2A1F | #5E7A4A | #B0703E | 11.31:1 | 85.5 | Olive and ochre pass UI 3:1. Mauve #7B5E7B as a third hue at low area. |
| Mid-century modern | #F3E9D2 | #2B2A28 | #E07A2F | #2E7A78 | 11.88:1 | 88.5 | Burnt orange fails APCA for text on it (Lc 43 either polarity): fills under short labels only. Mustard #D6A419 fill only. Ground is cream by eye. |
| Memphis | #FFFFFF | #111111 | #FF4FA3 | #19B6B8 | 18.88:1 | 105.4 | Turquoise accent 2.49:1 as UI; text on pink Lc 47. Both are shape colours, not text. Multi-hue by nature: `rainbow` intent (red, not waivable): shift the hues so no more than two saturated hues sit on one surface. |
| Psychedelic 60s | #2B0A3D | #FFE94D | #FF4D00 | #FF3F8E | 14.02:1 | -90.8 | Orange on purple is Lc -41: large shapes only. Purple ground plus saturated hues trips `purple-black` (red, not waivable) and `neon` intent. Shift the hues: warm the ground to an aubergine-brown or a deep red, keep the vibration between two hues only. |
| 70s earth tones | #E8DCC2 | #3A2A1E | #A0522D | #6B7A2A | 10.10:1 | 80.3 | All four pass. Harvest gold #D9A441 as fill. Safest era palette here. |
| 80s neon | #0B0B14 | #F4F4FF | #FF2DAA | #00F0FF | 17.94:1 | -101.0 | Faithful version has magenta and cyan text on black; magenta text on black is Lc 44 and fails. Fix: neon as accent only on the dark ground, body text near-white. `neon` intent (yellow, not waivable): accent-only, under threshold. |
| Y2K chrome | #E6E9EE | #14161A | #4C5A6B | #2F7BFF | 14.88:1 | 91.7 | Chrome is a gradient idea; keep it as a metal ramp in neighbouring hues (silver to steel), never violet to cyan (`harsh-gradients`). Blue passes 3.2:1 UI. |
| Vaporwave | #1B1035 | #F7E8FF | #FF71CE | #01CDFE | 15.31:1 | -95.0 | Indigo ground plus pink and cyan trips `purple-black` (red, not waivable) and `neon` intent; magenta #B967FF would also trip. Shift the hues: ground to #1A1F2E and one of pink or cyan as accent, not both. |
| Risograph inks | #F4EFE4 | #1E1E1E | #FF48B0 | #0078BF | 14.54:1 | 94.3 | Real Riso ink values (Fluorescent Pink, Blue). Dark text on pink is Lc 45: pink is a fill under headlines at large size, not body. Surface `risograph` pairs with this. |
| Newspaper | #F1ECE1 | #141414 | #141414 | #B9271C | 15.64:1 | 94.0 | All pass. Accent red is the masthead only. |
| Terminal phosphor | #0B0F0A | #33FF33 | #33FF33 | #FFB000 | 14.25:1 | -86.6 | Passes contrast but green text at full chroma is `neon` intent and tires eyes: use P1 green at C 0.18, L 80 for body (#5BE05B region) and keep #33FF33 for the cursor and prompt. |
| Japandi | #EFEAE2 | #2E2B27 | #8B7E6A | #5C6B5A | 11.76:1 | 88.6 | Greige primary carries text at 3.64:1 only: large labels or fills. Sage passes UI. |
| Scandinavian | #F6F4F0 | #2A2A2A | #6E8CA0 | #C9B79C | 13.07:1 | 94.6 | Oak accent 1.78:1 on the ground: material fill only. Dusty blue 3.25:1 for text: large only. |
| Mediterranean | #F7F1E3 | #1F2A44 | #1F5FA8 | #C8643C | 12.66:1 | 92.8 | All pass; terracotta is 3.49:1 as UI, so icons yes, small text no. |
| Desert | #EFE3D0 | #3B2E25 | #B5593A | #6E8B74 | 10.33:1 | 83.6 | Sage accent 2.95:1 just fails UI; darken to L 55 (#5F7C65) or use as fill. |
| Nautical | #F4F1EA | #0F2239 | #0F2239 | #C8322B | 14.23:1 | 94.7 | All pass. Brass #C9A24D as a third colour at low area. |
| Botanical | #EEF0E6 | #1F2A1C | #2F5D3A | #C86B4A | 12.97:1 | 92.2 | All pass. Clay accent 3.22:1 as UI. |
| Dark academia | #1E1A17 | #E6DCC8 | #7A2E2E | #B08D57 | 12.70:1 | -84.5 | Brass on the dark ground is Lc -42.5: lines and small marks fail APCA; use at 2px plus or as fill. Oxblood passes with light text (6.8:1). |
| Solarpunk | #F3F0E4 | #1F3324 | #2E7D4F | #E9A23B | 11.81:1 | 90.9 | Sun gold 1.90:1 on the ground: fill under dark text only. Green passes. |

General pattern: every era palette passes body text once text is a near-black or near-white; the failures are always the signature hue asked to carry text or thin lines. The fix is the same each time: signature hue as fill or large shape, body text in the tinted neutral, and the fill's `text-on-<role>` from `palette.mjs`.

## Rules
- No pure white (#FFFFFF) with pure black (#000000) except in brutalist work; tint both (C 0.004 to 0.02) and keep text at L 15 to 25 or 85 to 93.
- Accent on under 10% of the page area; count instances above the fold, three is the ceiling.
- Light accents (L above 70) are fills behind dark text only; they never carry text or icons on a light ground.
- Derive hover, active, border and muted shades in OKLCH via `palette.mjs`; never hand-pick a hex for a state.
- Break the category default on purpose and write the departure in DESIGN.md `## Baseline departures`; a baseline used unchanged is a category test failure.
- Run `palette.mjs --strict` before Stage 4 ends; a text/surface fail stops the build.
- Gradients interpolate `in oklch` between hues under 60 degrees apart; no conic, no hue-rotate, no blur behind content.
- Dark mode is a second palette with its own `palette.mjs` run, never an inversion.
- State colours take the palette's chroma level; the accent is never red or green when the site has forms.
- Every meaning carried by colour is also carried by text, shape or position.
