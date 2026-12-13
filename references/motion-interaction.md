# Motion and interaction
Stage: 6 Motion designer. Read for: deciding the one moving thing on a page, timing it, coding it with transform and opacity only, and writing the `## Motion` section of DESIGN.md.

Output of this stage is the `## Motion` section of DESIGN.md. Keep these lines (the first uses the motion-character vocabulary from CONTRACTS §3):

```
## Motion
- Character: one-load-moment            none | one-load-moment | scroll-narrative | hover-only | kinetic-type | path-draw | ambient | mechanical
- Moment: hero headline lines rise from a mask, 60 ms stagger, 520 ms total
- Budget: load sequence (hero only); press and focus micro-interactions; everything else static
- Reduced motion: opacity-only crossfade, 200 ms
- Waivers needed: none                   list scroll-fade here if the moment uses view() or ScrollTrigger
```

Slop rules that bind this stage: `scroll-fade`, `hover-animations`, `animated-arrows`, `pulsing-dot`. Read their `dont` lines in slop-rules.yaml before proposing anything.

## Principles

### Disney's twelve, applied lightly
- What: Squash and stretch (deform under force), anticipation (small move before the main one), staging (one clear idea in frame), straight-ahead vs pose-to-pose (improvise vs keyframe), follow through and overlapping action (parts stop at different times), slow in and slow out (ease), arcs (curved paths), secondary action (supporting motion), timing (frames per idea), exaggeration, solid drawing (volume), appeal. On the web four carry the weight: slow in and slow out (easing), timing (duration), staging (one subject moving at a time), follow through and overlapping action (stagger, exit after enter).
- Fits when: every project. These four are the whole theory you need.
- In code: easing is `animation-timing-function` or `transition-timing-function`; timing is `duration`; staging is one `animation` on one subtree; overlap is `animation-delay` per child.
- On screenshot: a 3-frame strip at 0 ms, mid, end shows the subject in a different place or opacity each frame and nothing else moved.
- Fails when: squash, stretch or exaggeration touch UI. Buttons that bulge and cards that wobble read as toys.

### Purpose over decoration
- What: motion answers one of four questions: where did this come from, where did it go, what changed, what can I do next. If none applies, do not animate.
- Fits when: deciding whether a given element moves at all.
- In code: before writing a keyframe, write the question it answers in a CSS comment above it. If you cannot, delete the rule.
- On screenshot: the still frame makes sense without the motion. Content is present, legible and in its final place.
- Fails when: sections fade in on scroll (slop `scroll-fade`), icons bounce idle, arrows nudge on hover (slop `animated-arrows`).

### One choreographed moment per page
- What: each page gets one designed sequence that belongs to the concept. The hero load, a scroll narrative in one section, a path drawing in a diagram. Not all three.
- Fits when: the concept has a noun that moves (a page turning, ink spreading, a ledger line being ruled). The moment demonstrates the noun.
- In code: one `@keyframes` family or one GSAP timeline, scoped to one container. Grep the CSS: if more than one block uses `animation:` on content (not on buttons), you have two moments.
- On screenshot: the 3-frame strip of the moment tells a small story; every other region is identical across the three frames.
- Fails when: a second section also animates "because it looked empty". Fix the emptiness with content or scale, not motion.

### Motion budget
- What: per page, exactly: one load sequence OR one scroll narrative (never both), plus micro-interactions on press and focus (and hover where a pointer exists). Everything else static. Write this line into DESIGN.md `## Motion` as `- Budget:`.
- Fits when: always. A page with `Character: none` has only the micro-interactions.
- In code: `animation` appears in at most one content block; `transition` appears only on `a, button, input, [role=button], summary` and their pseudo-elements; no `IntersectionObserver` unless a waiver exists.
- On screenshot: full-page screenshot at 1440 and 390 is identical with and without JavaScript, except the hero of a load-sequence page captured mid-animation.
- Fails when: the budget is spent on a hero load and the team then asks for "a little life" lower down. The answer is no.

## Timing

### Duration bands
- What: 150 to 400 ms for UI. 150 to 200 ms for state changes on small things (button press, toggle, tooltip). 250 to 400 ms for things that move across space (menu open, panel slide, card expand). The one choreographed moment may run 600 to 1200 ms total, built from staggered 300 to 500 ms parts. Nothing in UI runs under 100 ms (reads as a flicker) or over 500 ms in isolation (reads as waiting).
- Fits when: every transition or keyframe you write.
- In code:
  ```css
  :root {
    --dur-fast: 160ms;   /* press, toggle, focus ring */
    --dur-base: 240ms;   /* hover reveal, tooltip, small slide */
    --dur-slow: 380ms;   /* panel, dialog, menu */
    --dur-moment: 900ms; /* the one choreographed sequence, total */
  }
  ```
- On screenshot: a 3-frame strip at 0, 50 and 100 percent of `--dur-base` shows a clear middle state; if frame 2 looks like frame 1 or frame 3, the duration is wrong for the distance.
- Fails when: everything uses one value (usually 300 ms) regardless of distance; a dialog takes 800 ms to open; a hover takes 50 ms and strobes.

### Easing curves
- What: four named curves, declared once as custom properties. Enter uses an ease-out (fast start, soft landing). Exit uses an ease-in (soft start, fast leave). Moves from A to B on screen use ease-in-out. Playful or physical UI uses a spring, approximated with CSS `linear()`.
- Fits when: `--ease-out` for anything appearing; `--ease-in` for anything disappearing; `--ease-move` for reordering, sliding panels, FLIP; `--ease-spring` only when the concept is physical or toy-like and the element is small.
- In code:
  ```css
  :root {
    --ease-out:    cubic-bezier(0.22, 1, 0.36, 1);      /* quint-ish out: enter, reveal */
    --ease-in:     cubic-bezier(0.64, 0, 0.78, 0);      /* quint-ish in: exit, dismiss */
    --ease-move:   cubic-bezier(0.83, 0, 0.17, 1);      /* in-out: move A to B */
    --ease-spring: linear(0, 0.006, 0.025 2.8%, 0.101 6.1%, 0.539 18.9%, 0.721 25.3%,
                   0.849 31.5%, 0.937 38.1%, 0.968 41.8%, 0.991 45.7%, 1.006 50.1%,
                   1.015 55%, 1.017 63.9%, 1.001);    /* slight overshoot, settles */
  }
  ```
  `linear()` easing is Baseline (all engines since 2023); generate exact spring points with a linear() easing generator rather than hand-typing. Not re-verified on MDN this session.
- On screenshot: in a 3-frame strip of an enter, frame 2 is already past the midpoint (ease-out covers most distance early). For an exit, frame 2 has barely moved.
- Fails when: `ease` (the CSS default) or `linear` on anything that moves across space; a spring on a dialog or a page element larger than a button; an ease-in on something appearing (it lurches into place).

### Stagger
- What: children of one group start 30 to 60 ms apart, same duration and easing each. Total group time stays under the moment budget: 8 lines at 50 ms stagger plus 400 ms duration is 750 ms.
- Fits when: lines of a headline, items of a list, cells of a grid, segments of a path. Always within the one choreographed moment, never on every list on the page.
- In code:
  ```css
  .hero-line { animation: rise 420ms var(--ease-out) both; animation-delay: calc(var(--i) * 50ms); }
  ```
  Set `--i` inline per element or via `:nth-child`. In GSAP: `stagger: 0.05`.
- On screenshot: frame 2 of the strip shows a diagonal or cascade: early children arrived, late children still in transit.
- Fails when: stagger exceeds 100 ms (reads as a slideshow); stagger applied to more than ~12 items (tail waits too long; cap the delay with `min()`).

### Choreography
- What: order of entry follows reading order and dependency: ground first (background, rules), then container, then headline, then supporting text, then controls. Exits reverse: controls go first, ground last. Overlap by starting the next element at roughly 40 percent of the previous one's duration, not after it ends.
- Fits when: the page-load sequence; dialog open and close; a panel with several parts.
- In code: a GSAP timeline with position offsets (`"-=0.25"`) or CSS `animation-delay` values written in a comment as a timeline: `0 ms ground, 80 ms headline, 200 ms deck, 320 ms CTA`.
- On screenshot: frame 1 shows ground and nothing else legible; frame 2 shows headline landed and deck mid-flight; frame 3 shows everything.
- Fails when: everything starts at 0 ms (a single pop); or each element waits for the previous to finish (a slow march).

### Enter and exit asymmetry
- What: exit is faster than enter, roughly 0.6 to 0.75 of the enter duration, and uses the ease-in curve. People want things gone the moment they dismiss them; they want arriving things to land softly.
- Fits when: menus, dialogs, tooltips, toasts, expanded rows.
- In code:
  ```css
  dialog[open]       { animation: in  var(--dur-slow) var(--ease-out); }
  dialog.is-closing  { animation: out calc(var(--dur-slow) * 0.65) var(--ease-in) forwards; }
  ```
- On screenshot: not visible in a still; in a strip, the exit strip reaches invisibility one frame earlier than the enter strip reached full.
- Fails when: close takes as long as open; or exit uses ease-out and seems to hesitate before leaving.

## Techniques

### Page-load sequence
- What: the hero assembles once on first paint. Typical: headline lines rise from a clip mask, deck fades 100 ms later, CTA last. Nothing below the fold animates.
- Fits when: `Character: one-load-moment`. Type-led heroes, poster layouts, editorial covers.
- In code: CSS only. `@keyframes rise { from { transform: translateY(110%); } }` on each line inside `overflow: clip` wrappers, delays via `--i`. Add `animation-fill-mode: both`. Guard the whole block with `@media (prefers-reduced-motion: no-preference)`.
- On screenshot: the full-page screenshot taken after load is identical to the static design; a strip at 0, 300, 900 ms shows the assembly.
- Fails when: the sequence delays LCP (the hero image or headline is the LCP element: it must be painted, even mid-animation, within 2.5 s); when fonts load after the split and lines reflow; when it replays on every in-app navigation.

### Scroll-linked narrative
- What: one section's animation progress is driven by scroll position instead of time. Diagram assembling as you pass, a product rotating, a chart drawing in.
- Fits when: `Character: scroll-narrative`. The content is sequential and benefits from the reader controlling the pace.
- In code: CSS scroll-driven animations. `animation-timeline: scroll()` (progress of a scroller) or `animation-timeline: view()` (visibility of the subject). MDN marks `animation-timeline` Baseline 2026 Newly available (works across latest browsers since October 2026; older browsers show the static end state if you set `animation-fill-mode: both` and sensible defaults). Declare `animation-timeline` after the `animation` shorthand or the shorthand resets it.
  ```css
  @media (prefers-reduced-motion: no-preference) {
    .diagram path { animation: draw linear both; animation-timeline: view(); animation-range: entry 20% cover 60%; }
  }
  ```
  Slop rule `scroll-fade` flags `animation-timeline: view(` and `ScrollTrigger` and `IntersectionObserver`. A scroll narrative therefore needs a `## Slop waivers` line `- scroll-fade: <section> is the one choreographed moment; content is present on arrival, only the diagram progresses` and it must be the page's only moment (no load sequence). `scroll()` on the root is not flagged but still spends the budget.
- On screenshot: a 3-frame strip at scroll positions 0, 50, 100 percent of the section shows progress; the text in the section is fully present in all three frames.
- Fails when: text or whole sections fade or slide in on scroll (that is `scroll-fade`, no waiver reason survives review); when the animated thing is the content itself rather than an illustration of it; when more than one section is driven.

### Pinning
- What: an element stays fixed while the surrounding content scrolls past it, then releases.
- Fits when: a scroll narrative with a stable subject and changing captions; a table of contents beside long prose.
- In code: `position: sticky; top: 0` inside a tall parent. No JavaScript. Height of the parent sets the pin duration. Pair with `animation-timeline: scroll()` on the parent for the progress.
- On screenshot: at three scroll positions the pinned element is in the same viewport place and the text beside it differs.
- Fails when: the pinned area is taller than the viewport at 390 px (the release never comes); when a sticky header plus a sticky element eat the viewport.

### Parallax
- What: layers move at different scroll speeds to suggest depth.
- Fits when: a full-bleed photographic hero with a foreground subject on a separate layer, or a poster concept with cut-out shapes. Rarely otherwise.
- In code: `transform: translateY()` only, driven by `animation-timeline: scroll()`, never by a scroll event handler writing `top`. Depth difference 10 to 25 percent of scroll distance; more looks like a bug.
- On screenshot: at two scroll positions the background has moved less than the foreground; neither has gaps or seams at the edges (oversize the slower layer).
- Fails when: text is on a parallax layer (reading while it drifts); when it runs on mobile where the viewport resize fights it; when `background-attachment: fixed` is used (not composited on iOS).

### Text splitting
- What: split a headline into lines, words or characters so each can be animated with stagger.
- Fits when: `Character: kinetic-type` or a load sequence on a type-only hero.
- In code: GSAP SplitText, free since GSAP 3.13 (the whole GSAP library, plugins included, is free as of 2025 under Webflow; verified at gsap.com/pricing). `SplitText.create(el, { type: "lines", mask: "lines", autoSplit: true, onSplit: self => gsap.from(self.lines, { yPercent: 100, duration: 0.42, stagger: 0.05, ease: "power3.out" }) })`. It sets `aria-label` on the parent and `aria-hidden` on fragments by default. Call inside `document.fonts.ready.then()`. Avoid `text-wrap: balance` on the split element. CSS-only alternative: wrap lines by hand in `<span>` inside `overflow: clip` wrappers when the copy is fixed.
- On screenshot: fragments are invisible in markup inspection of the still (no `<div>` per letter in the accessibility tree); the strip shows lines arriving in order.
- Fails when: splitting into characters on body text; splitting before fonts load; splitting an `<h1>` without the aria handling (screen readers spell it out).

### SVG path drawing
- What: a line illustration draws itself using stroke dash offset.
- Fits when: `Character: path-draw`, line-illustration or diagram graphics approach; a signature or a route on a map.
- In code: `stroke-dasharray: var(--len); stroke-dashoffset: var(--len);` then animate `stroke-dashoffset` to 0. Get `--len` from `path.getTotalLength()` once, or use `pathLength="1"` on the path and animate from 1 to 0. GSAP DrawSVG does this with per-segment control.
- On screenshot: frame 1 shows the illustration partially drawn with no stray dots; frame 3 is identical to the static SVG.
- Fails when: strokes with round caps show dots at 0 percent (start the offset slightly past 100 percent); when fills pop in at the end without their own fade; when the path draws on every scroll pass.

### FLIP layout transitions
- What: First, Last, Invert, Play. Measure the element before and after a layout change, apply the inverse transform, then transition to identity. Lets layout changes animate with transforms only.
- Fits when: reordering a list, expanding a card into a detail, a filter changing a grid.
- In code: GSAP Flip: `const state = Flip.getState(items); /* change DOM */ Flip.from(state, { duration: 0.38, ease: "power2.inOut" })`. Manual: `getBoundingClientRect()` before and after, set `transform: translate(dx, dy) scale(sx, sy)`, force a reflow, then remove the transform under a `transition`.
- On screenshot: mid-frame shows items on the way between slots with no overlap artefacts; final frame matches the static layout exactly.
- Fails when: it is used for a one-off hover (overkill); when the element has `border-radius` and scale distorts it (animate `clip-path` or use two-element technique).

### Page and view transitions
- What: the browser snapshots old and new states and crossfades or morphs shared elements between them.
- Fits when: multi-page sites where a card on an index becomes the hero on a detail page; any navigation where continuity helps orientation.
- In code: cross-document, CSS only: `@view-transition { navigation: auto; }` in both documents, same origin. Name shared elements with `view-transition-name: hero-image`. Same-document: `document.startViewTransition(() => update())`. MDN marks `@view-transition` Baseline 2026 Newly available (across latest browsers since December 2026); older browsers simply navigate. Customise with `::view-transition-old(root)` and `::view-transition-new(root)` keyframes; keep them within `--dur-slow`. Wrap in `@media (prefers-reduced-motion: no-preference)` or set the transition durations to 0 under reduce.
- On screenshot: not visible in stills; a strip across a navigation shows the shared image sliding and resizing between its two positions while unrelated content crossfades.
- Fails when: every element gets a `view-transition-name` (slow and noisy); names collide (two elements with the same name abort the transition); when it is used to hide slow page loads.

### Hover reveals
- What: extra information appears on hover: a caption on an image, a second image, a definition under a term.
- Fits when: desktop-heavy audiences, galleries, indexes. Must have a non-hover path: the same content reachable by focus and by tap.
- In code: `:hover, :focus-within` together. Transition `opacity` and `transform` only, `--dur-base`, `--ease-out`. On touch, show the caption statically or on tap (`@media (hover: none) { .caption { opacity: 1 } }`).
- On screenshot: at 390 px the caption is visible without interaction; at 1440 px the still shows nothing, the hover still shows the caption.
- Fails when: hover scales the whole card (`hover:scale-105`, slop `hover-animations`); when content exists only on hover; when `transition: all` is used (slop `hover-animations` counts it).

### Magnetic buttons
- What: a button drifts a few pixels toward the pointer as it nears, and snaps back on leave.
- Fits when: one primary CTA on a bold or playful concept with a pointer audience. At most one per page.
- In code: `pointermove` on a wrapper larger than the button, set `transform: translate()` on the button with a max offset of about 8 px, spring back with `--ease-spring`. Gate with `@media (pointer: fine) and (prefers-reduced-motion: no-preference)` via `matchMedia` before adding listeners.
- On screenshot: nothing in a still; a strip with the cursor approaching shows the button offset toward it by a few pixels, label unchanged.
- Fails when: applied to nav links or every button; when the offset exceeds the button's own padding; when it runs on touch devices.

### Custom cursors
- What: replace or augment the pointer: a circle that grows over links, a label that reads "Open" over a gallery item.
- Fits when: `pointer: fine` only, portfolio or gallery concepts, and the cursor carries information (what clicking will do).
- In code: `cursor: none` on the body only inside `@media (pointer: fine)`; a fixed `div` following `pointermove` through `transform: translate3d()`, lerped each frame. Keep the native cursor on form fields and text (`cursor: auto` there). Never hide the cursor without the replacement rendered.
- On screenshot: the still shows the custom cursor over a link with its label; over body text the native I-beam.
- Fails when: it lags the pointer (lerp factor too low); when it hides the cursor on touch laptops in tablet mode; when it is decorative with no state change.

### 3D tilt
- What: a card rotates slightly on X and Y following the pointer, as if lit from the viewer.
- Fits when: a single product or cover image on a concept with a physical object (a card, a book, a device). One element.
- In code: `transform: perspective(800px) rotateX() rotateY()`, max 6 to 8 degrees, update on `pointermove`, reset on leave with `--dur-base`. Gate on `pointer: fine` and reduced motion.
- On screenshot: a still with the cursor off-centre shows the card tilted a few degrees, the shadow (if any) shifted the opposite way.
- Fails when: tilt applies to grids of cards; when text sits on the tilting surface (legibility drops); when degrees exceed 10.

### Image distortion in WebGL
- What: a shader warps or ripples an image on hover or scroll.
- Fits when: the concept is liquid, fabric, glass or signal, and the site has one hero image to spend it on. curtains.js or OGL in one line of setup; both small; one plane, one fragment shader, uniforms driven by pointer or scroll.
- In code: load the library only after the image is in view and `pointer: fine` matches; fall back to the plain `<img>` (which must already be in the DOM for LCP and alt text).
- On screenshot: the still is the plain image; a strip during hover shows the warp and then the image settling back.
- Fails when: the canvas replaces the `<img>` (no alt, no LCP); when the effect runs continuously (battery); when it is one of two moments.

### Scroll snapping
- What: the scroller stops at defined points: slides, chapters, a horizontal gallery.
- Fits when: `horizontal-scroll` layout structure or a chaptered narrative with viewport-height sections. Content per snap point must fit at 390 by 660.
- In code: `scroll-snap-type: y proximity` (not `mandatory` for the main document, it traps readers who want to stop mid-section); children `scroll-snap-align: start`. Horizontal galleries: `scroll-snap-type: x mandatory` with `overflow-x: auto` and visible arrow buttons.
- On screenshot: at 390 px a section boundary sits exactly at the viewport top after a scroll; no content is cut at the bottom.
- Fails when: `mandatory` on the document; when a section is taller than the viewport; when snapping hides the scrollbar and the keyboard cannot move the gallery.

### Marquee
- What: a horizontal strip of text or logos scrolling continuously.
- Fits when: `Character: ambient`, a ticker of true data (opening hours, dates, a repeated statement). Not for client logos you do not have permission for (slop `fake-testimonials` adjacent).
- In code: CSS only. Duplicate the track once in markup (`aria-hidden="true"` on the copy), `animation: marquee 30s linear infinite` on the wrapper translating `-50%`, `:hover { animation-play-state: paused }`, and inside the reduced-motion guard. Speed around 40 to 60 px per second.
  ```css
  @media (prefers-reduced-motion: no-preference) {
    .marquee__track { animation: marquee 32s linear infinite; }
    .marquee:hover .marquee__track, .marquee:focus-within .marquee__track { animation-play-state: paused; }
  }
  @keyframes marquee { to { transform: translateX(-50%); } }
  ```
- On screenshot: the strip reads as a complete line with no gap at the seam; under reduced motion it is a static line, not empty.
- Fails when: the seam gaps (track not duplicated or widths differ); when it contains links (unreachable by keyboard while moving); when it is the second moment.

### Micro-interactions on press and focus
- What: the small acknowledgements that controls give: a button darkens and sinks 1 px on press, a focus ring appears, a checkbox tick draws, a toggle slides.
- Fits when: every interactive element, on every page, regardless of `Character`. These are outside the one-moment budget.
- In code: transition named properties only, `--dur-fast`, `--ease-out`:
  ```css
  .btn { transition: background-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out); }
  .btn:active { transform: translateY(1px); }
  .btn:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }
  ```
  Hover changes colour or underline, not scale or shadow.
- On screenshot: a still with a focused button shows a ring of 3:1 contrast against its surroundings; a pressed button is visibly darker.
- Fails when: hover lifts or scales (slop `hover-animations`), arrows nudge (slop `animated-arrows`), a green dot pulses as "live" without state behind it (slop `pulsing-dot`), or non-interactive elements react to hover at all.

## Always

### prefers-reduced-motion as opt-in
- What: motion is written inside `@media (prefers-reduced-motion: no-preference)`. The default stylesheet has no motion. Reduced motion is not a removal pass; it is the base state.
- Fits when: every file with `animation` or `transition` of transform.
- In code:
  ```css
  /* base: static, final positions */
  @media (prefers-reduced-motion: no-preference) {
    .hero-line { animation: rise 420ms var(--ease-out) both; }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-line { animation: fade 200ms ease-out both; }   /* optional: opacity-only substitute */
  }
  ```
  In JS: `const motionOK = matchMedia("(prefers-reduced-motion: no-preference)").matches;` and skip timelines when false. GSAP: `gsap.matchMedia()` with the same query.
- On screenshot: run screenshot.mjs with the emulated media feature set to reduce (Playwright `page.emulateMedia({ reducedMotion: "reduce" })`); the page is complete and still.
- Fails when: `* { animation: none !important }` is bolted on at the end (kills needed state transitions and leaves elements at opacity 0 if keyframes set the start state).

### No motion that blocks reading
- What: text is readable the moment it is on screen. Motion happens to things around text, or to text for under half a second once.
- Fits when: judging any animation touching type.
- In code: no `animation-delay` above 400 ms on anything containing text; no infinite animation on text except a marquee; no scroll-driven opacity on paragraphs.
- On screenshot: a screenshot at 1 s after load shows every line of copy at full opacity.
- Fails when: paragraphs fade in as they enter the viewport; a headline cycles words; a typewriter effect types the value proposition.

### Animate only transform, opacity, clip-path, filter
- What: these four are handled by the compositor without layout or paint of neighbours. `width`, `height`, `top`, `left`, `margin`, `padding`, `font-size`, `border-width` trigger layout for the whole subtree every frame and drop below 60 fps on mid-range phones.
- Fits when: every keyframe and transition.
- In code: `transition: transform, opacity` instead of `transition: all` (also slop `hover-animations`). Expand with `transform: scaleY()` or `clip-path: inset()`, never `height`. Move with `translate`, never `left`. For height-to-auto, use `grid-template-rows: 0fr` to `1fr` (one layout per frame but on a single element) or `interpolate-size: allow-keywords` where supported, and accept it is not compositor-only.
- On screenshot: DevTools Performance recording shows green (painting) and purple (layout) bars absent during the animation; only compositing.
- Fails when: a `box-shadow` is transitioned on hover (paint every frame; use a pseudo-element with opacity); `filter: blur()` animates on a large area (expensive; keep under 20 px and small).

### 60 fps check
- What: record the moment in Chrome DevTools Performance with CPU throttled 4x; frames must stay under 16.7 ms. Check once on a phone.
- Fits when: before signing off the `## Motion` section.
- In code: `will-change: transform` only on the element about to animate, added on `pointerenter` or just before the sequence and removed after; never on dozens of elements or in a global rule (each creates a compositor layer and memory). Keep animated subtrees small; a `contain: paint` on the animated container limits invalidation.
- On screenshot: the Performance panel screenshot shows a flat frame chart with no red frame markers during the moment; the Layers panel shows a handful of layers, not hundreds.
- Fails when: `will-change` is sprinkled on `*` or on every card; when a 4x throttled recording shows long frames and the fix is to shorten the duration (it is not: cut the paint).
