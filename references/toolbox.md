# Toolbox
Stage: 4 Design-systems architect, 7 Front-end engineer. Read for: which library or technique builds the signature element, how to install it, and how to tell on a screenshot that it is doing its job rather than adding slop.

## Default stack

- Astro (`output: 'static'`) from `assets/starter-astro`. Zero client JS until an island asks for it.
- Styling: plain CSS with custom properties, preferred when the site is small (under roughly 8 pages or 20 components). Tailwind v4 only when configured from DESIGN.md tokens with the default palette disabled (see Tailwind item). Never both.
- Hand-written SVG for marks, rules, diagrams, icons. No icon font.
- Motion: CSS first (transitions, `@keyframes`, scroll-driven animations). A JS animation library only when the motion character in DESIGN.md cannot be expressed in CSS.
- Images through `astro:assets`; fonts self-hosted via Fontsource or subset files.
- A single self-contained HTML file when the user asks for one: inline `<style>`, inline SVG, system or one subset font as data URI, no build step.

Everything else is opt-in, chosen by the concept, and recorded in DESIGN.md `## Tools` as `- <tool>: <what it does here> (<concept reason>)` followed by one `Rejected: <tool>: <reason>; …` line (concept-method.md).

### How to choose
A tool is added only when the signature element cannot be built without it. Test: write the element in the default stack first; if the result is a visibly worse version of the concept (not just more lines), add the smallest tool that closes the gap. One animation library per site, one 3D library per site, one icon set per site. Each addition costs bytes, a review item, and a slop risk; the DESIGN.md entry must name the rejected alternatives.

## Site frameworks

### Astro
- What: Static-first framework with islands; ships HTML and CSS, hydrates only marked components. v7.
- Fits when: Every site in this skill unless the brief demands a full app runtime.
- In code:
  ```sh
  npm create astro@latest -- --template minimal   # or copy assets/starter-astro
  ```
  ```js
  // astro.config.mjs
  import { defineConfig } from 'astro/config';
  export default defineConfig({ output: 'static', image: { responsiveStyles: false } });
  ```
- On screenshot: Nothing; the proof is the network panel (no framework bundle) and Lighthouse perf at 100.
- Fails when: A team member wants React everywhere "for consistency"; that is a Next.js project, not an Astro one.

### Other frameworks (one line each; use only when the brief is an app, not a site)

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Next.js 16 | React app framework, RSC, SSR | Auth, dashboards, heavy interactivity | `npx create-next-app@latest` | Same as any React app; watch for hydration flashes | Used for a brochure site; bundle and defaults (Inter, shadcn) pull toward slop |
| Nuxt 4 | Vue equivalent of Next | Team is Vue | `npx nuxi@latest init app` | As above | As above |
| SvelteKit 3 | Svelte app framework, small output | Interactive widgets with little JS | `npx sv create app` | Clean, fast | Static-only brief, Astro is simpler |
| React Router 8 (framework mode) | Remix lineage; v7 line still published under the `version-7` dist-tag (7.18.7) | Form-heavy React apps | `npx create-react-router@latest` | As Next | Brochure sites |
| Eleventy 3 | Zero-JS static generator, templates in many languages | Markdown-heavy, no components needed | `npm i -D @11ty/eleventy` | Pure HTML | You want scoped CSS and components; Astro wins |
| Qwik 1.x | Resumable framework, near-zero JS | Huge interactive pages that must stay fast | `npm create qwik@latest` | As Astro | Small team; ecosystem thin |
| Vite 8 + plain HTML | Bundler and dev server, no framework | One-page experiments, WebGL demos | `npm create vite@latest app -- --template vanilla` | Whatever you draw | Multi-page content; no layouts or collections |

## Styling

### Plain CSS with custom properties (preferred for small sites)
- What: Tokens in `:root`, components in cascade layers, no build dependency.
- Fits when: Under ~20 components, the concept is typographic or layout-led, or the deliverable is one HTML file.
- In code:
  ```css
  @layer tokens, base, layout, components, utilities;
  @layer tokens { :root { --surface: oklch(97% 0.01 80); --text: oklch(20% 0.02 80);
    --step-0: clamp(1rem, 0.95rem + 0.25vw, 1.125rem); --space-m: clamp(1.5rem, 1rem + 2vw, 3rem); } }
  @layer components { .lede { font-size: var(--step-1); max-width: var(--measure); text-wrap: balance; } }
  ```
  Tokens come from `scripts/palette.mjs --format css` and `scripts/type_scale.mjs --format css`; paste, do not retype.
- On screenshot: One palette, one scale; spacing repeats; nothing looks "default".
- Fails when: Values typed inline (`padding: 23px`) instead of tokens; the reviewer's similarity check will not see them.

### Tailwind v4 (CSS-first, tokens only)
- What: Utility classes generated from `@theme` variables. v4.3. No `tailwind.config.js`.
- Fits when: Many components, several contributors, a framework island needs class-based styling.
- In code:
  ```sh
  npm i tailwindcss @tailwindcss/vite        # Astro: add the vite plugin in astro.config.mjs
  ```
  ```css
  @import "tailwindcss";
  @theme {
    --*: initial;                      /* kill the whole default theme: palette, shadows, radii, Inter-ish font stack */
    --color-surface: oklch(97% 0.01 80);  --color-text: oklch(20% 0.02 80);
    --color-primary: oklch(45% 0.12 250); --color-accent: oklch(70% 0.18 40);
    --font-display: "Fraunces", serif;    --font-body: "Source Serif 4", serif;
    --text-step-0: clamp(1rem, 0.95rem + 0.25vw, 1.125rem);
    --spacing: 0.25rem;                   /* keep spacing utilities; or set --spacing-* explicitly */
    --radius-s: 2px; --radius-m: 6px;     /* radius tied to element size, not one blanket value */
  }
  ```
  `--color-*: initial` removes only the palette if the rest of the default theme is wanted. Verified against tailwindcss.com/docs/theme.
- On screenshot: No `bg-gray-50`, no `shadow-lg`, no `rounded-2xl` anywhere; only token-named classes exist, so the slop rules `soft-radius`, `drop-shadows`, `inter-font` cannot fire by accident.
- Fails when: `--*: initial` is skipped; the default palette and shadows survive and the site drifts to the Tailwind look within an hour.

### Other styling tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Open Props 1.7 | Prebuilt CSS custom properties (sizes, easings, shadows) | You want sane easing and size steps without writing them | `npm i open-props` then `@import "open-props/style"` | Smooth easings | Its colour and shadow props are used; they are generic |
| UnoCSS 66 | On-demand atomic CSS, presets | Tailwind-like DX in Vite without Tailwind | `npm i -D unocss` | As Tailwind | Default preset left on |
| Panda CSS 2 | Build-time CSS-in-JS with tokens | React/TS codebase wanting typed tokens | `npm i -D @pandacss/dev && npx panda init` | Token-driven | Small sites; config weight |
| vanilla-extract 1.x | Zero-runtime CSS in TypeScript | Typed theme contracts in React | `npm i @vanilla-extract/css` | As plain CSS | Non-TS projects |
| CSS Modules | Scoped class names, built into Vite/Astro/Next | Component isolation without a library | `import s from './x.module.css'` | None | Tokens duplicated per module instead of `:root` |
| Sass 1.109 | Preprocessor | Legacy codebase already on it | `npm i -D sass` | None | Greenfield; native nesting and layers cover it |
| Lightning CSS 1.33 | Rust CSS transformer and minifier, syntax lowering | You use nesting, `oklch`, container queries and need older browser output | Vite: `css: { transformer: 'lightningcss' }` | None | Nothing; it is a build detail |

### Modern CSS to prefer (support status from web-features 3.50.0, 2026-12-13)

| Feature | Use for | Status |
|---|---|---|
| Grid and subgrid | Editorial columns, aligned nested cards | Baseline widely available (subgrid since 2026-03) |
| Container queries (size) | Components that reflow by their own width | Baseline widely available |
| Cascade layers `@layer` | Tokens, base, components ordering without specificity fights | Baseline widely available |
| Nesting | Component CSS without a preprocessor | Baseline widely available (2026-06) |
| `:has()` | Parent styling, form state, "card with image" variants | Baseline widely available (2026-06) |
| `clamp()` | Fluid type and space | Baseline widely available |
| Scroll-driven animations (`animation-timeline`) | Progress bars, reveal on scroll without JS | Baseline newly available (2026-10-27); wrap in `@supports (animation-timeline: scroll())` |
| View Transitions (same-document) | Page and state morphs | Baseline newly available (2025-10); cross-document only since 2026-12-08, treat as enhancement |
| Anchor positioning | Tooltips, footnotes, callouts pinned to text | Baseline newly available (2026-12-08); provide a fallback position |
| `text-wrap: balance` | Headlines, short decks | Baseline widely available |

## Component primitives (unstyled only)

Default-styled kits (Bootstrap, MUI defaults, Mantine defaults, unmodified shadcn) are out. They ship the exact tells the slop rules catch: `card-everything`, `soft-radius`, `drop-shadows`, `inter-font`, `three-cards`. Unstyled primitives give behaviour and accessibility and nothing else; the design system supplies every pixel.

### Base UI
- What: Unstyled React primitives from the MUI team; stable package `@base-ui/react` 1.9 (the older `@base-ui-components/react` stopped at 1.0.0-rc.0; do not install it).
- Fits when: React islands need dialog, popover, select, slider, tabs with correct focus and ARIA.
- In code:
  ```sh
  npm i @base-ui/react
  ```
  ```tsx
  import { Popover } from '@base-ui/react/popover';
  <Popover.Root><Popover.Trigger className="btn">Notes</Popover.Trigger>
    <Popover.Portal><Popover.Positioner sideOffset={8}>
      <Popover.Popup className="popup">...</Popover.Popup></Popover.Positioner></Popover.Portal></Popover.Root>
  ```
  Add `.root { isolation: isolate }` on the app root and `body { position: relative }` (iOS 26 Safari) per the quick start.
- On screenshot: Popups match the site's surfaces exactly; nothing looks like a component library.
- Fails when: Copied styles from the docs demo stay in; those demos are generic.

### Other primitives

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Radix Primitives 1.x | Per-component unstyled React packages | Existing Radix codebase | `npm i @radix-ui/react-dialog` | Invisible when styled | New project; Base UI is the maintained successor direction |
| Ark UI 5 | Framework-agnostic primitives (React, Vue, Solid, Svelte) | Non-React islands | `npm i @ark-ui/react` | Invisible | Over-abstracted for one dialog |
| React Aria Components 1.x | Adobe's accessible primitives, strong i18n and date pickers | Forms, dates, comboboxes | `npm i react-aria-components` | Invisible | Bundle size on tiny sites |
| Headless UI 2 | Tailwind Labs primitives | Tailwind + React or Vue | `npm i @headlessui/react` | Invisible | You need slider, tooltip (not included) |
| Bits UI 2 | Svelte primitives | SvelteKit | `npm i bits-ui` | Invisible | Non-Svelte |
| shadcn 4 CLI | Copies styled components into your repo (now on Base UI) | Only when every copied file is restyled from tokens before first commit | `npx shadcn@latest add dialog` then edit | Must be indistinguishable from hand-built | Left on defaults: zinc palette, `rounded-md`, `shadow-sm`, Inter; instant slop |

## Animation

### GSAP
- What: Tween and timeline engine with ScrollTrigger, SplitText, Flip, MorphSVG, DrawSVG. v3.15. All plugins free since 3.13 (April 2025, funded by Webflow); the private registry is gone, everything installs from npm.
- Fits when: Motion character is `scroll-narrative`, `kinetic-type`, `path-draw`, or `mechanical` and CSS cannot sequence it.
- In code:
  ```sh
  npm i gsap
  ```
  ```js
  import { gsap } from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import { SplitText } from 'gsap/SplitText';
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const split = SplitText.create('h1', { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, { yPercent: 110, duration: 0.42, ease: 'power3.out', stagger: 0.05 });
  // scroll-driven reveal: needs a `- scroll-fade:` waiver in DESIGN.md ## Slop waivers with the concept reason
  gsap.to('.rule', { scaleX: 1, scrollTrigger: { trigger: '.rule', start: 'top 80%', scrub: true } });
  ```
  Always `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`. Anything bound to ScrollTrigger that changes opacity or position of content is the `scroll-fade` rule: write the waiver or cut it.
- On screenshot: Mid-animation frames show masked lines or drawn paths, not opacity fades.
- Fails when: Every section gets a `from({ opacity: 0, y: 40 })` on scroll; that is slop rule `scroll-fade` and the reviewer will flag it.

### Motion (motion.dev, formerly Framer Motion)
- What: React-first (also vanilla) animation with springs, layout animation, `useScroll`. v15 of the `motion` package.
- Fits when: React islands with state-driven motion, shared-layout transitions, gesture physics.
- In code:
  ```sh
  npm i motion
  ```
  ```tsx
  import { motion, useScroll, useTransform } from 'motion/react';
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clip = useTransform(scrollYProgress, [0, 1], ['inset(0 50% 0 50%)', 'inset(0 0% 0 0%)']);
  <motion.figure ref={ref} style={{ clipPath: clip }} />
  ```
  `whileInView={{ opacity: 1 }}` with `initial={{ opacity: 0 }}` is the canonical scroll-fade; it trips slop rule `scroll-fade`. Use scroll-linked values (`useScroll` + `useTransform`) or a single load moment instead.
- On screenshot: Elements change shape, clip, or position with scroll, not opacity.
- Fails when: Used in Astro without a React island; it has no business in a static page.

### anime.js
- What: Lightweight modular engine, now v5 (released 2026-12-01). Import API unchanged from v4: `animate`, `createTimeline`, `stagger`, `splitText`, `onScroll`.
- Fits when: Vanilla islands wanting staggers, SVG draw, text splits without GSAP's weight.
- In code:
  ```sh
  npm i animejs
  ```
  ```js
  import { animate, stagger } from 'animejs';
  import { splitText } from 'animejs/text';
  const { words } = splitText('.lede');
  animate(words, { y: [12, 0], opacity: [0, 1], delay: stagger(30), duration: 500, ease: 'outExpo' });
  ```
  v5 changes: `duration` is read only (use `.stretch()`), string eases like `'steps(4)'` must be imported functions, `stagger` range `start` adds to the first value.
- On screenshot: As GSAP.
- Fails when: Same scroll-fade trap; and `onScroll({ sync })` values were tuned on v4 (the curve changed).

### Other motion tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Lenis 1.3 | Smooth-scroll normaliser | `scroll-narrative` sites where scrub must feel inertial | `npm i lenis`; `new Lenis({ lerp: 0.1 })` and sync to GSAP ticker | Nothing static; check scroll feel in video | Content sites; hijacked scroll annoys readers |
| Theatre.js 0.7 | Visual sequencing editor for JS and Three.js | Cinematic hero with hand-keyed camera | `npm i @theatre/core @theatre/studio` | Keyframed camera path | Anything you could key by hand in a timeline |
| Barba.js 2 / Swup 4 | Page-transition managers for MPA | Astro MPA needing custom page morphs beyond View Transitions | `npm i @barba/core` or `npm i swup` | Transition frame shows the concept, not a crossfade | View Transitions API already does it; prefer native |
| AutoAnimate 0.11 | One-call layout animation for lists | Filtered lists, reorders | `npm i @formkit/auto-animate`; `autoAnimate(el)` | Items slide, not fade | Used as a hover effect |
| Web Animations API | Native `element.animate()`; Baseline widely available | Any imperative tween under 10 lines | `el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0)' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' })` | Same as CSS | You need scrub or timelines; reach for GSAP |
| Rive 2.x | Vector state-machine animation, 60fps, tiny runtime | Interactive mascot, animated mark, hover-reactive icon | `npm i @rive-app/canvas` | Stateful, reacts to input | Decorative loop with no interaction; use video |
| dotLottie 0.83 | Lottie player (`.lottie`, `.json`) via WASM | Designer-supplied After Effects export | `npm i @lottiefiles/dotlottie-web` | Vector animation | Replaces a thing CSS could draw; Lottie files are heavy and generic |

## 3D and WebGL

### Three.js
- What: The WebGL and WebGPU scene graph library. r187. `three/webgpu` renderer is production-ready where supported.
- Fits when: Graphics approach is `3d` and the object is the concept (product, material, data landscape), not a background ornament.
- In code:
  ```sh
  npm i three
  ```
  ```js
  import * as THREE from 'three';
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 4), new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: 0.6 }));
  scene.add(mesh, new THREE.DirectionalLight(0xffffff, 2));
  renderer.setAnimationLoop(() => { mesh.rotation.y += 0.002; renderer.render(scene, cam); });
  ```
  Lazy-load the island below the fold; pause the loop when offscreen (`IntersectionObserver`) and when the tab is hidden (`document.addEventListener('visibilitychange', () => renderer.setAnimationLoop(document.hidden ? null : loop))`); the continuous rotation is uncaused ambient motion, so either tie it to pointer or scroll input or record it in DESIGN.md `## Motion` as the one budgeted moment; honour reduced motion.
- On screenshot: Lighting and material match DESIGN.md colour roles; no default blue-ish studio HDRI.
- Fails when: A floating blob gradient sphere behind the headline. That is `hero-glow` in 3D.

### Other 3D tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| React Three Fiber 9 + drei 10 + postprocessing 3 | Declarative Three in React with helpers and effects | React island, complex scene graph | `npm i three @react-three/fiber @react-three/drei @react-three/postprocessing` | As Three | Bloom and chromatic aberration on everything; that is `neon` |
| Babylon.js 9 | Full engine with physics, GUI, inspector | Game-like interactives | `npm i @babylonjs/core` | As Three | Marketing site; heavy |
| OGL 1.0 | Minimal WebGL library (~tens of KB) | One shader plane, image distortion, ASCII effects | `npm i ogl` | Shader output | Full scenes; no loaders ecosystem |
| PixiJS 8 | 2D WebGL/WebGPU renderer | Sprite-heavy 2D, particle text, pixel surface style | `npm i pixi.js`; `await app.init({ preference: 'webgpu' })` | Crisp 2D | 3D |
| curtains.js 8 | WebGL planes mapped onto DOM images | Hover displacement on gallery images | `npm i curtainsjs` | Image warps follow cursor | The warp is the only idea |
| Spline 2.x runtime | Embedding scenes from the Spline editor | Designer already built a Spline scene | `npm i @splinetool/runtime` | Spline scene | Bundle (multi-MB) on a text site |
| model-viewer 4 | Web component for glTF with AR | Single product model with orbit | `npm i @google/model-viewer`; `<model-viewer src="x.glb" camera-controls>` | Model on page | Custom lighting or shaders needed |
| WebGPU | Next GPU API; not Baseline (web-features: false). Chromium and Safari 26 yes, Firefox partial | Compute-heavy or when Three's `WebGPURenderer` is used with a WebGL fallback | `navigator.gpu ? WebGPURenderer : WebGLRenderer` | Nothing visible | Shipped without fallback |
| GLSL + lygia 1.4 | Shader snippet library (noise, SDF, colour) | Custom material, generative surface | `npm i lygia`; `#include "lygia/generative/snoise.glsl"` with a resolver | Texture you cannot get from CSS | Generic rainbow noise; keep to the palette |
| Blender to glTF + gltf-transform 4.5 | Export `.glb`, then compress | Any shipped model | `npm i -g @gltf-transform/cli && gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp` | Same model, 5 to 20x smaller | Skipped; a 40 MB hero |

## 2D and generative

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Canvas 2D | Native raster drawing | Generative pattern, custom chart, pixel surface | `const ctx = canvas.getContext('2d')`; scale by `devicePixelRatio` | Crisp at 2x | Not resized for DPR; blurry |
| p5.js 2 | Creative-coding sketch API | Generative identity element, sketch-like marks | `npm i p5`; instance mode `new p5(sketch, el)` | One distinctive system, seeded | Random colours; tie to palette with a seed |
| Paper.js 0.17 | Vector scene graph on canvas, boolean ops | Procedural vector shapes, path offsetting | `npm i paper` | Vector precision | Simple shapes; SVG suffices |
| Two.js 0.8 | Renderer-agnostic 2D (SVG, canvas, WebGL) | Animated vector that must export as SVG | `npm i two.js` | Vector | Overkill for static marks |
| Rough.js 4.6 | Hand-drawn look for shapes and SVG | `line-illustration` or `paper` surface styles | `npm i roughjs`; `rough.svg(svgEl).rectangle(...)` | Sketchy strokes, consistent roughness | Mixed with crisp UI; pick one |
| SVG.js 3.2 | SVG DOM manipulation and animation | Building diagrams programmatically | `npm i @svgdotjs/svg.js` | Clean SVG | Hand-written SVG is shorter |
| D3 7 | Data joins, scales, shapes, geo | `data-graphic` approach, real data | `npm i d3`; use `d3-scale`, `d3-shape` with your own SVG | Chart styled from tokens, no default axis ticks | Bar chart with D3 default colours |
| Observable Plot 0.6 | Concise grammar on top of D3 | Fast exploratory charts | `npm i @observablehq/plot` | Readable chart | Marketing chart that needs bespoke style |
| Matter.js 0.20 | 2D rigid-body physics | Draggable, falling type blocks | `npm i matter-js` | Elements settle under gravity | Physics as decoration on a content site |

## Type

### Fontsource (self-hosted open fonts)
- What: npm packages for Google Fonts and other open fonts, variable and static, with CSS. v5.
- Fits when: Any open font; keeps fonts on your origin, no third-party request, DSGVO-clean.
- In code:
  ```sh
  npm i @fontsource-variable/fraunces @fontsource/source-serif-4
  ```
  ```js
  import '@fontsource-variable/fraunces';          // registers "Fraunces Variable"
  import '@fontsource/source-serif-4/400.css';
  import '@fontsource/source-serif-4/400-italic.css';
  ```
  `font-display: swap` is default; set `size-adjust` on the fallback to avoid CLS.
- On screenshot: The display face from DESIGN.md `## Type`, not Inter; weight axis actually used.
- Fails when: Six weights imported "just in case"; subset instead.

### Subsetting (glyphhanger, pyftsubset)
- What: Cut a font to the glyphs the site uses. glyphhanger 7 (npm, crawls pages), fonttools 4.69 (`pyftsubset`, Python).
- Fits when: Licensed foundry fonts the user supplies, or any display face used only in headlines.
- In code:
  ```sh
  pip install fonttools brotli
  pyftsubset Display.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+2013,U+2014,U+2018-201D" \
    --layout-features='kern,liga,ss01' --flavor=woff2 --output-file=display.woff2
  npx glyphhanger https://localhost:4321 --subset=Display.ttf --formats=woff2   # text-driven subset
  ```
- On screenshot: Nothing; `.woff2` under 30 KB per face in the network panel.
- Fails when: Ligatures or small caps vanish because `--layout-features` dropped them.

### Other type tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Fontshare | Indian Type Foundry's free library (Satoshi, General Sans, Clash) | Grotesques that are not Inter | Download, subset, self-host; do not hotlink | Distinct grotesque | Satoshi becomes the new Inter; check `inter-font` rule spirit |
| Google Fonts | Catalogue; use through Fontsource, never the `<link>` embed | Browsing candidates | `fonts.google.com` then Fontsource | n/a | `<link href="fonts.googleapis.com">` leaks visitor IPs (DSGVO) |
| Variable fonts | One file, continuous axes (`wght`, `opsz`, `wdth`) | Optical sizing, animated weight | `font-variation-settings: "opsz" 72` or `font-optical-sizing: auto` | Headline and body cuts differ | Axis animated on hover; `hover-animations` |
| Utopia / `utopia-core` 1.6 | Fluid type and space scale generator | Every site; this skill wraps it | `node scripts/type_scale.mjs --ratio 1.25 --format css` | Type scales smoothly 390 to 1440 | Breakpoint jumps in font size |
| Licensed foundry fonts | Licensed foundry fonts the user supplies | Only when the user supplies files and licence | Subset, self-host, note licence in DESIGN.md `## Type` | Unmistakable voice | Downloaded from a sharing site |

## Colour

### culori and scripts/palette.mjs
- What: culori 4 is the colour maths library (OKLCH, OKLab, interpolation, contrast); `palette.mjs` wraps it per CONTRACTS §4.
- Fits when: Every site; roles in, 11-step scales and contrast report out.
- In code:
  ```sh
  node scripts/palette.mjs --roles surface=#f4efe6,text=#1f1b16,primary=#2f4a6d,accent=#c8552e --format css --strict
  ```
  ```js
  import { oklch, formatHex, wcagContrast, interpolate } from 'culori';
  const ramp = interpolate(['#f4efe6', '#1f1b16'], 'oklch');
  console.log(formatHex(ramp(0.5)), wcagContrast('#1f1b16', '#f4efe6'));
  ```
- On screenshot: Tints share hue and chroma logic; no grey mud at mid-steps.
- Fails when: `--strict` exits 1 and the palette ships anyway.

### Other colour tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Color.js 0.7 | Spec-faithful colour library by CSS WG editors | Gamut mapping, CSS Color 4 edge cases | `npm i colorjs.io` | Correct P3 fallbacks | Simple ramps; culori is lighter |
| chroma.js 3 | Scales and bezier ramps | Legacy code | `npm i chroma-js` | Ramps | OKLCH-first work; use culori |
| Leonardo 1.1 | Adobe contrast-ratio-based scale generator | Scales defined by target contrast, theming | `npm i @adobe/leonardo-contrast-colors` | Steps hit set ratios | Hue drift at ends; check in OKLCH |
| Radix Colors 3 | 12-step scales, reference for step semantics | Learning what step 3 vs 9 means | `npm i @radix-ui/colors` (read, do not ship) | n/a | Shipped as the palette; it is the Radix look |
| APCA (`apca-w3` 0.1.9) | Perceptual contrast (Lc) used by WCAG 3 drafts | Body text Lc >= 60, headlines >= 45 | `npm i apca-w3`; `APCAcontrast(sRGBtoY(text), sRGBtoY(bg))` | Legible thin type | Used to excuse 3:1 WCAG failures on legal pages |

## Icons

### Custom SVG, or one set restroked
- What: Icons are drawn or taken from one open set and then normalised to the design's stroke, size and optical grid. Sets: Phosphor 2.1 (6 weights), Lucide 1.x, Tabler 3, Iconoir 7, Remix Icon 4, Iconify (all sets, one API).
- Fits when: Icons carry meaning (navigation, states). Decorative icons next to every heading are `card-everything` adjacent; drop them.
- In code:
  ```sh
  npm i @phosphor-icons/web          # or lucide, @tabler/icons, iconoir, @remixicon/react, @iconify/json
  ```
  ```css
  .icon { inline-size: 1.25em; block-size: 1.25em; stroke-width: var(--icon-stroke, 1.25); vertical-align: -0.2em; }
  ```
  In Astro import the `.svg` as a component and pass `stroke-width`, `width`, `height`; strip hard-coded `stroke="currentColor"` only if the design uses a second ink.
- On screenshot: Icon stroke matches type stroke; sizes follow the type scale, not 24px everywhere.
- Fails when: Default 24px stroke-2 Lucide set everywhere; slop rule `lucide-default` (yellow). Mixed sets on one page.

## Images and video

### astro:assets and Sharp
- What: Astro's `<Image>` and `<Picture>` components, Sharp 0.35 underneath; build-time resize, AVIF/WebP, enforced `alt`, no CLS.
- Fits when: Every raster image in `src/`.
- In code:
  ```astro
  ---
  import { Picture } from 'astro:assets';
  import hero from '../assets/hero.jpg';
  ---
  <Picture src={hero} formats={['avif', 'webp']} widths={[390, 768, 1440, 2160]}
    sizes="(min-width: 1440px) 1440px, 100vw" alt="Letterpress plate, inked" loading="eager" fetchpriority="high" />
  ```
  Standalone: `npx sharp-cli -i in.jpg -o out.avif resize 1600`.
- On screenshot: Sharp at 2x, no layout shift between first and final paint.
- Fails when: Images in `public/`; they are copied untouched.

### Sources and video

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Image generation API | Only if a key is in the environment; one art-directed style per site, prompt recorded in DESIGN.md `## Graphics language` | Concept needs imagery no stock has | Store prompt + seed next to the file | Consistent grain, palette, lens across all images | Each image a different style; glossy "AI" sheen |
| Unsplash / Pexels | Stock fallback | Placeholder or final if licence noted | Add `- [PLACEHOLDER: photo] at <loc>` to DESIGN.md until replaced; keep attribution in a colophon | Recoloured or duotoned to the palette | Default stock look: smiling team, laptop on desk |
| ffmpeg 8.1 | Video compression | Any looping background or demo clip | `ffmpeg -i in.mov -an -vf "scale=1440:-2,fps=30" -c:v libvpx-vp9 -b:v 0 -crf 34 loop.webm && ffmpeg -i in.mov -an -vf "scale=1440:-2,fps=30" -c:v libx264 -crf 24 -pix_fmt yuv420p -movflags +faststart loop.mp4` | `<video autoplay muted loop playsinline>` with `poster` | Autoplay with sound; no `prefers-reduced-motion` pause |

## Content (optional)

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| MDX (`@astrojs/mdx` 8) | Markdown with components | Long-form with embedded figures | `npx astro add mdx` | Prose with bespoke figures | Components used as layout hacks |
| Astro content collections | Typed frontmatter, `glob` loader, Zod schema | Any repeated content type | `defineCollection({ loader: glob({...}), schema })` | n/a | Schema skipped; broken builds later |
| Sanity 8 client | Hosted structured content, GROQ | Editor team, live preview | `npm i @sanity/client` | n/a | Static one-off site |
| Storyblok 7 client | Visual editor CMS | Marketing teams | `npm i storyblok-js-client` | n/a | As above |
| Payload 3 | Self-hosted TS CMS (Next-based) | Own the data, need auth | `npx create-payload-app` | n/a | Static brochure |
| Decap CMS 3 | Git-backed CMS UI | Markdown repo, no server | `npm i decap-cms-app` | n/a | Many editors concurrently |

## Design tooling (optional)

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Figma via connector | Read frames, tokens, export SVG when a Figma MCP is attached | User has a Figma file | Pull variables into DESIGN.md tables | Build matches frame | Treated as the source of truth over DESIGN.md |
| Style Dictionary 5 | Token transform pipeline (JSON to CSS, iOS, Android) | Multi-platform token delivery | `npm i -D style-dictionary` | n/a | One website; `palette.mjs` CSS is enough |
| Storybook 11 | Component workbench | Design system with 30+ components | `npx storybook@latest init` | n/a | Small site; maintenance cost |

## Research

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Web search and fetch | Competitor and reference scan | Stage 1 and 2 | Built-in tools | n/a | Copying a competitor's layout |
| `scripts/screenshot.mjs` | Playwright captures of competitor pages at the three widths | Panel needs evidence of the category look to avoid it | `node scripts/screenshot.mjs https://competitor.tld --out review/refs --name comp1` | Side-by-side grid for the panel | Captures used as mood board instead of as what to differ from |

## Review

### Playwright at 390, 768, 1440 (scripts/screenshot.mjs, scripts/checks.mjs)
- What: Playwright 1.66 is npm latest; the skill's package.json pins 1.65.1 (bump together with browsers). `screenshot.mjs` captures; `checks.mjs` runs axe-core (`@axe-core/playwright` 4.14), contrast, `html-validate` (11 is npm latest; the skill pins ^9.5.2), internal links, optional Lighthouse. Exit codes per CONTRACTS §4.
- Fits when: Every round of Stage 8, and before any "it's live" claim (screenshot first, then say so).
- In code:
  ```sh
  node scripts/screenshot.mjs http://localhost:4321 --out review/r1 --widths 390,768,1440 --name home
  node scripts/checks.mjs http://localhost:4321 --out review/r1 --lighthouse --json
  node scripts/slop_lint.mjs src --design DESIGN.md --json
  ```
- On screenshot: The three widths read as one design; the 390 frame is not a stacked version of 1440 but a composed small page.
- Fails when: Only 1440 is checked; most slop and overflow bugs live at 390.

### Other review tools

| Tool | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| Vision critique | Model reads the screenshots against review-rubric.md | Every round | Feed `review/r<n>/*.png` to the reviewer with the rubric | n/a | Reviewer sees only code |
| pa11y 10 | CLI accessibility runner (axe or HTML_CS) | CI second opinion | `npx pa11y http://localhost:4321` | n/a | Replaces manual keyboard test |
| Lighthouse CI 0.17 | Perf, a11y, SEO budgets in CI | Every deploy | `npx @lhci/cli autorun` | n/a | Scores chased with lazy-loading the hero |
| html-validate 11 | Spec-level HTML validation | In `checks.mjs` | `npx html-validate dist/**/*.html` | n/a | Warnings ignored |
| linkinator 8 | Broken link crawler | Before deploy | `npx linkinator dist --recurse` | n/a | External links only checked |
| Stylelint 18 | CSS lint; enforce tokens | Plain CSS projects | `npm i -D stylelint stylelint-config-standard`; add `declaration-property-value-disallowed-list` for raw hex | n/a | Config never tightened past standard |
| `scripts/slop_lint.mjs` | Rules from `references/slop-rules.yaml`; red fails, yellow over threshold fails, waivers from DESIGN.md | Every round | See above | n/a | Waiving a non-waivable rule; reported as `invalid-waiver` |

## Delivery (optional)

Static output from Astro deploys anywhere; pick by where the user already has an account.

| Tool | What | In code |
|---|---|---|
| Vercel (CLI 69) | Zero-config Astro, preview URLs | `npx vercel` |
| Netlify (CLI 27) | Zero-config, forms, redirects file | `npx netlify deploy --prod --dir dist` |
| Cloudflare Pages (wrangler 4) | Edge CDN, generous free tier | `npx wrangler pages deploy dist` |
| GitHub Pages | Free for public repos | `withastro/action` workflow, set `site` and `base` in config |

## Verified on 2026-12-13

npm rows were read from `https://registry.npmjs.org/<pkg>/latest` (the `version` field). Doc URLs are listed where an API or policy was checked, not only a version.

| Tool | Version | Source URL |
|---|---|---|
| astro, next, nuxt, @sveltejs/kit, @11ty/eleventy, @builder.io/qwik, vite | 7.5.1, 16.5.1, 4.7.1, 3.5.2, 3.1.8, 1.20.5, 8.4.2 | npm registry |
| react-router | 8.5.4 latest; `version-7` dist-tag 7.18.7 | https://registry.npmjs.org/react-router |
| tailwindcss, @tailwindcss/vite | 4.3.5 | npm registry; `@theme`, `--*: initial`, `--color-*: initial` at https://tailwindcss.com/docs/theme |
| open-props, unocss, @pandacss/dev, @vanilla-extract/css, sass, lightningcss | 1.7.23, 66.14.0, 2.7.0, 1.21.3, 1.109.0, 1.33.0 | npm registry |
| CSS feature support (grid, subgrid, container queries, layers, nesting, :has, clamp, scroll-driven, view transitions, anchor positioning, text-wrap balance, WebGPU, WAAPI) | web-features 3.50.0 data.json | https://registry.npmjs.org/web-features/latest |
| @base-ui/react | 1.9.0 | npm registry; install and portal setup at https://base-ui.com/react/overview/quick-start |
| @base-ui-components/react (superseded) | 1.0.0-rc.0, last publish 2025-12-04 | https://registry.npmjs.org/@base-ui-components/react |
| @radix-ui/react-dialog, @ark-ui/react, react-aria-components, @headlessui/react, bits-ui, shadcn | 1.3.4, 5.40.3, 1.23.0, 2.2.10, 2.24.1, 4.24.1 | npm registry |
| gsap | 3.15.1; all plugins free, private registry retired, needs >= 3.13 | npm registry; https://gsap.com/pricing/ ; https://gsap.com/docs/v3/Installation/ |
| motion | 15.0.2; `whileInView`, `useScroll`, `useTransform` | npm registry; https://motion.dev/docs/react-scroll-animations |
| animejs | 5.0.1 (5.0.0 published 2026-12-01); `animate`, `splitText`, `stagger`, subpath imports | npm registry; https://animejs.com/documentation/getting-started/module-imports ; https://github.com/juliangarnier/anime/wiki/Migrating-from-v4-to-v5 |
| lenis, @theatre/core, @barba/core, swup, @formkit/auto-animate, @rive-app/canvas, @lottiefiles/dotlottie-web | 1.3.30, 0.7.2, 2.10.3, 4.10.0, 0.11.0, 2.59.0, 0.83.2 | npm registry |
| three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, @babylonjs/core | 0.187.0, 9.8.2, 10.7.9, 3.2.2, 9.39.0 | npm registry |
| ogl, pixi.js, curtainsjs, @splinetool/runtime, @google/model-viewer, lygia | 1.0.11, 8.23.0, 8.1.6, 2.0.248, 4.4.0, 1.4.1 | npm registry |
| @gltf-transform/cli | 4.5.1; `optimize --compress draco --texture-compress webp` | npm registry; https://gltf-transform.dev/cli |
| p5, paper, two.js, roughjs, @svgdotjs/svg.js, d3, @observablehq/plot, matter-js | 2.4.0, 0.17.0, 0.8.26, 4.6.6, 3.2.10, 7.9.2, 0.6.19, 0.20.0 | npm registry |
| @fontsource/* (checked @fontsource/inter), glyphhanger, utopia-core | 5.3.2, 7.3.0, 1.6.0 | npm registry |
| fonttools (pyftsubset) | 4.69.1 | https://pypi.org/pypi/fonttools/json |
| culori, colorjs.io, chroma-js, @adobe/leonardo-contrast-colors, @radix-ui/colors, apca-w3 | 4.0.2, 0.7.1, 3.3.0, 1.1.0, 3.0.0, 0.1.9 | npm registry |
| @phosphor-icons/web, lucide, @tabler/icons, iconoir, @remixicon/react, @iconify/json | 2.1.2, 1.91.0, 3.58.0, 7.12.2, 4.9.0, 2.2.569 | npm registry |
| sharp | 0.35.6 | npm registry; default Astro image service per https://docs.astro.build/en/guides/images/ |
| astro:assets `<Image>` / `<Picture>` | Astro 7 docs (formats, widths, sizes, responsiveStyles) | https://docs.astro.build/en/guides/images/ |
| ffmpeg | 8.1.2 | local `ffmpeg -version` |
| @astrojs/mdx, @sanity/client, storyblok-js-client, payload, decap-cms-app | 8.2.0, 8.18.0, 7.9.1, 3.96.0, 3.19.0 | npm registry |
| style-dictionary, storybook | 5.8.0, 11.0.5 | npm registry |
| playwright, @axe-core/playwright, pa11y, @lhci/cli, html-validate, linkinator, stylelint | 1.66.0 (skill package.json pins 1.65.1), 4.14.1, 10.0.0, 0.17.0, 11.29.0 (skill package.json pins ^9.5.2), 8.1.0, 18.2.0 | npm registry |
| vercel, netlify-cli, wrangler | 69.1.0, 27.29.0, 4.173.1 | npm registry |
| Fontshare, Google Fonts, Unsplash, Pexels, Figma connector, GitHub Pages action, image generation APIs | services, no version to pin | unverified (not fetched this run) |
