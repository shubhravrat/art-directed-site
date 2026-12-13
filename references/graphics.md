# Graphics
Stage: 3 Art director. Read for: choosing one graphics language for the site (illustration, photography, SVG, generative, 3D, or data) and the techniques and tools that produce it without tripping the graphics slop rules.

Rules that hold for every item:
- One graphics language per site. `DESIGN.md ## Graphics language` names it with the vocabulary from CONTRACTS §3 (`type-only | photography | line-illustration | geometric | generative | data-graphic | 3d | collage | pattern | diagram`). Mixing stock photos with line icons with a 3D hero is the most common tell of an unartdirected page.
- Graphics slop rules: `sparkle` (red), `emoji` (red), `terminal-window` (red), `dither` (yellow, waivable, noise and turbulence), `lucide-default` (yellow), `checkmark-bullets` (yellow), `arrows` (yellow). Related colour-surface rules: `hero-glow`, `radial-orbs` (both red), `dot-grid` (yellow). Copy rule `fake-stats` (red) governs data graphics.
- Motion budget: a generative or 3D piece is the signature element named in `DESIGN.md ## Signature element`, or it is absent. There is no "also a particle background".
- Versions below were checked on 2026-12-13 against the project's own docs; recheck before pinning.

## Illustration

### One language
- What: Every drawn thing on the site shares stroke weight, corner treatment (sharp, rounded, chamfered), perspective (flat, isometric, none), and a palette of at most four inks plus the type colour.
- Fits when: Any site with more than one illustration or icon.
- In code: Tokens in `tokens.css`: `--ill-stroke: 1.5px; --ill-radius: 2px; --ill-ink-1..4`. Every SVG uses `stroke="currentColor"` or `var(--ill-ink-n)` via `style`, never hard-coded hex.
- On screenshot: Put three illustrations side by side; they look drawn by one hand in one sitting.
- Fails when: Icons from one set, a hero illustration from a marketplace, spot images from a third source. Three hands, no language.

### Hand-written SVG
- What: Illustrations authored as SVG markup by hand or by a script: paths, basic shapes, `<use>` for repeats, `<symbol>` sprites for icons.
- Fits when: Geometric, diagrammatic, or line-based styles; anything that must inherit colour from CSS or animate per part.
- In code:
  ```html
  <svg viewBox="0 0 120 80" role="img" aria-labelledby="t1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
    <title id="t1">Three connected nodes</title>
    <circle cx="20" cy="40" r="8"/><circle cx="60" cy="20" r="8"/><circle cx="100" cy="50" r="8"/>
    <path d="M28 37 52 23M68 23 92 46"/>
  </svg>
  ```
  Decorative SVGs get `aria-hidden="true"`. Keep `viewBox` integers and round coordinates to one decimal.
- On screenshot: Crisp at any zoom; colour matches the surrounding text.
- Fails when: SVGs exported from a design tool with embedded fonts, transforms on every group, and 200 KB of metadata. Run SVGO (below).

### Line art
- What: Strokes only, one weight, open shapes, no fills or a single flat fill. Pairs with surface style `line-art`.
- Fits when: Technical, editorial, instructional subjects.
- In code: `vector-effect="non-scaling-stroke"` so stroke stays 1.5px when the SVG scales; `stroke-linecap="round"` or `square` chosen once; icons restroked to the same weight.
- On screenshot: Illustrations and icons share a weight with the type's stems.
- Fails when: Strokes drop under 1px at small sizes (invisible on low-DPI) or vary between 1 and 3px across the page.

### Geometric
- What: Compositions from primitives: circles, squares, triangles, arcs; often on a visible grid; flat fills from the palette.
- Fits when: Abstract products (infrastructure, finance, data), Swiss or Bauhaus concepts, pattern work.
- In code: Build on a module (for example 8 units); every shape's size and position is a multiple. `<pattern>` for repeats. Colour from `--ill-ink-n` only.
- On screenshot: Shapes align to one another; nothing is placed by eye.
- Fails when: Shapes are random blobs, or they become the blurred circles `radial-orbs` flags.

### Hand-drawn with Rough.js
- What: A library (under 9 KB) that renders primitives and SVG paths in a sketchy, hand-drawn style on Canvas or SVG. Verified against the README at github.com/rough-stuff/rough.
- Fits when: Explainers, education, zines, anything that wants to look provisional or human. Use it for every drawn shape on the site, or not at all.
- In code: `npm install roughjs`. Bundles: `roughjs/bundled/rough.esm.js`, `rough.cjs.js`, browser IIFE `rough.js`.
  ```js
  import rough from 'roughjs/bundled/rough.esm.js';
  const svg = document.querySelector('svg#sketch');
  const rc = rough.svg(svg);
  svg.appendChild(rc.rectangle(10, 10, 200, 120, {
    roughness: 1.2,        // 0 = clean, 2.8 = very sketchy
    bowing: 1,             // curvature of straight lines
    stroke: 'currentColor', strokeWidth: 1.5,
    fill: 'var(--ill-ink-2)', fillStyle: 'hachure',   // hachure | solid | zigzag | cross-hatch | dots | dashed | zigzag-line
    hachureAngle: 60, hachureGap: 8, fillWeight: 1
  }));
  rc.circle(80, 120, 50);            // cx, cy, diameter
  rc.ellipse(300, 100, 150, 80);     // cx, cy, width, height
  rc.line(80, 120, 300, 100);
  rc.path('M80 80 A 45 45 0 0 0 125 125 L 125 80 Z', { fill: 'green' });
  ```
  `rough.canvas(canvasEl)` has the same methods. Seed the generator (`options.seed`) so renders are stable between builds; otherwise every reload redraws differently. Render once at build or on load, not per frame.
- On screenshot: Lines wobble consistently; fills are visible hatching.
- Fails when: Rough shapes sit beside crisp Lucide icons, or roughness differs between elements. Set one `roughness` for the site.

## Photography

### One treatment
- What: Every photograph passes through the same grade: the same crop ratio, the same tone curve, the same colour mapping. Duotone is the strongest unifier; a consistent contrast and warmth shift is the subtlest.
- Fits when: Photos come from mixed sources (phone, stock, archive) and must look like one shoot.
- In code: Duotone with CSS:
  ```css
  .photo { position: relative; isolation: isolate; }
  .photo img { filter: grayscale(1) contrast(1.15); display: block; }
  .photo::after { content: ""; position: absolute; inset: 0;
    background: var(--duo-shadow); mix-blend-mode: lighten; }
  .photo::before { content: ""; position: absolute; inset: 0; z-index: 1;
    background: var(--duo-highlight); mix-blend-mode: multiply; }
  ```
  Duotone with SVG for exact control (map luminance to two colours per channel):
  ```html
  <filter id="duotone" color-interpolation-filters="sRGB">
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>
      <feFuncR type="table" tableValues="0.10 0.95"/>
      <feFuncG type="table" tableValues="0.12 0.90"/>
      <feFuncB type="table" tableValues="0.35 0.80"/>
    </feComponentTransfer>
  </filter>
  ```
  Then `img { filter: url(#duotone); }`. The first `tableValues` entry per channel is the shadow colour component, the second the highlight.
- On screenshot: A row of photos shares tone; none looks imported from elsewhere.
- Fails when: One photo is left untreated "because it is the product shot". Treat it or make it the stated exception in DESIGN.md.

### Cutouts
- What: Subject isolated from its background, placed on the page's own ground.
- Fits when: Products, objects, portraits with consent; collage and paper styles.
- In code: Alpha PNG or AVIF with alpha from a real mask (not an auto-cutout with a halo). Serve `<picture>` with AVIF first. Place with the grid, overlap allowed.
- On screenshot: Clean edge, no fringe, shadow absent or a single hard offset.
- Fails when: The cutout gets a soft `drop-shadow` to "ground" it, or the edge shows the original background.

### Masks and clip-path
- What: Shaping an image with a path or gradient: arches, circles, type-shaped windows, torn edges.
- Fits when: Editorial and collage styles; a single signature shape repeated as the site's motif.
- In code: `clip-path: inset(0 round 50% 50% 0 0)` for an arch; `clip-path: path("M...")` for custom shapes (set in the image's own coordinate space, so fix `aspect-ratio`); `mask-image: linear-gradient(to bottom, #000 70%, transparent)` for soft edges. Text-shaped windows: SVG `<mask>` with `<text>` inside, image as `<image>` element.
- On screenshot: One shape family across the site.
- Fails when: Every image has a different shape, or the shape is the generic blob.

### Blend modes
- What: `mix-blend-mode` on an element against what is beneath; `background-blend-mode` within one element's layers.
- Fits when: Duotone and risograph treatments, type over imagery, overprint effects.
- In code: `multiply` for ink-like darkening, `screen` for light tints, `difference` for inverted type over photos. Set `isolation: isolate` on the parent so the blend does not reach the page ground.
- On screenshot: Overlaps produce a third colour, not a grey.
- Fails when: Text uses `difference` over a busy photo and becomes unreadable mid-word.

### Consistent aspect ratios
- What: Every image slot has a declared ratio and crop behaviour, so the grid never depends on upload dimensions.
- Fits when: Always.
- In code: `img { aspect-ratio: 4 / 3; object-fit: cover; object-position: 50% 30%; width: 100%; height: auto; }` plus `width`/`height` attributes in HTML to reserve space before load. Pick two ratios for the site at most (for example 3:2 and 1:1).
- On screenshot: Image edges align to the grid; no ragged bottoms.
- Fails when: Faces are cropped by `cover` on narrow screens; set `object-position` per image or use `<picture>` art direction (layout.md §responsive).

## SVG techniques

### Patterns
- What: `<pattern>` tiles a shape across a fill. Hatching, grids, dots, stripes drawn once.
- Fits when: Blueprint, risograph, geometric styles; backgrounds that need structure without an image.
- In code:
  ```html
  <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
    <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="1"/>
  </pattern>
  <rect width="100%" height="100%" fill="url(#hatch)"/>
  ```
  Dot patterns as a page background match `dot-grid` (yellow, threshold 0); hatching and lines do not. Use patterns inside shapes, not under whole sections.
- On screenshot: Texture reads as drawn, not as a graph-paper ground.
- Fails when: A dot or grid pattern covers the hero.

### Filters
- What: `<filter>` chains: `feTurbulence` (noise), `feDisplacementMap` (warp by noise), `feGaussianBlur`, `feColorMatrix`, `feMorphology`, `feSpecularLighting`.
- Fits when: Grain for print styles, liquid or refraction effects, posterised colour. Expensive on large areas; keep filtered regions small and static.
- In code: Grain:
  ```html
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/></filter>
  ```
  Warp: `<feDisplacementMap in="SourceGraphic" in2="noise" scale="12" xChannelSelector="R" yChannelSelector="G"/>` after a turbulence named `result="noise"`. Any `feTurbulence` matches slop rule `dither` (yellow, waivable). Add `- dither: <reason>` to `## Slop waivers` only when the subject is print, hardware, or retro, as the rule's own exception states.
- On screenshot: Grain visible at 100 percent, not at thumbnail; warps affect shapes, never text.
- Fails when: Noise sits under body text, or `feGaussianBlur` with `stdDeviation` over 20 reproduces the `hero-glow` blob.

### Path drawing
- What: A stroke that draws itself in: `stroke-dasharray` equal to path length, `stroke-dashoffset` animated from length to 0.
- Fits when: Line-art signatures, diagrams that explain in order, a logo reveal once on load. Motion character `path-draw`.
- In code:
  ```css
  .draw { stroke-dasharray: var(--len); stroke-dashoffset: 0; }
  @media (prefers-reduced-motion: no-preference) {
    .draw { stroke-dashoffset: var(--len); animation: draw 1.2s ease-out forwards; }
  }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  ```
  Set `--len` from `path.getTotalLength()` at build time or use `pathLength="1"` on the path and animate dasharray `1` and offset `1` to `0`.
- On screenshot: Mid-animation frame shows a partial line; final frame is complete.
- Fails when: Triggered on scroll for every section (`scroll-fade` territory) rather than once for the signature.

### Morphing
- What: Interpolating one path into another. Two libraries, both verified December 2026.
- Fits when: A logo that becomes a glyph, a chart shape that changes state, an icon that transforms on toggle. One morph per site.
- In code: flubber (MIT, `npm install flubber`, API from github.com/veltman/flubber): `interpolate(fromShape, toShape, { maxSegmentLength: 10 })` returns a function of `t` in 0..1 yielding a path string; also `toCircle`, `toRect`, `separate`, `combine`, `interpolateAll`. Drive it with `requestAnimationFrame` or a Web Animations timeline.
  ```js
  import { interpolate } from 'flubber';
  const morph = interpolate(pathA, pathB, { maxSegmentLength: 6 });
  el.setAttribute('d', morph(t));
  ```
  GSAP MorphSVGPlugin: free since GSAP 3.13 (2025, all former Club plugins included). `gsap.registerPlugin(MorphSVGPlugin); gsap.to('#a', { duration: 1, morphSVG: '#b' })`; options `shapeIndex`, `type: 'rotational'`, `smooth: true` improve the match. Pick one library; do not ship both.
- On screenshot: A mid-state frame that is a plausible shape, not a tangle.
- Fails when: Shapes have different point counts and no library is used, producing jumps; or the morph runs on hover for decoration.

### Masks
- What: `<mask>` uses luminance (white shows, black hides, grey is partial); `<clipPath>` is hard-edged geometry only.
- Fits when: Fading an image into the ground, type-shaped image windows, revealing one part of a diagram.
- In code: `<mask id="fade"><rect width="100%" height="100%" fill="url(#whiteToBlack)"/></mask>` then `mask="url(#fade)"` on the image or group. CSS `mask-image` works on HTML elements too and composes with `mask-composite`.
- On screenshot: Soft or shaped edges with no visible rectangle.
- Fails when: The mask hides the part of the image the alt text describes.

### SVGO optimisation
- What: Node CLI and library that strips editor metadata, merges paths, rounds numbers, removes defaults. Verified at github.com/svg/svgo.
- Fits when: Every SVG that was not written by hand, and hand-written ones before ship.
- In code:
  ```sh
  npm install -g svgo
  svgo one.svg two.svg -o one.min.svg two.min.svg
  svgo -rf src/graphics -o public/graphics        # recursive folder
  ```
  Config in `svgo.config.mjs`: keep `preset-default`, set `multipass: true`, and disable `cleanupIds` or `removeViewBox` when ids are referenced from CSS or the SVG must scale:
  ```js
  export default { multipass: true, plugins: [{ name: 'preset-default',
    params: { overrides: { removeViewBox: false, cleanupIds: false } } }, 'prefixIds'] };
  ```
- On screenshot: No change; the file is smaller.
- Fails when: The default preset removes `viewBox` and the icon stops scaling, or strips ids a `<use>` or filter depended on. Check the diff.

## Generative

### Canvas
- What: 2D drawing API for pixel work: thousands of shapes, trails, image processing. Immediate mode; redraw every frame you change.
- Fits when: The signature element needs more than a few hundred moving parts, or per-pixel effects.
- In code: Size the canvas to `devicePixelRatio` (`canvas.width = cssWidth * dpr; ctx.scale(dpr, dpr)`); redraw in `requestAnimationFrame` only while visible (`IntersectionObserver` used for pausing matches `scroll-fade`; waive it with the reason "pauses the canvas, no fade" or use `document.visibilitychange` plus a static poster outside the fold). Provide a `<canvas>` fallback text and an `aria-label`.
- On screenshot: One large composition that could not be an image.
- Fails when: A full-page canvas runs behind text at 60fps for no reason. Budget: one canvas, one region, paused when offscreen.

### p5.js
- What: Creative-coding library wrapping Canvas and WebGL with `setup()` and `draw()`. Current major version is 2; 2.4.0 is the version p5js.org links to as of December 2026 (`https://cdn.jsdelivr.net/npm/p5@2.4.0/lib/p5.min.js`). p5.sound is a separate package (`p5.sound@0.4.2`); the bundled copy in old downloads is incompatible with 2.x.
- Fits when: Sketch-style generative pieces, prototyping a signature element quickly, educational sites.
- In code: Use instance mode so the sketch does not pollute globals: `new p5((p) => { p.setup = () => { p.createCanvas(800, 600); p.noLoop(); }; p.draw = () => { ... }; }, containerEl);`. `noLoop()` for static generative art; `frameRate(30)` when animated. Seed with `randomSeed(n)` and `noiseSeed(n)` for reproducible output.
- On screenshot: A composition that reads as designed, not as a demo.
- Fails when: The sketch is the default 400 by 400 canvas with a bouncing ellipse, or p5 is loaded for something CSS could draw.

### Noise fields
- What: Smooth pseudo-random fields (simplex, Perlin) that drive position, colour, or line direction so results look organic but controlled.
- Fits when: Flow fields, terrain-like textures, organic line work as a signature.
- In code: `npm install simplex-noise` (4.0.3, `createNoise2D`, `createNoise3D`, `createNoise4D`; pass a seeded PRNG for determinism):
  ```js
  import { createNoise2D } from 'simplex-noise';
  const noise2D = createNoise2D(() => seededRandom());
  const angle = noise2D(x * 0.004, y * 0.004) * Math.PI;   // flow-field direction
  ```
  p5 ships its own `noise()` (Perlin). Scale inputs between 0.001 and 0.02 for broad fields.
- On screenshot: Organic structure with visible order; no two regions identical.
- Fails when: Noise is used to generate a background texture under text, which is the `dither` problem in another coat.

### Particle systems
- What: Many small agents with position, velocity, lifespan, drawn each frame.
- Fits when: The product is about flow, networks, crowds, or weather, and the particles encode something (count, state, direction).
- In code: Typed arrays for positions (`Float32Array(n * 2)`); cap at a few thousand on Canvas 2D; use instanced WebGL above that. Spatial hashing for neighbour queries. Pause offscreen; freeze under `prefers-reduced-motion`.
- On screenshot: A field of marks with structure, not confetti.
- Fails when: "Connected dots" network backgrounds. That is the most recognised generative cliche and carries no information.

### Physics
- What: Rigid-body simulation: gravity, collisions, constraints. Matter.js (0.20.0 per brm.io docs) is the common 2D choice.
- Fits when: Playful signatures (type that falls and stacks, draggable objects), a product about mechanics.
- In code: `npm install matter-js`.
  ```js
  import { Engine, Render, Runner, Bodies, Composite } from 'matter-js';
  const engine = Engine.create();
  const ground = Bodies.rectangle(400, 600, 800, 40, { isStatic: true });
  const box = Bodies.rectangle(400, 100, 80, 80, { restitution: 0.4 });
  Composite.add(engine.world, [ground, box]);
  Runner.run(Runner.create(), engine);          // then draw bodies yourself or use Render
  ```
  Render DOM elements by syncing `body.position` and `body.angle` to `transform` for real text, or draw on Canvas. Stop the runner when offscreen; under reduced motion show the settled state.
- On screenshot: Objects at rest in a believable pile, or mid-fall with correct overlap.
- Fails when: Physics runs on every page load for three seconds before the headline is readable. Settle in under a second or start settled.

### Motion-budget rule for generative work
- What: Generative work is the signature element or it is absent. One piece, in one place, named in DESIGN.md, with a static fallback.
- Fits when: Always.
- In code: Exactly one of canvas, p5, particles, physics per site. `prefers-reduced-motion: reduce` renders the final or seeded static frame. Export a PNG poster of that frame as the `<noscript>` and low-power fallback.
- On screenshot: One living region; everything else is still.
- Fails when: A second animated background appears "for the footer".

## 3D

### When it earns its cost
- What: Real-time 3D (WebGL or WebGPU via three.js or similar) adds 200 KB plus of script, GPU load, and a loading state.
- Fits when: The product is a physical object worth rotating, a space worth walking, or a dataset with a third axis. Not for abstract blobs behind a headline.
- In code: Decide in DESIGN.md: `## Graphics language: 3d` and `## Signature element` naming the object. If the object is static from one angle, render it to an image and skip the runtime.
- On screenshot: The 3D object shows something a photo could not (configurable, exploded, animated mechanism).
- Fails when: A floating torus knot or metaballs. These are the 3D equivalent of `radial-orbs`.

### glTF pipeline
- What: Author in Blender, export glTF Binary (`.glb`), optimise with glTF Transform (CLI 4.5.1 per gltf-transform.dev/cli), load with three.js `GLTFLoader` plus the matching decoder.
- Fits when: Any mesh that ships to the browser.
- In code: Blender: File, Export, glTF 2.0; format glTF Binary; apply modifiers; limit to used materials; bake lighting into textures where possible. Then:
  ```sh
  npm install --global @gltf-transform/cli
  gltf-transform inspect model.glb                      # report: geometry, textures, draw calls
  gltf-transform optimize model.glb model.opt.glb --compress draco --texture-compress webp
  # or step by step
  gltf-transform draco model.glb model.draco.glb        # geometry compression (needs Draco decoder at runtime)
  gltf-transform meshopt model.glb model.meshopt.glb    # geometry + animation compression (needs meshoptimizer decoder)
  gltf-transform resize model.glb out.glb --width 1024 --height 1024
  gltf-transform webp model.glb out.glb
  ```
  `optimize -h` lists the tunable defaults. Draco gives smaller geometry; Meshopt decodes faster and also compresses animation. Pick one.
- On screenshot: Not visible; check network panel for file size under 2 MB total and a single draw call per material.
- Fails when: An unoptimised 40 MB export ships, or the Draco decoder is missing and the model never loads.

### Lighting basics
- What: Three-point setup (key, fill, rim) or an HDRI environment map. Material response depends on light more than on texture.
- Fits when: Any real-time scene.
- In code: three.js: one `DirectionalLight` as key with shadow, a low-intensity `HemisphereLight` or ambient as fill, an environment map via `PMREMGenerator` from a small HDR for reflections. Tone mapping `ACESFilmic`, `outputColorSpace = SRGBColorSpace`. Bake static shadows into textures in Blender when the object does not move.
- On screenshot: Materials show form through gradation; no flat, unlit grey.
- Fails when: Three coloured point lights with no environment, which produces the plastic look.

### Fallbacks
- What: A static poster image, a reduced-motion state, and a no-WebGL path.
- Fits when: Every 3D scene.
- In code: Render a poster frame (PNG or AVIF) at build time; show it in a `<picture>` inside the scene container by default; swap in the canvas only after the model loads and `WebGL2RenderingContext` exists and `matchMedia('(prefers-reduced-motion: reduce)').matches` is false. On failure or timeout (3 s), keep the poster. The poster is also the social preview image.
- On screenshot: With JS disabled the page looks finished.
- Fails when: A spinner or an empty box occupies the hero while the model loads.

## Data graphics

### Charts and maps as hero material
- What: When the site has real numbers or geography, a chart or map is a stronger hero than any illustration. Hero type `data`, graphics language `data-graphic`.
- Fits when: Reports, research, dashboards, civic sites, products whose value is measurable with data the team owns.
- In code: Inline SVG built from the data file at build time (Astro or a script); D3 scales for axes; `<title>` and `<desc>`, plus a `<table>` of the same data in a `<details>` for assistive technology. Maps: vector tiles or a simplified GeoJSON rendered to SVG with d3-geo; cite the source and date in a caption. Load the `dataviz` skill for colour and mark rules before writing chart code.
- On screenshot: Axes with units, a source line, labels readable at 390px.
- Fails when: Numbers are invented. Slop rule `fake-stats` (red) catches `99.9%`, `10x faster`, `2.3M users` and similar; the review panel checks the rest. No placeholder data in a chart, ever; use `[PLACEHOLDER: real export from X]` text and ship the chart empty until the data exists.

## Icons

### Icon rule
- What: Every icon set is restroked and resized to the design's grid before use. Lucide, Phosphor, Tabler and others ship at 24px with 2px strokes; that default is the tell `lucide-default` (yellow, threshold 1) flags.
- Fits when: Any site with icons. Fewer icons is usually the better answer; a word often beats a glyph.
- In code: Decide the icon size from the type (cap height or x-height multiple, for example 1.25em of body) and the stroke from the type's stem weight (1.25 to 1.75px for a regular grotesque at 16px). Copy the SVGs into the project, set `stroke-width` and `viewBox` once in a `<symbol>` sprite, and import from the sprite, not from `lucide-react`. Replace meaningful icons (the product's own operations) with drawn ones in the site's illustration language; keep generic ones (close, menu, external) from the set. No `Sparkles`, no `CheckCircle` walls, no arrow on every button (`sparkle` red, `checkmark-bullets` yellow, `arrows` yellow).
- On screenshot: Icons sit on the text baseline, match stem weight, and look drawn for this site.
- Fails when: `import { X } from 'lucide-react'` appears in source, or icons are 24px next to 14px type.
