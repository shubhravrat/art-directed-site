# Layout
Stage: 3 Art director, 7 Front-end engineer (§responsive). Read for: the grid system, the composition, and the alternatives to a hero-cards-footer stack; §responsive for how the composition survives narrow screens.

Vocabulary ids in this file (hero, nav, features, footer, layout structure) are the exact values `DESIGN.md ## Layout structure` and `roll_axes.mjs` use. Do not rename them.

Rules that hold for every item below:
- Pick one system, one composition, one hero, one nav, one features presentation, one footer. Write them in DESIGN.md before any markup exists.
- Section rhythm is a design decision. A page that is N equal bands of `padding: 6rem 0` has no rhythm and reads as generated.
- Slop rules that live in this file's territory: `card-everything` (yellow, threshold 6), `three-cards` (yellow, 2), `bento-grid` (red, waivable only with a DESIGN.md reason), `soft-radius` (yellow, 8), `drop-shadows` (yellow, 4), `numbered-sections` (yellow, 3), `left-border` (yellow, 2), `pill-above-headline` (red). Every composition below is written to stay clear of them.

## Systems

### 12-column and custom grids
- What: A fixed count of equal columns with gutters, items span by `grid-column: span n` or line numbers. 12 is the convention because it divides by 2, 3, 4, 6. Custom counts (5, 7, 9, 14) produce proportions a reader has not seen a thousand times.
- Fits when: Content has several widths that must align across sections; editorial or product sites with more than one column of text.
- In code:
  ```css
  .grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: var(--gutter); }
  .lead { grid-column: 2 / span 7; }  .aside { grid-column: 10 / span 3; }
  ```
  Line-number placement (`2 / 9`) beats `span` when a block must start off the left edge.
- On screenshot: Text edges across sections line up on invisible verticals. Overlay a 12-col guide in DevTools and nothing floats between lines.
- Fails when: Every item spans 4 or 12. If no element ever spans an odd count, the grid is a three-column stack wearing a costume (`three-cards`).

### CSS grid and subgrid
- What: `display: grid` on the parent; `grid-template-columns: subgrid` on a child so its children sit on the parent's tracks. Baseline since late 2023 (Chromium 117, Firefox 71, Safari 16).
- Fits when: Nested blocks (a list of articles, each with image, title, meta) must align their inner parts across siblings.
- In code:
  ```css
  .list { display: grid; grid-template-columns: 8rem 1fr 6rem; row-gap: 1.5rem; }
  .list > article { display: grid; grid-column: 1 / -1; grid-template-columns: subgrid; }
  ```
- On screenshot: Columns inside every row share the same x positions, regardless of content length.
- Fails when: Used to force uniform "cards". Subgrid aligns parts; it should not equalise heights into tiles.

### Baseline grid
- What: Every vertical measure (line-height, margins, image heights) is a multiple of one unit, usually the body line-height (24px for 16/1.5).
- Fits when: Type-led sites, print-derived concepts, dense editorial pages, anywhere text sits beside text.
- In code: `--baseline: 1.5rem;` then `line-height: var(--baseline)`, headings `line-height: calc(var(--baseline) * 2)`, margins in multiples. Check with `background: repeating-linear-gradient(transparent 0 23px, red 23px 24px)` on `body` during development, remove before ship.
- On screenshot: Lines of text in adjacent columns sit on the same horizontals.
- Fails when: Images and embeds ignore it. Set `aspect-ratio` so image heights land on the unit, or crop.

### Container queries
- What: Components respond to the size of their container, not the viewport. `container-type: inline-size` on the parent, `@container (min-width: 40rem)` in the child, `cqi` units for lengths relative to container inline size. Baseline since 2023.
- Fits when: The same component appears in a wide main column and a narrow sidebar; any design with more than one column of components.
- In code:
  ```css
  .region { container-type: inline-size; container-name: region; }
  .teaser { display: grid; gap: 1rem; }
  @container region (min-width: 36rem) { .teaser { grid-template-columns: 1fr 2fr; } }
  .teaser h3 { font-size: clamp(1.125rem, 0.75rem + 3cqi, 2rem); }
  ```
- On screenshot: The same component shows two different compositions on one page, each correct for its slot.
- Fails when: Every component becomes a container (layout cost, confusing debugging). Name containers; query the ones that matter.

### Fluid spacing with clamp()
- What: A space value that scales linearly between two viewport widths, with hard min and max.
- Fits when: Always. Fixed breakpoint jumps in spacing are the main cause of "fine at 1440, cramped at 1024".
- In code: Formula for a value `min` at viewport `vmin` and `max` at `vmax` (all in px, result in rem at 16px):
  ```
  slope = (max - min) / (vmax - vmin)
  intercept = min - slope * vmin
  clamp(min/16rem, intercept/16rem + (slope*100)vw, max/16rem)
  ```
  Six-step scale, 390 to 1440 viewport, ratio roughly 1.5 between steps:
  ```css
  :root {
    --space-1: clamp(0.25rem, 0.2143rem + 0.1905vw, 0.375rem);   /*  4 ->  6 */
    --space-2: clamp(0.5rem,  0.4286rem + 0.381vw,  0.75rem);    /*  8 -> 12 */
    --space-3: clamp(1rem,    0.8571rem + 0.7619vw, 1.5rem);     /* 16 -> 24 */
    --space-4: clamp(1.5rem,  1.2857rem + 1.1429vw, 2.25rem);    /* 24 -> 36 */
    --space-5: clamp(2.5rem,  2.0714rem + 2.1905vw, 4rem);       /* 40 -> 64 */
    --space-6: clamp(4rem,    3.1429rem + 4.5714vw, 7rem);       /* 64 -> 112 */
  }
  ```
  Use `vi` instead of `vw` if the site must support vertical writing modes.
- On screenshot: Resize from 390 to 1440; nothing jumps, proportions hold.
- Fails when: `clamp()` is used for every value including borders and icon sizes. Fixed small things stay fixed.

## Compositions

### Asymmetric
- What: Deliberate imbalance. Heavy element on one side, counterweight (small type, a rule, white space) on the other. Layout id: `asymmetric`.
- Fits when: Type-led or single-image heroes; sites that want tension rather than calm.
- In code: 12-col grid, main block `grid-column: 1 / span 7`, counterweight `grid-column: 10 / span 2; align-self: end`.
- On screenshot: The eye enters at the heavy element and is pulled across by the small one. Nothing is centred.
- Fails when: Asymmetric at 1440 but every block collapses to centred at 768. Keep the offset with `margin-inline-start: 15%` on mobile.

### Broken grid
- What: A visible grid with one or two elements deliberately crossing its lines or bleeding past the container. Layout id: `broken-grid`.
- Fits when: Fashion, culture, portfolios; concepts about rule-breaking.
- In code: Place the breaking item with negative margins or `grid-column: 3 / span 6; margin-inline-end: -20%`; set `overflow-x: clip` on the section, not `hidden` on `body`.
- On screenshot: One element overruns; everything else obeys. The contrast is the point.
- Fails when: Three or more elements break. Then there is no grid to break.

### Split screen
- What: Two panels, each a full half (or 40/60), often one fixed while the other scrolls. Layout id: `split`.
- Fits when: Two equal messages (product and story, text and image, two audiences).
- In code: `display: grid; grid-template-columns: 2fr 3fr; min-height: 100dvh;` with `position: sticky; top: 0; height: 100dvh` on the fixed side.
- On screenshot: A hard vertical seam. Both halves carry weight.
- Fails when: One half is a stock photo with a gradient overlay. Each half must earn its area.

### Full-bleed
- What: Content touches the viewport edges. Images, colour fields, or type set edge to edge. Layout id: `full-bleed`.
- Fits when: Photography-led sites; a single hero image or colour block.
- In code: A named-lines grid so children opt in: `grid-template-columns: [full-start] minmax(1rem, 1fr) [content-start] minmax(0, 72rem) [content-end] minmax(1rem, 1fr) [full-end];` then `.bleed { grid-column: full; }`.
- On screenshot: No side margin on the bleed element; text inside keeps the content column.
- Fails when: Text runs edge to edge too. Measure stays 45 to 75 characters.

### Editorial columns with margin notes
- What: One text column with a narrow outer column for notes, captions, dates, figure numbers. Layout id: `editorial-columns`.
- Fits when: Long-form, documentation, essays, reference sites, anything with footnote-like content.
- In code: `grid-template-columns: minmax(0, 40rem) 14rem; column-gap: 3rem;` notes `grid-column: 2; align-self: start;` positioned beside their paragraph with `grid-row` or a sticky wrapper. On narrow screens notes become inline `<aside>` or `<details>`.
- On screenshot: Small type in the margin aligned to the first line of its paragraph.
- Fails when: Notes are decorative. Each margin note must carry information absent from the main text.

### Modular and mixed-size blocks
- What: Blocks of different sizes on a shared module, where size encodes content weight. The lead story is large because it has the most to say and the best image; a 2-line notice is small because it is a notice. Layout id: `modular-blocks`.
- Fits when: Magazines, news, project indexes, galleries with items of unequal importance.
- In code: Explicit placement, not auto-flow: `grid-template-areas: "lead lead side" "lead lead side" "a b c"`. Each area is a real article with heading, body, and image or data.
- On screenshot: Sizes vary, and the biggest block visibly contains the most content. No two blocks are the same tile with different icons.
- Fails when: It becomes a bento grid. The difference is strict: bento tiles are equal objects (icon, label, four words) spanned to different sizes for decoration; modular blocks are unequal objects sized by what they contain. If any block holds an icon and a short phrase, the composition is a bento and slop rule `bento-grid` is red. A `## Slop waivers` entry is accepted only when every tile holds a real screenshot, chart, or article.

### Overlap and layering
- What: Elements overlap: type over image edge, image over colour block, caption over picture corner. Depth from stacking order, not shadow.
- Fits when: Poster-like, fashion, event sites.
- In code: Grid placement with shared cells (`grid-area: 1 / 1`) plus `z-index`, or `margin-block-start: -4rem` on the overlapping child. Avoid `position: absolute` for anything that holds text.
- On screenshot: Two elements share area; both remain legible.
- Fails when: Overlap needs `drop-shadows` to separate layers. Use contrast and edge instead.

### Diagonal and rotated axes
- What: One axis of the composition is tilted: a rotated headline, a skewed section divider, text set along a path.
- Fits when: Energy, sport, music; a signature element for one section.
- In code: `transform: rotate(-6deg)` on a display heading with `transform-origin: left bottom`; `clip-path: polygon(0 0, 100% 4vw, 100% 100%, 0 100%)` for a skewed section edge. Keep body text horizontal.
- On screenshot: One tilted element; the grid under it is still visible.
- Fails when: Rotated text is body copy or navigation. Rotation only on display type and shapes.

### Single-column long-form
- What: One measure, 45 to 75 characters, from top to bottom. Hierarchy from type scale and space only. Layout id: `single-column`.
- Fits when: Essays, manifestos, documentation, personal sites, anything read rather than scanned.
- In code: `max-inline-size: 65ch; margin-inline: auto; padding-inline: var(--space-3)`. Headings pull left with `margin-inline-start: -3ch` on wide screens for rhythm.
- On screenshot: A column of text with generous leading and no sidebars.
- Fails when: Images are also 65ch wide. Let figures bleed with the named-lines grid above.

### Poster-style
- What: The viewport is one poster: huge type, one image or colour, minimal UI. The scroll reveals the next poster. Layout id: `poster`.
- Fits when: Events, launches, exhibitions, one-message sites.
- In code: Sections `min-height: 100dvh; display: grid; place-items: end start;` headline at `font-size: clamp(3rem, 1rem + 10vw, 14rem); line-height: 0.9`.
- On screenshot: One statement fills the fold. No three-column anything.
- Fails when: There are more than four or five posters. Past that it is a slideshow and should be a list.

### Index or table-of-contents style
- What: The page is a list. Every item is a line with a few columns (number, title, meta, date). The index is the design. Layout id: `index-list`.
- Fits when: Portfolios, archives, studios, programmes, catalogues.
- In code: `<ol>` or `<table>`; rows `display: grid; grid-template-columns: 3ch 1fr auto; border-block-end: 1px solid var(--rule)`. Hover reveals an image in a fixed panel or expands the row.
- On screenshot: Dense, ruled, typographic. Reads like a contents page.
- Fails when: Rows get backgrounds, radii, and shadows. Then it is a card list (`card-everything`).

### Sidebar navigation
- What: Persistent vertical nav column, content beside it. Layout id: `sidebar`.
- Fits when: Documentation, dashboards, long multi-section references, sites with more than eight destinations.
- In code: `grid-template-columns: 16rem minmax(0, 1fr)`; sidebar `position: sticky; top: 0; max-height: 100dvh; overflow-y: auto`. Below 60rem it becomes a disclosure (`<details>`) at the top or a drawer.
- On screenshot: A left rail with a visible current-item marker.
- Fails when: The sidebar is wider than the content measure, or holds marketing.

### Sticky and pinned panels
- What: One panel stays while the other scrolls past it: a chapter title pinned while paragraphs scroll, an image pinned while captions change.
- Fits when: Explanations with one stable reference and several steps.
- In code: `position: sticky; top: var(--space-4); align-self: start;` on the pinned child inside a two-column grid. Give the scrolling column enough height for the pin to have duration.
- On screenshot: In a mid-scroll screenshot the pinned panel is at the top and the content beside it is mid-way through.
- Fails when: Pinned panel is taller than the viewport, so it never pins. Cap at `max-height: calc(100dvh - 2 * var(--space-4))`.

### Horizontal scroll sections
- What: A row that scrolls sideways inside a vertical page. Layout id: `horizontal-scroll`.
- Fits when: Timelines, galleries, sequences with a real left-to-right order.
- In code: `display: grid; grid-auto-flow: column; grid-auto-columns: min(80vw, 32rem); overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain;` children `scroll-snap-align: start`. Keyboard: the container needs `tabindex="0"` and visible focus. Show a scrollbar or a progress indicator; do not hide the affordance.
- On screenshot: The last visible item is cut at the edge, announcing more.
- Fails when: The whole page hijacks wheel scroll to move sideways, or the content has no order.

### Scrollytelling
- What: Scroll position drives a change in a pinned graphic: a map zoom, a chart stage, an illustration state. Steps are text blocks scrolling past.
- Fits when: One explanation with 3 to 8 states and real data or a real diagram.
- In code: Sticky graphic (above) plus either CSS scroll-driven animations (`animation-timeline: scroll()` or `view()`) or an IntersectionObserver that sets a `data-step` attribute. Note: `IntersectionObserver` and `animation-timeline: view(` match slop rule `scroll-fade` (yellow, waivable). Add a `## Slop waivers` line stating the graphic changes state, nothing fades in. `prefers-reduced-motion: reduce` shows all states stacked.
- On screenshot: One frame mid-story: text at one step, graphic in the matching state.
- Fails when: The graphic is decorative, or steps fade in and out instead of changing the graphic.

### Masonry
- What: Columns of fixed width, items packed into whichever column is shortest.
- Fits when: Galleries of images with varied aspect ratios and no reading order.
- In code: Native support is not usable in production. The old Firefox-flagged `grid-template-rows: masonry` has been removed from MDN's `grid-template-rows` page; CSS Grid Level 3 now specifies `display: grid-lanes` (MDN "Grid lanes layout", marked experimental, limited availability, not Baseline as of its August 2026 revision). Ship `columns: 3; column-gap: var(--space-3);` with `break-inside: avoid` on items (reading order becomes column-wise), or a small JS packer that assigns `grid-row-end: span n` from measured heights. Verified on MDN December 2026; recheck before relying on `grid-lanes`.
- On screenshot: Ragged bottom edges, no horizontal row lines.
- Fails when: Items have text that must be read in order. Masonry destroys order.

### Marquee bands
- What: A strip of repeating text or logos that scrolls continuously.
- Fits when: One band, as a signature or a divider, with content that is a list by nature (cities, dates, names).
- In code: Duplicate the content twice in the DOM, `display: flex; width: max-content;` and `@keyframes scroll { to { translate: -50% 0; } }`; set the duration from the track width so speed lands at 40 to 60 px/s (a 2400px track at 50 px/s is 48s). Pause on hover and focus; the animation lives inside `@media (prefers-reduced-motion: no-preference)` so the reduced version is a static wrapped list. Mark the duplicate `aria-hidden="true"`.
- On screenshot: A band cut at both edges.
- Fails when: More than one on a page, or it holds anything a reader must finish reading.

## Alternatives to defaults

Ids below are the exact vocabulary for `DESIGN.md ## Layout structure` lines `- Hero:`, `- Nav:`, `- Features:`, `- Footer:`. One row each; the five labels are the columns (CONTRACTS §5 table form). `index` and `none` appear in two vocabularies and mean different things in each.

### Hero types

| id | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| type-only | Headline, maybe a deck, nothing else above the fold | The sentence is strong and the product is abstract | `font-size: clamp(2.5rem, 1rem + 7vw, 9rem)`; no image; one link | Words fill the fold | Headline is generic; type-only exposes weak copy instantly |
| full-bleed-image | One photograph edge to edge, text over or under | A real photograph exists (place, object, consenting person) | `<picture>` with art-directed crops; text in the content column; `object-fit: cover` | The image is the fold | Stock or generated image needing a dark gradient for legibility |
| split | Text half, image or demo half | A product with a visible UI or object | Two-column grid, `align-items: center`, image column `aspect-ratio: 4 / 3` | Vertical seam at 40 to 50 percent | Image half is an abstract illustration of nothing |
| product-in-use | The product doing its job, large, first | Software or hardware with a UI; satisfies `no-demo` | `<img>` or `<video muted autoplay loop playsinline>` of a real session with poster | You can read the product's own text | Mockup with lorem ipsum |
| index-list | The list of work or items starts at the top | Portfolios, archives, studios | See "Index or table-of-contents style"; site name in a small masthead | No headline, just the first rows | Rows have no hover or focus state and nothing to click |
| interactive | The fold is something the reader operates | The product is a tool and a tiny version fits a viewport | Native `<input>` elements, keyboard operable, result visible | A control with a value and a visible result | A toy unrelated to the product |
| poster | Poster-style fold | One-message sites | As in "Poster-style" | One statement, one image or colour | Nav bar, pill, badge and sub-headline all present too |
| data | A chart, map or table with real numbers | Data exists and is the point; `fake-stats` is red | Inline SVG chart or `<table>`, sourced caption, units | Axes, labels, a source line | Illustrative chart with made-up values |

### Nav types

| id | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| top-bar | Horizontal bar with 3 to 6 links | Fewer than seven destinations | `<header><nav aria-label="Primary"><ul>`; not sticky by default | One line of links | Sticky, blurred (`liquid-glass`) and shadowed when nothing needs it |
| hidden-menu | One button opens the full navigation | Immersive sites; many destinations | `<button aria-expanded>` controlling `<dialog>` or `popover`; label "Menu" | One word or button in a corner | Used to hide four links |
| sidebar | Persistent vertical rail | Docs, references, dashboards | See "Sidebar navigation" | Left rail with current marker | Five-page marketing site |
| index | Navigation as a list on the page, often in the hero | 3 to 12 pages that want the structure visible | `<nav><ol>` as content, large type, ruled rows | A ruled list of destinations in the body | List longer than the fold |
| sticky-strip | Thin persistent strip after the hero: section name, progress, one action | Long pages needing position and one action | `position: sticky; top: 0; block-size: 2.5rem;` solid ground, 1px rule, no blur | Thin bar at top in mid-scroll frames only | Holds the full nav |
| footer-only | No header nav; links live in the footer | Single-page sites, campaigns, essays | `<footer><nav>`; a "skip to navigation" link at the top | Top of page has a name and nothing else | Page longer than three or four screens |
| none | No navigation | Landing page with one action, a notice | Nothing to build; the one action is a real link or form | No links apart from action and legal lines | Legal pages missing; `no-tos` and `no-privacy` still apply |

### Feature presentations that are not card grids

| id | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| list | Plain `<ul>` or `<dl>`: term, one or two sentences | 3 to 12 features of equal weight | `<dl>`, `<dt>` bold, rules between items, no boxes | Ruled text rows | Each item gets icon, background and radius |
| table | Features as rows, attributes as columns | Features share attributes (platform, limit, price) | `<table>` with `<th scope>`, `<caption>`; `overflow-x: auto` wrapper | A real table with header row | Cells hold only ticks (`checkmark-bullets`) |
| annotated-image | One large screenshot with numbered callouts and a key | Product UI or object with 3 to 8 visible parts | `<figure>`, percent-positioned `<a href="#note-n">` markers (24px hit area), `<ol>` key | Image with markers and matching list | Markers point at nothing specific |
| timeline | Milestones along a dated axis | A real chronology exists | `<ol>` with `<time>`; one `border-inline-start` on the list, not per item (`left-border`) | Dates one side, events the other | Order invented to look like progress |
| comparison | Before and after, with and without | The value is a difference | `<table>` with two value columns; ticks only beside crosses | Two columns with visibly different content | The other column is a straw man |
| prose | Paragraphs with subheadings, like an article | Features need argument; expert audiences | Single-column long-form with figures | Text with occasional images | Bullet lists wearing full stops |
| single-image | One diagram carries the whole feature set | Architecture diagram, map, exploded view | Inline SVG with `<title>`, `<desc>`, text alternative list | One large figure with caption | Needs more than a one-line caption to understand |
| steps | Ordered sequence; numbers legitimate here | Onboarding, setup, real order (`numbered-sections` allows real sequences) | `<ol>`, each step heading, text, optional real screenshot | 1, 2, 3 with different content per step | Not sequential, or three identical boxes |

### Footer types

| id | What | Fits when | In code | On screenshot | Fails when |
|---|---|---|---|---|---|
| colophon | Short paragraph: type, tools, hosting, last update | Personal, studio, editorial sites | `<footer><p>` plus legal links, body face at smaller size | Prose at the bottom, no columns | Technology list as a brag with no information |
| index | Full list of pages, large, as the final section | Small catalogue where the footer is the map | `<nav aria-label="Site index"><ol>`, large type, ruled rows | A big list at the end | Repeats the header nav exactly |
| minimal-line | One line: name, year, two legal links | Landing pages, one-page sites | Flex row, `flex-wrap: wrap` | A single rule and a single line | Legal pages omitted for minimalism |
| sitemap | Columns of links grouped by section | More than 15 pages | Several `<nav>` groups with `<h2>` and `<ul>`; `repeat(auto-fit, minmax(10rem, 1fr))` | Several short link columns | Used on a five-page site to look substantial |
| masthead | Site name very large, like a nameplate, small meta beneath | Type-led concepts, brands with a wordmark | `font-size: clamp(3rem, 1rem + 13vw, 16rem); line-height: 0.85; overflow: clip` | A huge word at the bottom | Name wraps to three lines |
| none | No footer; legal links sit elsewhere | Single-screen sites | Confirm legal links exist; `no-privacy` and `no-tos` still run | Page ends on content | Nothing says who runs it |

## Whitespace, density, rhythm

### Whitespace as an element
- What: Empty space with a job: separating groups, giving a headline air, holding a page's edge.
- Fits when: Always; the question is how much and where.
- In code: Space from the `--space-*` scale only. Large gaps are `--space-6`, not `padding: 200px`.
- On screenshot: Space is uneven and intentional: tight within groups, wide between them.
- Fails when: Space is equal everywhere. Then it is padding, not whitespace.

### Density as a choice
- What: How much content per viewport. Dense (an index, a table) and sparse (a poster) are both valid; the choice must be stated in DESIGN.md.
- Fits when: Dense for expert audiences and reference; sparse for one-message and luxury.
- In code: Dense: body 15 to 16px, line-height 1.4, `--space-2` between rows. Sparse: 18 to 20px, line-height 1.6, `--space-5` between blocks.
- On screenshot: A dense page shows 30 plus items in a fold; a sparse one, 1 to 3.
- Fails when: Dense content is spaced sparsely (endless scrolling for a list) or sparse content is packed.

### Section rhythm
- What: Variation in section height, density and alignment down the page.
- Fits when: Any page with more than two sections.
- In code: Alternate: a dense section (table, list) after a sparse one (statement); a full-bleed after a contained one; a left-aligned block after a right-aligned one. Vary `padding-block` per section from the scale (`--space-4` on dense, `--space-6` on sparse). Never apply one `section { padding-block: 6rem }`.
- On screenshot: Section boundaries fall at irregular intervals; the page has a silhouette.
- Fails when: Every section is the same height with a centred heading, a sub-line, and a row of three. That is the template everyone recognises.

## Responsive

### Mobile-first
- What: Base styles are for the narrow viewport; `min-width` queries add complexity.
- Fits when: Always.
- In code: No media query for the default; `@media (min-width: 48rem)` and `(min-width: 80rem)` add columns. Use `rem` in queries so zoom behaves.
- On screenshot: The 390px frame is complete, not a degraded 1440.
- Fails when: The mobile layout is the desktop layout with columns stacked in source order.

### Recompose, do not stack
- What: When the viewport narrows, the composition changes; it does not simply collapse to one column.
- Fits when: Any composition in this file.
- In code: Two examples.
  1. Split hero (text left, screenshot right) at 1440. At 390: the screenshot moves above the headline cropped to its top third (`aspect-ratio: 16 / 7; object-fit: cover; object-position: top`), headline follows, CTA last. `order` or `grid-template-areas` per breakpoint, not source reordering.
  2. Editorial columns with margin notes at 1440. At 390: notes become inline footnote toggles, `<details>` with the note number as `<summary>`, placed after their paragraph. The content is the same; the structure differs.
- On screenshot: The 390 and 1440 frames are two designs of the same material, not one squashed.
- Fails when: 390 is a scrolling column of equal blocks.

### Art direction with picture and srcset
- What: Different crops per viewport (`<picture>` with `media`), different resolutions per pixel density (`srcset` with `w` descriptors and `sizes`).
- Fits when: Any photograph larger than a thumbnail.
- In code:
  ```html
  <picture>
    <source media="(min-width: 64rem)" srcset="hero-wide-1600.avif 1600w, hero-wide-2400.avif 2400w" sizes="100vw" type="image/avif">
    <img src="hero-tall-800.jpg" srcset="hero-tall-800.jpg 800w, hero-tall-1200.jpg 1200w" sizes="100vw" alt="..." width="800" height="1000" loading="eager" fetchpriority="high">
  </picture>
  ```
  Always set `width` and `height` to avoid layout shift.
- On screenshot: The subject is framed correctly in both 390 and 1440 frames.
- Fails when: One landscape image is `object-fit: cover` everywhere and the subject is cropped out on phones.

### Touch targets
- What: Minimum 24 by 24 CSS px per WCAG 2.2 (2.5.8, AA); 44 by 44 is comfortable and matches platform guidelines.
- Fits when: Every link, button, input, and custom control.
- In code: `min-block-size: 2.75rem; min-inline-size: 2.75rem;` on controls, or padding that reaches it. Inline text links are exempt from 2.5.8 but keep `line-height` generous. Index rows: make the whole row the link.
- On screenshot: No tap target smaller than a fingertip.
- Fails when: Icon buttons are 16px glyphs with no padding; nav links sit 4px apart.

### Safe areas
- What: Insets for notches, rounded corners, and home indicators on phones.
- Fits when: Any fixed or sticky element, and any full-bleed element touching a viewport edge.
- In code: `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">` then `padding-inline: max(var(--space-3), env(safe-area-inset-left)) max(var(--space-3), env(safe-area-inset-right));` and `padding-block-end: env(safe-area-inset-bottom)` on bottom bars. Use `100dvh` rather than `100vh` for full-height sections so browser chrome does not hide content.
- On screenshot: On a notched phone frame, nothing sits under the notch or the home indicator.
- Fails when: A sticky bottom action sits behind the home indicator and cannot be tapped.
