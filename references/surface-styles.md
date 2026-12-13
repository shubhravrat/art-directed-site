# Surface styles
Stage: 3 Art director. Read for: choosing the one surface treatment a site gets, what it costs in accessibility, and which slop rule it collides with.

Rules before the catalogue:
- One surface style per site. The `id:` line of the chosen item goes into `DESIGN.md ## Surface style` and is the value `roll_axes.mjs` and `similarity.mjs` compare. Mixing two styles reads as indecision, not range.
- Apply the style to a few elements, not every surface. A style is a signature on the hero, the primary control, and one or two containers. Body text, tables, forms and legal pages stay plain. Styles that touch everything produce the `card-everything` and `soft-radius` patterns the lint flags.
- Glassmorphism, liquid glass, aurora and gradient mesh, and grainy gradient are opt-in only when the concept calls for them (layered content, a brand built on translucency, a print or analogue subject). Each needs a `## Slop waivers` line in DESIGN.md with a stated reason, because slop rules `liquid-glass` (backdrop-filter), `hero-glow` (large blurs), and `dither` (noise textures) match their implementation. `hero-glow` and `radial-orbs` are red and not waivable, so aurora must be built without blurred blobs behind content.
- Every style has an accessibility cost; it is named per item and summarised in the closing table. Contrast is measured on the rendered result (text over the translucent, textured, or gradient surface), not on the token.
- Class names and comments matter to the lint: `\bglass\b`, `\bbento\b`, `\bdither`, `\borb\b` in code match red or yellow rules. Name classes by role (`.panel`, `.lead-block`), not by style.

## Catalogue

### Skeuomorphism
- id: skeuomorphic
- What: Interfaces imitating physical materials: leather, brushed metal, stitched edges, real-world knobs and switches with lighting from one source.
- Fits when: The product is a physical instrument (audio, camera, watch) or the concept is nostalgia for a specific object. Rare.
- In code: Layered `box-shadow` (inset highlights, outer drop), `linear-gradient` for bevels, one hand-drawn or photographed texture per material. Light source fixed at top-left for every element.
- On screenshot: Objects look touchable; highlights agree on where the light is.
- Fails when: Textures are stock tiles, the light direction varies, or body text sits on a texture (contrast drops below 4.5:1).

### Modern soft skeuomorphism
- id: soft-skeuomorphic
- What: Physical cues reduced to one or two: a slight bevel, a real shadow under a floating control, a tactile button face. No textures.
- Fits when: Hardware companion sites, tools whose controls should feel pressable, calm product UIs.
- In code: Two-layer shadows only on elements that float (`0 1px 2px rgb(0 0 0 / .2), 0 8px 24px rgb(0 0 0 / .08)`), `inset 0 1px 0 rgb(255 255 255 / .4)` on button faces, radii from a scale tied to element size.
- On screenshot: Controls read as raised; sections do not.
- Fails when: Shadows land on static sections (`drop-shadows`, threshold 4) or every container gets the same radius (`soft-radius`).

### Flat
- id: flat
- What: No simulated depth. Hierarchy from colour, size, weight, and space alone. Edges are hard; fills are solid.
- Fits when: Most sites. The default to beat.
- In code: `box-shadow: none; border-radius: 0 or one small value;` separation by `border: 1px solid` or background change; focus by outline, not glow.
- On screenshot: Planes of solid colour, crisp type, no gradients.
- Fails when: Flat with no hierarchy: every element the same weight so nothing leads. Flat still needs a scale.

### Semi-flat and Material
- id: semi-flat
- What: Flat surfaces with a disciplined elevation system: a few named shadow levels that mean something (resting, raised, overlay). Google's Material Design 1 to 3 formalised this.
- Fits when: Application UIs, dashboards, anything with menus, dialogs and sheets that must read as layered.
- In code: Three to five elevation tokens, each a shadow pair; shadow level changes only on state (pressed, dragged, open). Surface tint rises with elevation in dark mode instead of shadow.
- On screenshot: Overlays visibly float above the page; resting content does not.
- Fails when: Elevation is decorative (cards at level 2 for no reason), or Material components are used unmodified so the site looks like an Android settings screen.

### Material You dynamic colour
- id: material-you
- What: Material 3's scheme generation: one seed colour produces tonal palettes, and roles (primary, on-primary, surface-container) are assigned from tonal steps.
- Fits when: Products with user-chosen themes, apps that must harmonise with device colour, or a site derived from one image's colour.
- In code: Generate tonal scales from the seed (`palette.mjs` produces 11 steps per role); map roles to steps; never hand-pick a hex outside the scale. Surface containers are near-neutral tints of the seed.
- On screenshot: Every colour is visibly a relative of one hue; no foreign accent.
- Fails when: The seed is violet and the ground is near-black (`purple-black`), or the scheme is applied to a marketing site where fixed brand colour would be clearer.

### Fluent acrylic
- id: fluent-acrylic
- What: Microsoft Fluent's translucent material: blur plus a luminosity tint plus a fine noise layer, used on sidebars and flyouts over the desktop.
- Fits when: A Windows-adjacent product, or an app shell whose panels sit over live content (maps, canvases).
- In code: `backdrop-filter: blur(30px) saturate(125%)` plus a tint layer at 60 to 80 percent opacity. Matches `liquid-glass` (red, waivable) and, if noise is added, `dither` (yellow, waivable). Needs a waiver stating what content sits beneath.
- On screenshot: Panels show a soft impression of what is behind them.
- Fails when: Nothing is behind the panel but a flat colour. Blur over flat colour is the exact pattern the rule exists for.

### Neumorphism
- id: neumorphic
- What: Elements extruded from a single-colour ground using a light shadow on one side and a dark shadow on the other. Everything is the same hue as the background.
- Fits when: A one-screen gadget UI, a concept demo, a very controlled palette. Almost never a content site.
- In code: `box-shadow: -6px -6px 12px rgb(255 255 255 / .8), 6px 6px 12px rgb(0 0 0 / .15)` on a mid-light ground; pressed state inverts to `inset`.
- On screenshot: Soft pillows rising from one colour.
- Fails when: Contrast. Element edges and disabled states fall below 3:1 against the ground; text on the same hue struggles for 4.5:1. Matches `drop-shadows` and `soft-radius` quickly.

### Glassmorphism
- id: glassmorphic
- What: Frosted translucent panels: background blur, a semi-transparent white or dark fill, a 1px light border, over a colourful or photographic backdrop.
- Fits when: Panels float over layered imagery that must remain visible (a map, a video, a product photo).
- In code: `backdrop-filter: blur(12px); background: rgb(255 255 255 / .35); border: 1px solid rgb(255 255 255 / .5);` Matches `liquid-glass` (red, waivable). Waiver must name the content under the glass. Provide an opaque fallback with `@supports not (backdrop-filter: blur(1px))`.
- On screenshot: The backdrop reads through the panel; text on the panel still measures 4.5:1 at its worst position.
- Fails when: The panel sits over a flat gradient or blurred blobs (`hero-glow`, `radial-orbs`, both red, not waivable). Then it is the 2021 template.

### Liquid glass
- id: liquid-glass
- What: Apple's 2025 material: translucent, refractive, specular highlights that respond to motion and content, with lensing at edges.
- Fits when: An Apple-platform companion, or a product whose concept is literally optics. Needs motion to make sense; static approximations look like glassmorphism with a highlight.
- In code: Layered `backdrop-filter`, SVG `feDisplacementMap` for edge refraction, a specular `linear-gradient` that moves with pointer or scroll. Matches `liquid-glass` (red, waivable) and `dither` if turbulence is used. Load the `apple-ui` skill for its token values if the concept is Apple-like; the waiver is still required.
- On screenshot: Edges bend the content behind them; highlights sit on the top edge.
- Fails when: Reduced-motion users get a static blur with no refraction (that is glassmorphism), or any text sits inside the material. Text goes beside glass, not on it.

### Claymorphism
- id: claymorphic
- What: Puffy, rounded, pastel 3D shapes with an inner shadow and a soft outer shadow, like modelling clay.
- Fits when: Products for children, playful consumer apps, illustration-led brands.
- In code: `border-radius: 2rem+; box-shadow: inset -8px -8px 16px rgb(0 0 0 / .15), inset 8px 8px 16px rgb(255 255 255 / .6), 0 16px 32px rgb(0 0 0 / .1);` pastel fills.
- On screenshot: Rounded blobs with volume.
- Fails when: Applied to text containers. Trips `soft-radius`, `drop-shadows`, and `pastel` by design and none of the three is waivable; budget it to a few elements so the build stays under the thresholds (soft-radius 8, drop-shadows 4, pastel 4).

### Neo-brutalism
- id: neo-brutalist
- What: Raw structure shown: thick black borders, hard offset shadows, unsmoothed system or grotesque type, saturated flat fills, visible grid lines.
- Fits when: Tools, developer products, zines, agencies that want to signal honesty or speed.
- In code: `border: 3px solid #000; box-shadow: 6px 6px 0 #000; border-radius: 0;` hover moves the element onto its shadow (`translate: 6px 6px; box-shadow: none`). No gradients, no blur.
- On screenshot: Black outlines and hard shadows; the page looks printed with a marker.
- Fails when: Done with pastel fills and rounded corners; that is a different style (claymorphism). Also fails when every block is boxed: brutalism needs open space to make the boxes brutal.

### Anti-design
- id: anti-design
- What: Deliberate violation of convention: clashing type, overlapping elements, default browser styles left in, system blue links, misaligned grids.
- Fits when: Art, music, counter-culture, a studio making a statement. Must be executed with total control to read as intent.
- In code: Mix of unstyled defaults (`font-family: serif`, default `<a>` blue) with one or two extreme choices. Keep semantics and focus order correct; the chaos is visual only.
- On screenshot: Looks wrong on purpose, and consistently wrong.
- Fails when: It is actually careless. Broken contrast, unreadable sizes and missing focus states are not anti-design, they are defects, and `checks.mjs` will fail them.

### Aurora and gradient mesh
- id: aurora
- What: Multi-stop, multi-point colour fields that look like northern lights or a soft mesh, used as a ground or hero backdrop.
- Fits when: A brand built on colour atmosphere (music, wellness, creative tooling), applied to one surface.
- In code: Build it without blur: several `radial-gradient` layers with hard-stop percentages, or an SVG with `<linearGradient>` and `<radialGradient>` fills on overlapping shapes. A spectrum `conic-gradient` is `rainbow` (red). `filter: blur(40px+)` on a blob is `hero-glow` (red); `absolute rounded-full blur` is `radial-orbs` (red). Hue range must stay within roughly 60 degrees or `harsh-gradients` (red) catches it. None of these four rules can be waived, so the build must stay clear of all four; there is no DESIGN.md waiver that saves an aurora.
- On screenshot: One soft colour field, no visible circles, text on it at 4.5:1 in its darkest and lightest zones.
- Fails when: Text sits on the mid-tones where contrast varies by position, or the gradient spans the spectrum.

### Grainy gradient
- id: grainy-gradient
- What: A gradient with a fine noise layer so it reads as printed or photographed rather than digital.
- Fits when: Print, analogue, photography, music subjects; a single hero or poster block.
- In code: `feTurbulence` plus `feColorMatrix` in an SVG filter, or a tiled PNG noise at 3 to 6 percent opacity via `mix-blend-mode: overlay`. Both match `dither` (yellow, waivable). Waiver must say why the subject is print, hardware or retro. Keep the noise element `aria-hidden` and `pointer-events: none`.
- On screenshot: Visible grain at 100 percent zoom, invisible at thumbnail.
- Fails when: Noise sits under body text (legibility drops, especially at small sizes), or on every section.

### Bento
- id: bento
- What: A grid of rounded tiles of different spans, each a self-contained feature summary, after Apple's keynote summary slides.
- Fits when: Almost never as a features section. Acceptable only when every tile holds a real screenshot, chart, or live component and the tile size encodes content weight.
- In code: Explicit `grid-template-areas`; no tile with only an icon and a phrase. The word "bento" in code and `col-span-2` pairs match `bento-grid` (red, waivable). Waiver must list what each tile contains. See layout.md "Modular and mixed-size blocks" for the honest version.
- On screenshot: Tiles differ in content, not only size.
- Fails when: Any tile is icon plus four words. Then the whole section fails the rule.

### Frutiger Aero
- id: frutiger-aero
- What: Mid-2000s optimism: glossy green and blue, water droplets, lens flares, glass buttons, nature photography, rounded sans type (after Frutiger).
- Fits when: A retro concept explicitly about 2004 to 2012, or a product about water, air, or sustainability that wants that era's hope.
- In code: Glossy buttons via two-stop `linear-gradient` with a top highlight; photographic backgrounds; `border-radius` moderate; no backdrop blur needed. Skies and water are photographs, not gradients.
- On screenshot: Glossy, bright, photographic.
- Fails when: It drifts into glassmorphism (blur) or the palette becomes `neon`. Gloss is a highlight, not a glow.

### Y2K chrome
- id: y2k-chrome
- What: Late-1990s futurism: chrome and liquid metal type, lens flare, bevelled buttons, techno grotesques, silver and electric blue.
- Fits when: Music, fashion, nostalgia drops, event identities.
- In code: Chrome text via SVG `<linearGradient>` fill with multiple metallic stops plus a `<feSpecularLighting>` filter; avoid `background-clip: text` (matches `harsh-gradients`, red). Flares are placed SVG, not blurred divs.
- On screenshot: Metallic display type, hard reflections.
- Fails when: Chrome is used on body text or on more than the display line. Metallic fills kill contrast at small sizes.

### Holographic and iridescent
- id: holographic
- What: Angle-dependent rainbow sheen, like a foil sticker or a CD.
- Fits when: Collectibles, music releases, packaging-led brands; one element (a badge, a card, a logo).
- In code: Layered `linear-gradient` with pastel multi-hue stops and `mix-blend-mode: color-dodge`, shifted on pointer position via a custom property. Full-spectrum stops match `rainbow` (red) if they use the Tailwind red-to-blue pattern; `hue-rotate` is red. Keep to a narrow pastel band or use an SVG with explicit stops.
- On screenshot: One element shimmers; the rest of the page is still.
- Fails when: Text is placed on the foil (unmeasurable contrast), or the effect runs on every card.

### Spatial UI
- id: spatial
- What: visionOS-style layered panes with depth, parallax between layers, and materials that react to the environment.
- Fits when: XR products, 3D tools, or a concept about depth. Needs WebGL or heavy CSS 3D to be convincing.
- In code: `perspective` on a stage, `transform: translateZ()` per layer, pointer-driven parallax at small amplitudes (under 8px), translucent panes (`liquid-glass` waiver). `prefers-reduced-motion` freezes parallax.
- On screenshot: Layers with visible depth separation.
- Fails when: Parallax is large enough to cause motion discomfort, or panes blur over nothing.

### Isometric 3D
- id: isometric
- What: Objects drawn at a fixed 30-degree axonometric projection, no perspective, flat shaded faces.
- Fits when: Infrastructure, logistics, architecture, games; explaining systems of connected parts.
- In code: SVG drawn on an isometric grid (faces as polygons with three tones per object: top light, left mid, right dark). CSS approximation: `transform: rotateX(60deg) rotateZ(-45deg)` on a cube built from six faces.
- On screenshot: Blocks on a diagonal grid with consistent light.
- Fails when: Mixed with perspective images, or decorative with no system to explain.

### Line art and outline
- id: line-art
- What: Everything drawn in strokes of one weight: icons, illustrations, dividers, even boxes. No fills or one fill colour.
- Fits when: Technical, editorial, instructional sites; brands that want precision.
- In code: SVG with `fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round;` and `vector-effect: non-scaling-stroke` so weight holds at every size. Icons restroked to the same weight as the type's stems (`lucide-default` requires this).
- On screenshot: One stroke weight everywhere.
- Fails when: Icon stroke is 2px and illustration stroke is 1px, or strokes thin out below 1px at small sizes.

### Duotone
- id: duotone
- What: Imagery and often the whole UI reduced to two colours: one for shadows, one for highlights.
- Fits when: Photography-led sites with mixed-quality photos (duotone unifies them), music, editorial.
- In code: Photos: `filter: grayscale(1) contrast(1.1)` plus a colour layer `mix-blend-mode: multiply` for shadows and `screen` for highlights, or an SVG `feComponentTransfer` with `tableValues` mapping to the two colours. UI uses the same two tokens plus a neutral for text. See graphics.md for the filter.
- On screenshot: Every image shares the same two hues.
- Fails when: Text uses the two image hues and fails contrast; or the two hues are complementary at full saturation (vibrating edges).

### Risograph and print texture
- id: risograph
- What: The look of riso printing: two or three spot inks, slight misregistration, grainy fills, overprint where inks meet.
- Fits when: Zines, cultural events, independent publishers, print-adjacent brands.
- In code: Two or three ink tokens; shapes in `mix-blend-mode: multiply` so overlaps darken; misregistration by `translate: 2px 1px` on one ink layer; grain via `feTurbulence` (matches `dither`, yellow, waivable: the subject is print, which is the rule's own exception).
- On screenshot: Flat ink colours that overlap into a third; soft edges.
- Fails when: Grain is on text, or more than three inks appear.

### Paper cut-out
- id: paper
- What: Layers of flat coloured paper with a real cut edge and a small, directional shadow between layers.
- Fits when: Children's products, storytelling, craft brands, explainers.
- In code: Shapes as SVG paths with slightly irregular edges; between layers one shadow only, `filter: drop-shadow(1px 2px 0 rgb(0 0 0 / .25))` (hard, not blurred). Paper colours are matte: moderate chroma, no pure white.
- On screenshot: Stacked flat shapes with crisp shadows.
- Fails when: Shadows soften into `drop-shadows`, or the layers are gradients.

### Collage and scrapbook
- id: collage
- What: Cut-out photographs, torn edges, tape, handwriting, stamps, mixed type sizes, overlapping at angles.
- Fits when: Culture, fashion, personal sites, campaigns about memory or process.
- In code: Images with `clip-path: polygon()` irregular edges; `rotate()` between -4 and 4 degrees; one handwritten face for annotations only; overlaps via grid cell sharing. Everything positioned, nothing random at runtime.
- On screenshot: Deliberate mess with a visible grid under it.
- Fails when: Body text is rotated or set on an image; or the collage is a single stock PNG.

### Pixel and 8-bit
- id: pixel
- What: Low-resolution raster look: pixel fonts, stepped edges, limited palette, chunky UI.
- Fits when: Games, retro computing, developer tools with a game sensibility.
- In code: `image-rendering: pixelated` on upscaled sprites; a real pixel font at integer multiples of its native size; borders in whole-pixel steps; no anti-aliased radii.
- On screenshot: Hard pixel edges at integer scale.
- Fails when: Pixel type is used for body text below 16px equivalent, or scaled by non-integer factors so pixels blur.

### Blueprint and wireframe
- id: blueprint
- What: Technical drawing: fine lines on a deep blue or white ground, dimension marks, annotations in a mono or small grotesque, construction lines.
- Fits when: Engineering, architecture, hardware, documentation of systems.
- In code: One stroke token; `stroke-dasharray` for construction lines; dimension lines with arrowheads via `<marker>`. Grid shown by alignment or one SVG background drawn once, not `radial-gradient` dots (`dot-grid`, yellow, threshold 0).
- On screenshot: Looks like a drawing sheet with a title block.
- Fails when: The grid background is a dot pattern or the annotation type is too small to pass contrast.

### Terminal and command line
- id: terminal
- What: Monospace everything, a dark or paper ground, prompt-style labels, box-drawing characters for structure.
- Fits when: Developer tools, CLIs, infrastructure. The product itself must be terminal-shaped.
- In code: One mono family; structure with real `<table>` and `<pre>`; recorded sessions via asciinema or a real `<video>`. Never a fake window with three coloured dots (`terminal-window`, red). Do not use the word "terminal" next to window, mock, demo, or frame in code.
- On screenshot: Monospace columns and real output.
- Fails when: The site shows a fake `$ npm install ... done` block, or mono type is used for long body copy (reading speed drops).

### Cyberpunk
- id: cyberpunk
- What: Dark grounds, high-saturation accents (magenta, cyan, acid yellow), glitch artefacts, scanlines, HUD frames.
- Fits when: Games, music, fiction, security products that want menace. One accent, not three.
- In code: Dark ground with one accent at reduced saturation; `text-shadow` glows match `neon` (yellow, threshold 2); magenta-cyan gradients match `harsh-gradients` (red). Glitch via `clip-path` keyframes on hover only. HUD frames as SVG strokes.
- On screenshot: Dark, one hot colour, hard geometry.
- Fails when: Two neon accents plus a gradient; that is the default AI dark mode and the lint will say so.

### Vaporwave
- id: vaporwave
- What: Pink and teal, 1990s Windows chrome, Roman busts, grids receding to a horizon, Japanese text as decoration, sunset gradients.
- Fits when: Music, meme culture, deliberate retro irony.
- In code: Perspective grid as SVG lines (not CSS gradients that match `dot-grid`); sunset as a two-hue `linear-gradient` within 60 degrees (pink to orange); Windows 95 bevels via four-side `border-color`. Japanese text only if it means something and is marked `lang="ja"`.
- On screenshot: Pink-teal, retro chrome, a horizon grid.
- Fails when: The palette goes full pastel spectrum (`pastel`, `rainbow`), or decorative text in another language is gibberish.

### Kinetic typography
- id: kinetic-type
- What: Type is the surface and it moves: words that scale, slide, split, or react to scroll or pointer. Few or no images.
- Fits when: Agencies, type foundries, campaigns, editorial statements. Pair with motion character `kinetic-type` in DESIGN.md.
- In code: Variable fonts with `font-variation-settings` animated on a CSS or GSAP timeline; text split into spans by a script at build time (GSAP SplitText is free since 2025); `prefers-reduced-motion` shows the final state. No `IntersectionObserver` fade-ins (`scroll-fade`); movement must change meaning or form, not opacity.
- On screenshot: Type in a mid-transition state that still reads.
- Fails when: Motion makes text unreadable for more than 300ms, or the moving words are body copy.

### Print
- id: print
- What: Flat ink on paper. No shadows, no gradients, no translucency. Structure from hairline rules, column grids, and type hierarchy; colour as spot ink.
- Fits when: Editorial, documentation, essays, institutions, anything that wants to be read and trusted.
- In code: `box-shadow: none; border-radius: 0;` rules as `border-block: 1px solid`; one or two spot colours; paper ground chosen on purpose (true white, a stated tint, or a dark ground; not the default warm off-white that `cream` flags). Type does the work: see typography.md.
- On screenshot: Looks like a well-set page from a book or newspaper.
- Fails when: It is flat with no typographic hierarchy; print only works when the type system is complete.

## Summary table

| id | accessibility cost | slop rule that applies | default allowed? |
|---|---|---|---|
| skeuomorphic | text on texture loses contrast; decorative detail adds noise for low vision | drop-shadows, soft-radius | yes, rarely fits |
| soft-skeuomorphic | low; shadows must stay on floating elements | drop-shadows, soft-radius | yes |
| flat | low; needs explicit focus styles since no depth cues | pure-white, cream (ground choice) | yes |
| semi-flat | low; elevation must not be the only state cue | drop-shadows, card-everything | yes |
| material-you | generated palettes can land below 4.5:1; measure every role pair | purple-black if seed is violet | yes |
| fluent-acrylic | translucency makes contrast position-dependent | liquid-glass (red, waivable), dither | no, waiver required |
| neumorphic | edges and disabled states under 3:1; same-hue text fails | drop-shadows, soft-radius | yes, discouraged |
| glassmorphic | contrast varies with backdrop; blur costs GPU on low-end devices | liquid-glass (red, waivable) | no, waiver required |
| liquid-glass | as glassmorphic plus motion sensitivity; text never on material | liquid-glass (red, waivable), dither | no, waiver required |
| claymorphic | large radii and pastels reduce edge definition | soft-radius, drop-shadows, pastel | yes, budgeted |
| neo-brutalist | low; saturated fills need measured text contrast | none specific | yes |
| anti-design | high if careless; must still pass axe and contrast | varies | yes, with full control |
| aurora | contrast position-dependent; must avoid blurred blobs entirely | hero-glow (red), radial-orbs (red), harsh-gradients (red), rainbow (red); none waivable, the build must stay clear of all four | no |
| grainy-gradient | noise under text reduces legibility | dither (yellow, waivable) | no, waiver required |
| bento | low per se; the problem is content, not access | bento-grid (red, waivable) | no, waiver required |
| frutiger-aero | gloss highlights reduce text contrast on buttons | neon if colours push to max saturation | yes |
| y2k-chrome | metallic type unmeasurable for contrast; display only | harsh-gradients (background-clip: text is red) | yes, display only |
| holographic | shimmer under text unmeasurable; motion sensitivity | rainbow (red), hue-rotate is red | yes, one element |
| spatial | parallax motion discomfort; translucency contrast | liquid-glass (red, waivable) | no, waiver required |
| isometric | low; diagrams need text alternatives | none specific | yes |
| line-art | thin strokes vanish for low vision; keep 1.5px minimum | lucide-default | yes |
| duotone | image detail lost; two hues may fail as text colours | none specific | yes |
| risograph | grain and misregistration reduce legibility of small type | dither (yellow, waivable, print is its exception) | yes, waiver for grain |
| paper | low | drop-shadows if softened | yes |
| collage | rotated and overlapped text unreadable; keep body text level | none specific | yes |
| pixel | pixel fonts hard to read at small sizes; integer scale only | none specific | yes |
| blueprint | fine lines and small annotations need contrast checks | dot-grid (yellow) | yes |
| terminal | mono body text slows reading; dark grounds need 7:1 for small type | terminal-window (red) | yes |
| cyberpunk | glows and saturated accents on dark fail contrast | neon, harsh-gradients (red), purple-black (red) | yes, one accent |
| vaporwave | pink-teal pairs often fail text contrast | pastel, rainbow (red), dot-grid | yes, measured |
| kinetic-type | motion sensitivity; text must settle | scroll-fade (yellow, waivable) | yes, reduced-motion state required |
| print | low; the baseline for readability | cream (ground choice) | yes |
