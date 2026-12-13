# DESIGN.md: Vellum One

## Brief
Purpose and primary action: open the placeholder mailto from a 48px "Notify me when pre-orders open" button in the first viewport and again at the end. No form, nothing collected.
Audience: people who read Apple, Teenage Engineering and Nothing product pages on a phone; they expect a cinematic scroll, big type and product renders that look like a product.
Assets: none supplied. The product is a design example. Name, specifications, colours and availability are illustrative and the footer says so in one sentence. No reviews, awards, press logos, user counts, percentages or speed claims.
Feeling to leave: the object is the hero; the page is dark, precise and still, and the headphones turn and come apart in your hands as you scroll.
Avoid: glass panels, glows, orbs, gradient text, bento grids, three feature cards, pricing tiers, em dashes, Inter, Instrument Serif, purple on black, stock photography.
Category conventions observed: near-black ground, pinned product scene, large claims, two-column spec table, one colourway reveal.
- Assumed: studio name "Vellum Audio", product "Vellum One", colourways "Graphite" and "Sand" (illustrative)
- Assumed: notify address notify@example.com (placeholder)

## Site facts
- Signup or payment: no
- Async data: no
- Product with UI: no
- Mode: full
- Attended: no

## Panel record
Directed build, no pitch panel: the concept was set by the user as an Apple-grade tech showcase; blind review only.
Director of record: 08-creative-technologist (the signature element is a thing that works, with a still fallback and a budget).

## Concept
The object, taken apart in your hands. A single Three.js model of the headphones, built from primitives, pinned behind the page. Scroll turns it, separates headband, driver and cushion along their own axes with hairline leaders to three labels, tints it from Graphite to Sand, then puts it back together above the button.

## Divergence axes
Rolled: none (directed build, axes set by the brief; no seed)
- Type personality: neo-grotesque (one variable grotesque at wall size and body size; the object carries the character, not the letters)
- Layout structure: full-bleed (the scene fills every viewport; copy sits in one corner of it)
- Colour logic: dark-ground (near-black with a cool cast, one copper accent on the button and one footer line)
- Graphics approach: 3d (depth is the content: a product with a headband, two cups, a driver, a cushion)
- Surface style: flat (no panels, no glass, no shadows on static elements; the only depth is rendered lighting)
- Motion character: scroll-narrative (one scrubbed timeline across pinned sections)
Constraints kept: no cards; monochrome plus one accent; every number tabular.

## Type
- Display: Geist (neo-grotesque)
- Body: Geist (neo-grotesque)
- Mono: none
- Scale ratio: 1.333
Scale (node scripts/type_scale.mjs --ratio 1.333 --format css, pasted):
:root {
  /* --step--2: 9px at 390px viewport to 9px at 1440px */
  --step--2: 0.563rem;
  /* --step--1: 12px at 390px viewport to 12px at 1440px */
  --step--1: 0.75rem;
  /* --step-0: 16px at 390px viewport to 16px at 1440px */
  --step-0: 1rem;
  /* --step-1: 20.26px at 390px viewport to 21.33px at 1440px */
  --step-1: clamp(1.266rem, 1.241rem + 0.102vw, 1.333rem);
  /* --step-2: 25.64px at 390px viewport to 28.43px at 1440px */
  --step-2: clamp(1.603rem, 1.538rem + 0.266vw, 1.777rem);
  /* --step-3: 32.47px at 390px viewport to 37.9px at 1440px */
  --step-3: clamp(2.029rem, 1.903rem + 0.517vw, 2.369rem);
  /* --step-4: 41.1px at 390px viewport to 50.52px at 1440px */
  --step-4: clamp(2.569rem, 2.35rem + 0.897vw, 3.158rem);
  /* --step-5: 52.03px at 390px viewport to 67.34px at 1440px */
  --step-5: clamp(3.252rem, 2.896rem + 1.458vw, 4.209rem);
  /* --step-6: 65.88px at 390px viewport to 89.76px at 1440px */
  --step-6: clamp(4.117rem, 3.563rem + 2.274vw, 5.61rem);
  --leading-tight: 1.1;
  --leading-body: 1.5;
  --leading-loose: 1.7;
  --measure: 65ch;
}
Two wall sizes sit above the scale and are declared in CSS: h1 clamp(3.6rem, 1.5rem + 11vw, 9.5rem) and the colourway names clamp(3.8rem, 1rem + 13vw, 11rem), both weight 500, tracking -0.045em and -0.05em. Minimum rendered size 16px; step--2 and step--1 are unused. Numbers in the spec table use font-variant-numeric: tabular-nums.

## Colour
| role | oklch | hex |
|---|---|---|
| surface | oklch(15.5% 0.011 268.0) | #0a0c11 |
| text | oklch(94.9% 0.004 271.4) | #edeef1 |
| primary | oklch(72.0% 0.115 54.7) | #dc905b |
| accent | oklch(72.0% 0.115 54.7) | #dc905b |
| surface-hover | oklch(21.5% 0.011 268.0) | #17191f |
| surface-active | oklch(25.5% 0.011 268.0) | #202328 |
| surface-border | oklch(30.0% 0.003 268.0) | #2d2e2f |
| surface-muted | oklch(15.5% 0.004 268.0) | #0b0c0e |
| text-on-surface | oklch(94.9% 0.006 268.0) | #eceef2 |
| text-hover | oklch(88.9% 0.004 271.4) | #d9dadd |
| text-active | oklch(84.9% 0.004 271.4) | #cccdd0 |
| text-border | oklch(30.0% 0.001 269.7) | #2d2e2e |
| text-muted | oklch(67.1% 0.002 271.4) | #959596 |
| text-on-text | oklch(15.0% 0.010 271.4) | #0a0b0f |
| primary-hover | oklch(66.0% 0.115 54.7) | #c87e49 |
| primary-active | oklch(62.0% 0.115 54.7) | #bb713c |
| primary-border | oklch(30.0% 0.029 -18.7) | #382832 |
| primary-muted | oklch(52.2% 0.046 54.7) | #7f6350 |
| text-on-primary | oklch(15.0% 0.010 54.7) | #0f0a07 |
| accent-hover | oklch(66.0% 0.115 54.7) | #c87e49 |
| accent-active | oklch(62.0% 0.115 54.7) | #bb713c |
| accent-border | oklch(30.0% 0.029 -18.7) | #382832 |
| accent-muted | oklch(52.2% 0.046 54.7) | #7f6350 |
| text-on-accent | oklch(15.0% 0.010 54.7) | #0f0a07 |

Contrast (palette.mjs --strict, exit 0):
| pair | level | WCAG ratio | WCAG | APCA Lc | APCA |
|---|---|---|---|---|---|
| text/surface | body | 16.86:1 | pass | -96.5 | pass |
| text/primary | body | 2.21:1 | fail | -44.0 | not used as a text pair |
| accent/surface | ui | 7.62:1 | pass | -51.7 | pass |
| text-on-primary/primary | body | 7.67:1 | pass | 53.8 | button label at 16px weight 500, WCAG AAA |
| text-on-accent/accent | body | 7.67:1 | pass | 53.8 | same pair as above |
| muted-text/surface | body | 6.56:1 | pass | -45.1 | muted copy at 16px and above only |
Primary and accent are one colour, copper, by decision: the button and the footer disclaimer line share it, nothing else is coloured. In CSS: --surface, --surface-2 (surface-hover, unused as fill), --border (surface-border), --text, --muted (text-muted), --primary, --primary-hover, --on-primary. 3D material colours (graphite #4b4f58, #2a2c33, #9a9ea8; sand #bcab8f, #d9cdb6, #e6dcc8) are scene materials under studio lighting, not page tokens.

## Spacing and radius
Spacing (six steps on a 4px base, 4/8/16/24/40/64 at 390 growing to 6/12/24/36/64/112 at 1440, layout.md scheme):
--space-1: clamp(0.25rem, 0.2143rem + 0.1905vw, 0.375rem)
--space-2: clamp(0.5rem, 0.4286rem + 0.381vw, 0.75rem)
--space-3: clamp(1rem, 0.8571rem + 0.7619vw, 1.5rem)
--space-4: clamp(1.5rem, 1.2857rem + 1.1429vw, 2.25rem)
--space-5: clamp(2.5rem, 2.0714rem + 2.1905vw, 4rem)
--space-6: clamp(4rem, 3.1429rem + 4.5714vw, 7rem)
Gutter: --gutter: clamp(1.25rem, 4vw, 4.5rem).
Radius: --radius-0: 0 (table, sections, labels, hairlines); --radius-1: 6px (focus ring corners only); --radius-pill: 999px (the two Notify buttons and the skip link). Nothing else.

## Shadows
Policy: none on static elements. The only shadow on the page is the rendered contact shadow under the headphones (Three.js ShadowMaterial on a catcher plane, VSM soft shadow from the key light), which is lighting, not CSS.

## Motion
- Character: scroll-narrative
- Moment: one GSAP ScrollTrigger scrub (0.5 s lag, ease none) over the pinned Three.js scene, keyframed per section on a state object that drives only rig rotation and position, camera z, part offsets and material colour. Hero (top top to bottom top): camera z 7.3 to 6.5. Turn (190svh): rotation y -0.30 to pi-0.32, rig x 0 to 0.95, claim one to claim two cross-fade (autoAlpha) between 35% and 55% of the section. Exploded (210svh): rotation y to 2pi-0.58 and tilt 0.16 while headband lifts 0.72, shells move out 0.5 and cushions move in 0.42 along the cup axis over the first 42%; three labels fade in from 20% with 0.05 stagger and out at 62%; parts reassemble from 70% to 100%; hairline leaders are redrawn from the label to the projected part each frame. Colourway (180svh): material colour lerps Graphite to Sand, "Graphite" cross-fades to "Sand" between 35% and 58%. Final (top bottom to top top): rotation to 2pi, camera z 6.1, colour back to Graphite.
- Budget: button and nav background-colour and colour transitions, 160 ms --ease-out, hover only; focus ring static; nothing else moves
- Reduced motion: matchMedia('(prefers-reduced-motion: reduce)') skips GSAP, adds html.static, the canvas becomes absolute in the hero only and renders the hero frame once (re-rendered on resize); all CSS transitions sit inside @media (prefers-reduced-motion: no-preference); claims, colour names and labels are static text in flow; leaders hidden
- Waivers needed: scroll-fade

## Graphics language
One rendered object: the headphones, built from Three.js primitives (TubeGeometry headband on a CatmullRom arc, TubeGeometry knit pad on the crown, CapsuleGeometry yokes with SphereGeometry hinges, LatheGeometry cup shells with a bevelled rim, TorusGeometry trim ring, CylinderGeometry driver disc with a torus ring, TorusGeometry cushions flattened to 0.6 along the axis). MeshPhysicalMaterial throughout: anodised metal (metalness 0.92, roughness 0.42, clearcoat 0.25), polished trim (metalness 1, roughness 0.22), fabric (roughness 0.95, sheen 0.6). Three-point lighting: warm key with VSM shadow, cool fill, hard white rim; RoomEnvironment PMREM at intensity 0.55; ACES tone mapping, exposure 1.15; shadow catcher plane.
Leader lines: 1px hairlines in text-muted from label to part, copper 3px dot at the part end, inline SVG overlay. Labels are plain text with no rule or border.
Fallback: inline SVG silhouette of the headphones in the hero (headband path, two cups, contact ellipse) shown when WebGL is unavailable or JavaScript is off.
No icons, no photography, no textures, no gradients in CSS.

## Surface style
flat (surface-styles.md). One near-black ground, 1px rule lines in surface-border for the table and footer, no panels, no glass, no section backgrounds except the opaque specs section that covers the scene.

## Layout structure
- Hero: interactive
- Nav: top-bar
- Features: annotated-image
- Footer: minimal-line
- Grid: full-bleed sticky scene with a single text column in one corner per section (bottom-left at 390, left-centre at 900 and above); hero deck and button on a two-column row at 900 and above; labels in a 22rem right column at 900 and above, stacked bottom-left at 390; spec table two columns, 34% term width, max 64rem
- Sections: hero → turn → exploded view → colourway → specifications → back together → footer

## Signature element
The pinned product scene. A position: sticky 100svh stage holds one canvas; the six sections scroll over it with margin-top -100svh. One state object (rotY, rotX, posX, posY, camZ, explode, colour) is tweened by GSAP fromTo keyframes with explicit from values and immediateRender false, one per section, so scrub ranges never overlap and a mid-page load lands on the right frame. The render loop renders only when the state is dirty, pauses when main leaves the viewport (ScrollTrigger onToggle) and when the tab is hidden (visibilitychange). Pixel ratio capped at 2. Portrait viewports move the rig up 0.85 units, pull the camera back by 0.86/aspect and shrink the explode distances to 0.75 so the whole object fits above the copy at 390. Budget: three.module.js and RoomEnvironment plus GSAP core and ScrollTrigger from CDN, page itself under 40 KB; first frame rendered on module load; main thread work per frame is one render call. Visible at 390 as the upper half of every section.

## Tools
- Three.js 0.187.0 (importmap, jsdelivr): the headphones as a scene graph of primitives with physical materials and studio lighting (depth is the content, the object is the hero)
- RoomEnvironment addon (three/addons): neutral PMREM environment so anodised metal has something to reflect (matte metal without an environment reads as grey plastic)
- GSAP 3.13.0 core plus ScrollTrigger (jsdelivr UMD): scrubbed keyframes on the scene state and the three cross-fades (the one choreographed moment)
- Geist variable via Google Fonts: one neo-grotesque with a weight axis for wall-size titles at 500 and body at 400 (the type steps back behind the object)
- Plain CSS custom properties: tokens, sticky stage, grid (a single page, no build step)
Rejected: Inter: the type system must not be the default; Instrument Serif: no serif voice on a hardware page; Tailwind: nine tokens need no utility layer; Lenis or smooth scroll: scrub smoothing already lags 0.5 s, a second easing fights it; Framer Motion or React: no component tree, one timeline; a glTF model: no model was supplied and primitives make the exploded view honest; IntersectionObserver: ScrollTrigger onToggle already knows when main is on screen; dot grid, noise or glow: no reason in the object.

## Baseline departures
Baseline (Developer-tools, color.md §baselines): surface #0A0A0A, text #EDEDED, primary #EDEDED, accent #FF4F00.
- surface: baseline #0A0A0A → oklch(15.5% 0.011 268.0) #0a0c11 (near-black with a cool cast, not neutral black; the studio backdrop)
- text: baseline #EDEDED → oklch(94.9% 0.004 271.4) #edeef1 (off-white with the same cool cast as the ground, so text and surface read as one material under one light)
- primary: baseline #EDEDED → oklch(72.0% 0.115 54.7) #dc905b (copper button; the white-on-black ghost button is the category default)
- accent: baseline #FF4F00 → oklch(72.0% 0.115 54.7) #dc905b (the orange is a developer-tools tell; copper is the metal in the hinge trim)
- hero: baseline type-only or terminal → interactive (a rendered product, not a code window)
- features: baseline three cards → annotated-image (three labels on the exploded object)
- footer: baseline sitemap → minimal-line (one disclaimer sentence and a mailto)
Similarity: no sibling DESIGN.md in this evaluation set; similarity.mjs not run.

## Copy voice
- Concept noun: the object in your hands (the studio speaking in the first person plural, present tense, short declaratives, one claim per sentence, numbers as digits with a space before the unit: 40 mm, 32 h, 312 g)
- Adjectives: precise, plain, matte
- Banned: quiet, real, seamless, immersive, premium, revolutionary, any "it's not X, it's Y", any percentage, any "x faster", any user count, em dashes

## Placeholders
- [PLACEHOLDER: notify@example.com, replace with the studio's notification address] at the two Notify buttons, the nav link and the footer mailto
- [PLACEHOLDER: stand-in visual, replace with studio photography or a supplied glTF of the production unit if the studio provides one] at the Three.js primitive model and the SVG fallback silhouette in the hero
- [PLACEHOLDER: price and pre-order date, not shown; add to the hero deck when the studio confirms them] at the hero deck and the final section
- [PLACEHOLDER: specification figures are illustrative targets, replace with measured values] at the specifications table

## Slop waivers
- scroll-fade: the scrubbed scene is the one choreographed moment; no section fades

## Review log
| round | date | lint | checks | mean | min | vetoes | tests | ship |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | 0 red, 0 yellow, 1 waived | axe 0, contrast 0, html 0, links 0 | n/a | n/a | 0 | blind review pending | no |
