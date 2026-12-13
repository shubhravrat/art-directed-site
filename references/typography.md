# Typography
Stage: 3 Art director, 4 Design-systems architect. Read for: choosing faces with a reason, pairing them, building the scale and rhythm, setting detail, using type as the graphic, and loading it without layout shift.

Vocabulary matches CONTRACTS §3 type personality: `grotesque | neo-grotesque | geometric | humanist | old-style serif | transitional serif | didone | slab | mono | display | script`. Write the DESIGN.md `## Type` lines as `- Display: <family> (<classification>)`, `- Body: <family> (<classification>)`, `- Mono: <family>|none`, `- Scale ratio: <n>`.

Family names below were checked against the Google Fonts CSS API and the Fontshare catalogue on 2026-12-13. Two names are never a recommendation: Instrument Serif (slop rule `instrument-serif`, red: the default "tasteful" serif of generated sites) and plain Inter as the whole system (slop rule `inter-font`, yellow: the default sans of every template). A face is chosen for the voice, with the reason written into DESIGN.md.

## Classification and voice

### Old-style serif
- What: Renaissance models. Diagonal stress, small x-height, bracketed serifs, low contrast. Reads as learned, warm, bookish, slow.
- Fits when: long reading, publishing, heritage, food, anything that should feel edited by a person.
- In code: `EB Garamond`, `Cormorant Garamond` (display-leaning, thin at text sizes), `Crimson Pro`; Fontshare `Gambetta`, `Sentient`. `body { font-family: "EB Garamond", Georgia, serif; font-size: 1.125rem; line-height: 1.5; }`
- On screenshot: even grey paragraph texture, no sparkle, lowercase sits low, numerals may be old-style by default.
- Fails when: set below 16px or in light weights on dark grounds, where hairlines vanish; used as UI labels in a product.

### Transitional serif
- What: 18th century, Baskerville lineage. Vertical stress, higher contrast, sharper serifs. Reads as rational, authoritative, newspaper, institution.
- Fits when: journalism, finance, law, essays, a report-like site that must look trustworthy before it looks pretty.
- In code: `Libre Baskerville`, `Source Serif 4` (opsz 8..60), `Literata` (opsz 7..72), `Newsreader` (opsz 6..72); Fontshare `Erode`. `p { font-family: "Source Serif 4", "Iowan Old Style", Georgia, serif; font-optical-sizing: auto; }`
- On screenshot: crisp verticals, clear thick-thin contrast, paragraphs look composed rather than cosy.
- Fails when: paired with another high-contrast serif; the two fight for the same job.

### Didone
- What: Bodoni and Didot lineage. Extreme contrast, hairline serifs, vertical stress. Reads as fashion, luxury, opera, authority with a cold edge.
- Fits when: display only, large, with air around it. Editorial covers, luxury, beauty, posters.
- In code: `Bodoni Moda` (opsz axis), `Playfair Display` (softer, overused), `Gloock`; Fontshare `Zodiak`, `Boska`, `Melodrama`. `h1 { font-family: "Bodoni Moda", Didot, serif; font-size: var(--step-6); line-height: 0.95; letter-spacing: -0.01em; }`
- On screenshot: hairlines visibly thinner than stems; at 390px they must still render wider than one pixel.
- Fails when: used for body copy, or when Playfair Display appears because it was the first serif in the list.

### Slab serif
- What: heavy rectangular serifs, low contrast. Reads as industrial, sturdy, typewriter, American, honest.
- Fits when: tools, workshops, outdoors, craft, data-heavy pages that want warmth without a book feel.
- In code: `Roboto Slab`, `Zilla Slab`, `Bitter`, `Arvo`; Fontshare `Bespoke Slab`, `Trench Slab`. `h2 { font-family: "Zilla Slab", Rockwell, serif; font-weight: 600; }`
- On screenshot: blocky, dark headings; a slab paragraph is heavier than a sans at the same weight.
- Fails when: set bold, tight, and all caps; it turns into a sports-poster cliche.

### Grotesque
- What: 19th and early 20th century sans. Uneven widths, quirky terminals, a little clumsy. Reads as workmanlike, printed, European, un-corporate.
- Fits when: posters, culture, agencies, anything wanting the Swiss-poster lineage without the SaaS template look.
- In code: `Archivo` (wdth 62..125, wght), `Work Sans`, `Schibsted Grotesk`, `Hanken Grotesk`, `Space Grotesk` (strong personality, decide for it); Fontshare `Cabinet Grotesk`, `Clash Grotesk`. `h1 { font-family: Archivo, "Helvetica Neue", Arial, sans-serif; font-variation-settings: "wdth" 110; }`
- On screenshot: a visibly imperfect rhythm; tails on `a`, `y`, `t` give character; caps feel wide.
- Fails when: letterspaced uppercase labels sit above every heading (slop rule `eyebrow`, yellow, threshold 2).

### Neo-grotesque
- What: Helvetica and Univers lineage: smoothed, neutral, closed apertures, even widths. Reads as corporate, calm, infrastructural, Swiss.
- Fits when: product UI, documentation, systems where type should disappear and content lead.
- In code: `Public Sans`, `IBM Plex Sans` (more voice), `Geist`; Fontshare `Switzer`, `General Sans`, `Supreme`. Inter belongs here and is the one to avoid as a whole system; `inter-font` is waivable only with a reason in `## Slop waivers`. `:root { --font-ui: Switzer, system-ui, sans-serif; }`
- On screenshot: hard to tell from the platform UI font at a glance, which is both the point and the risk.
- Fails when: it carries the whole page alone and the only design left is spacing. Pair with a display face that has a position, or pick a grotesque.

### Geometric sans
- What: circles and straight lines, Futura lineage. Round `o`, often single-storey `a`. Reads as modern, friendly, designed, childlike at heavy weights.
- Fits when: consumer brands, wayfinding, big simple statements, display sizes.
- In code: `Outfit`, `Manrope`, `DM Sans`, `Figtree`; Fontshare `Satoshi`, `Clash Display`, `Chillax`. `h1 { font-family: Outfit, sans-serif; font-weight: 500; letter-spacing: -0.03em; }`
- On screenshot: perfectly round bowls, short descenders, headlines read as logos.
- Fails when: used as body copy at 16px; the even rhythm and low x-height tire the eye.

### Humanist sans
- What: calligraphic skeleton, open apertures, varied stroke. Reads as human, legible, civic, kind.
- Fits when: body text in a sans system, public information, health, education, long forms.
- In code: `Source Sans 3`, `Fira Sans`, `Nunito Sans`; Fontshare `Author`, `Synonym`. `body { font-family: "Source Sans 3", "Segoe UI", sans-serif; font-size: 1.0625rem; line-height: 1.55; }`
- On screenshot: open `c`, `e`, `s`; the paragraph looks lighter and more even than a grotesque at the same size.
- Fails when: expected to carry a headline alone; it is polite, not loud.

### Mono
- What: fixed-width, typewriter or code lineage. Reads as technical, exact, raw, machine.
- Fits when: code, data, tabular numbers, captions and metadata as a secondary voice, terminal and blueprint surface styles.
- In code: `JetBrains Mono`, `IBM Plex Mono`, `Geist Mono`, `Fragment Mono`, `Red Hat Mono`; Fontshare `Azeret Mono`. `Recursive` carries `MONO`, `CASL`, `slnt` axes for a mono that can relax into a sans. `.meta { font-family: "JetBrains Mono", ui-monospace, monospace; font-size: 0.8125rem; font-variant-numeric: tabular-nums; }`
- On screenshot: wide `i` and `l`, narrow `m`, columns of figures line up exactly.
- Fails when: whole paragraphs run in mono, or a fake terminal window frames marketing copy.

### Display
- What: faces drawn for one size range and one job: condensed, fat, wonky, stencil, or variable with extreme axes. Reads as the concept itself.
- Fits when: the signature element is typographic. One display face per site, at two sizes at most.
- In code: `Bricolage Grotesque` (opsz 12..96, wdth 75..100, wght 200..800), `Fraunces` (opsz 9..144, `SOFT`, `WONK`), `Anton`, `Bebas Neue`, `Big Shoulders` (opsz 10..72), `Syne`, `Unbounded`, `Young Serif`, `Anybody` (wdth 50..150); Fontshare `Tanker`, `Panchang`, `Array`, `Stardom`, `Technor`.
  ```css
  h1 { font-family: Fraunces, serif; font-weight: 300; font-variation-settings: "opsz" 144, "SOFT" 100, "WONK" 1; }
  ```
- On screenshot: the headline could not be swapped for another face without the page losing its idea.
- Fails when: display runs below 24px, two display faces compete, or an "elegant serif" stands in for having an idea.

### Script
- What: connected or brush letterforms. Reads as handmade, personal, celebratory, or kitsch depending on the model.
- Fits when: a single word or signature, invitations, food, a human mark against a mechanical system.
- In code: `Caveat` (casual pen), `Homemade Apple` (handwriting), `Great Vibes` and `Pinyon Script` (formal), `Dancing Script`; Fontshare `Sharpie`, `Kalam`, `Rosaline`. `.signature { font-family: "Homemade Apple", cursive; font-size: 1.5rem; transform: rotate(-3deg); }`
- On screenshot: one word, large, usually off-grid; never a paragraph.
- Fails when: it is the italic word inside a headline (slop rule `italic-word`, red), used for navigation, or exceeds two words anywhere.

## Pairing

### Pairing by contrast
- What: two faces that differ on at least two axes (class, contrast, width, era) and agree on one (x-height or mood). Display carries voice, body carries reading.
- Fits when: the concept names two registers: institution plus person, machine plus hand.
- In code: match x-heights so a line of each sits at the same optical size.
  ```css
  :root { --font-display: "Bodoni Moda", serif;      /* didone, cold, high contrast */
          --font-body: "Source Sans 3", sans-serif;  /* humanist, warm, low contrast */
          --font-mono: "IBM Plex Mono", monospace; } /* metadata only */
  ```
- On screenshot: you can tell which face is which from across the room; neither looks like a lighter cut of the other.
- Fails when: two serifs of similar contrast (Libre Baskerville plus Lora), two neutral sans (Public Sans plus Switzer), or three or more families on a page.

### Superfamilies
- What: one design drawn as serif, sans, slab, mono siblings. Shared skeleton, different dress.
- Fits when: code, UI, and prose must feel like one hand: documentation, a product with editorial content.
- In code: `IBM Plex Sans` + `IBM Plex Serif` + `IBM Plex Mono`; `Source Sans 3` + `Source Serif 4` + `Source Code Pro`; `Roboto` + `Roboto Slab` + `Roboto Mono`; Fontshare `Bespoke Sans` + `Bespoke Serif` + `Bespoke Slab`.
- On screenshot: roles are clearly different but letter shapes rhyme; `a` and `g` share construction.
- Fails when: siblings are too alike to read as different roles, so the hierarchy carries no information.

### Single-family system
- What: one variable family. Contrast comes only from weight, width, optical size, and case. The purest system and the hardest to make interesting.
- Fits when: Swiss, brutalist, or terminal directions; small sites; when the concept is restraint.
- In code: pick a family with at least two axes beyond weight: `Roboto Flex` (opsz 8..144, wdth 25..151, wght 100..1000), `Archivo`, `Anybody`, `Bricolage Grotesque`, `Open Sans` (wdth 75..100).
  ```css
  h1   { font: 800 var(--step-6)/0.95 "Roboto Flex"; font-variation-settings: "wdth" 151, "opsz" 144; }
  p    { font: 400 var(--step-0)/1.5 "Roboto Flex";  font-variation-settings: "wdth" 100; }
  .cap { font: 500 var(--step--1)/1.3 "Roboto Flex"; font-variation-settings: "wdth" 80; }
  ```
- On screenshot: headline, body, and caption are three sizes and two widths, yet one family; the width jump is visible, not a nudge.
- Fails when: the only difference between levels is 2px and one weight step, or the single family is Inter.

## Scale and rhythm

### Modular ratios
- What: each step multiplies the previous by a constant. The ratio sets the drama of the page.
- Fits when: 1.2 minor third: dense, documentation, data. 1.25 major third: calm editorial default. 1.333 perfect fourth: confident marketing, clear hierarchy. 1.5 perfect fifth: poster, few text levels. 1.618 golden: display dominates and body feels tiny, use with two or three levels only. Record it as `- Scale ratio: <n>`.
- In code: generate with `scripts/type_scale.mjs --ratio 1.25 --base 16 --steps -2:6 --format css` (CONTRACTS §4) and paste into tokens.css.
  ```css
  :root { --step--1: clamp(0.8333rem, 0.79rem + 0.18vw, 0.9375rem);
          --step-0:  clamp(1rem, 0.95rem + 0.22vw, 1.125rem);
          --step-4:  clamp(2.4414rem, 1.86rem + 2.4vw, 4rem); }
  ```
- On screenshot: at 1440px the h1 to body ratio looks intended, not merely bigger; at 390px no two adjacent levels collapse into one size.
- Fails when: ratio above 1.5 with five or more levels pushes captions under 12px, or small steps are unclamped and body shrinks on phones.

### Fluid type with clamp()
- What: linear interpolation between a minimum size at a small viewport and a maximum at a large one, locked at both ends.
- Fits when: every size token. Replaces breakpoint font-size overrides.
- In code: for min size `a` at viewport `w1` and max size `b` at viewport `w2` (all px): `slope = (b - a) / (w2 - w1)`, `intercept = a - slope * w1`, then `clamp(a, intercept + (slope * 100)vw, b)`; divide px by 16 for rem. Example, 18px at 390 to 24px at 1440: slope 0.005714, intercept 15.77px. `p { font-size: clamp(1.125rem, 0.986rem + 0.5714vw, 1.5rem); }` `type_scale.mjs` applies this with `--min-vw 390 --max-vw 1440`; `--min-ratio` lets the mobile scale use a smaller ratio than desktop.
- On screenshot: resize from 390 to 1440 and the headline grows smoothly with no jump at 768.
- Fails when: the preferred value is `vw` alone; text then ignores user zoom and fails WCAG 1.4.4. Always add a rem term.

### Vertical rhythm and line-height
- What: a baseline unit, typically body line-height in px, with every vertical measure a multiple of it.
- Fits when: text-led pages; editorial columns that must align line for line.
- In code: body line-height unitless, spacing derived from it. `type_scale.mjs` emits `--leading-tight/body/loose` and `--measure`.
  ```css
  :root { --leading-body: 1.5; --rhythm: calc(1rem * var(--leading-body)); }   /* 24px at 16px */
  p  { margin-block: 0 var(--rhythm); }
  h2 { line-height: 1.15; margin-block: calc(var(--rhythm) * 2) calc(var(--rhythm) * 0.5); }
  ```
- On screenshot: overlay a 24px grid; paragraphs and headings land on lines, and side-by-side columns share baselines.
- Fails when: headings inherit body line-height, or margins are arbitrary px that drift off the grid after three blocks.

## Detail

### Measure
- What: characters per line. 45 to 75 for body, 60 to 66 the comfortable middle; 20 to 40 for captions and sidebars; headlines two to three lines maximum.
- Fits when: every text block. Set on the text container, not the page.
- In code: `ch` is the width of `0` in the current font, so set it where the font is set. `.prose { max-width: 65ch; } .caption { max-width: 38ch; } h1 { max-width: 18ch; text-wrap: balance; }`
- On screenshot: count a line of body copy; above 80 characters the eye loses the return, below 40 it stutters.
- Fails when: body runs the full 1440px container (120+ characters) or a centred hero paragraph is 90 characters wide.

### Tight display, loose body
- What: line-height falls as size rises. Display 0.9 to 1.1, headings 1.1 to 1.25, body 1.45 to 1.6, small text 1.3 to 1.4 (short measures need less).
- Fits when: always; it is the most visible mark of set type versus default type.
- In code: `h1 { line-height: 0.95; } h2 { line-height: 1.1; } p { line-height: 1.5; } small, .caption { line-height: 1.35; }`
- On screenshot: multi-line headlines read as one block; body has visible air between lines but no stripes.
- Fails when: `line-height: 1.5` is inherited into an 80px headline, or body sits at 1.2 and reads as a wall.

### Tracking by size
- What: letter-spacing inversely related to size. Negative on display (large letters look loose), zero at body, positive on small text and caps (small letters and caps need air).
- Fits when: display above 40px gets -0.01em to -0.04em; caps and small caps +0.05em to +0.12em; body stays at 0 unless the face was designed loose.
- In code: `h1 { letter-spacing: -0.025em; } .caps { text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.8125rem; }` A letterspaced uppercase label above every heading is the `eyebrow` rule; use caps for real labels (a table header, a date), not decoration.
- On screenshot: zoom into the headline; letters nearly touch but do not collide at the tightest pair (`rt`, `ry`, `fo`).
- Fails when: negative tracking lands on body copy, or a geometric face is tracked tighter than -0.04em and round letters touch.

### Optical sizing
- What: fonts with an `opsz` axis redraw per size: heavier hairlines and wider spacing when small, higher contrast and tighter fit when large.
- Fits when: any face carrying the axis (Fraunces, Literata, Source Serif 4, Newsreader, Bodoni Moda, Roboto Flex, Bricolage Grotesque, Big Shoulders). MDN BCD: Chrome 79, Edge 17, Firefox 62, Safari 13.1.
- In code: `auto` ties opsz to font-size; override with the axis when type set at one size should look like another. `body { font-optical-sizing: auto; } .pull-quote { font-variation-settings: "opsz" 144; }`
- On screenshot: compare 14px and 72px of the same face; at 14px the thin strokes are proportionally thicker.
- Fails when: `"opsz" 9` is left on a headline, so hairlines turn into bars.

### Variable font axes
- What: registered axes `wght` 1..1000, `wdth` percent, `opsz`, `slnt` degrees, `ital` 0..1; custom axes in caps (`SOFT`, `WONK`, `CASL`, `MONO`, `CRSV`).
- Fits when: one family must do several jobs, or an axis is itself the signature (width reacting to viewport, weight reacting to scroll).
- In code: prefer high-level properties; `font-variation-settings` is low level and overrides everything in one declaration, so keep it for custom axes. `h1 { font-weight: 650; font-stretch: 112%; font-style: oblique 8deg; } .wonky { font-variation-settings: "WONK" 1, "SOFT" 60; }` Check axes before promising them: the Google Fonts CSS API rejects a request for an axis the family lacks (`Fraunces:opsz,wght@9..144,100..900` returns 200, the same for EB Garamond returns 400).
- On screenshot: intermediate weights (450, 650) and widths no static family offers.
- Fails when: a static family is declared at `font-weight: 650` and the browser fakes it, or `font-variation-settings` on a parent silently kills `font-weight` on children.

### OpenType features
- What: alternates built into the font: numerals, small caps, ligatures, stylistic sets, fractions, case-sensitive forms.
- Fits when: tables (tabular figures), running text (old-style figures, ligatures), real small caps for abbreviations, a stylistic set that defines the voice (single-storey `a`, straight `y`).
- In code: high-level properties first, `font-feature-settings` only for sets with no high-level form. Fontshare's API lists each family's feature tags; for Google faces check the specimen page.
  ```css
  table td { font-variant-numeric: tabular-nums lining-nums; }
  .prose   { font-variant-numeric: oldstyle-nums proportional-nums; font-variant-ligatures: common-ligatures discretionary-ligatures; }
  abbr     { font-variant-caps: all-small-caps; letter-spacing: 0.06em; }
  h1       { font-feature-settings: "ss01" 1, "cv11" 1; }   /* stylistic set 1, character variant 11 */
  ```
- On screenshot: numerals in a column align on the decimal; `fi` and `ffl` join cleanly; small caps match x-height instead of looking like shrunken capitals.
- Fails when: `font-variant-caps` is used on a font without `smcp` (the browser synthesises scaled caps), or `font-feature-settings` on `body` disables the high-level properties below it.

### Hanging punctuation
- What: quotation marks and bullets hang into the margin so the text edge stays flush.
- Fits when: pull quotes, poetry, large-type editorial openings. Progressive enhancement only.
- In code: Safari only. MDN BCD: Safari 10 partial, full in Safari 26.5; Chrome and Firefox not supported. `blockquote { hanging-punctuation: first last; } @supports not (hanging-punctuation: first) { blockquote { text-indent: -0.4em; } }`
- On screenshot: in Safari the opening quote sits left of the text column; elsewhere the fallback indent approximates it.
- Fails when: a layout depends on it for alignment in Chrome.

### text-wrap: balance and pretty
- What: `balance` evens line lengths over a few lines (Chromium caps at six lines, Firefox at ten). `pretty` spends layout time to avoid orphans and short last lines in a paragraph. `stable` keeps earlier lines fixed while editing.
- Fits when: `balance` on headings, captions, pull quotes, card titles; `pretty` on body prose. Both inherit, so set them on elements, not `:root`.
- In code: MDN BCD, checked 2026-12-13: `balance` Chrome 114, Firefox 121, Safari 17.5; `pretty` Chrome 117, Safari 26, Firefox not supported; longhand `text-wrap-style` Chrome 130, Firefox 124, Safari 17.5, which MDN marks Baseline 2024 newly available with varying support for some values. `h1, h2, h3, figcaption, blockquote { text-wrap: balance; } .prose p { text-wrap: pretty; }`
- On screenshot: a three-line headline has lines of near-equal length; in Chrome or Safari no single word sits alone on a paragraph's last line.
- Fails when: `balance` is put on body paragraphs (ignored past the line cap, and slower), or a Firefox screenshot is reviewed as if `pretty` worked there.

### Widows and orphans
- What: a lone last line at the top of a column or page (widow), a lone first line at the bottom (orphan); on the web also a lone last word.
- Fits when: multi-column text, print stylesheets, paginated layouts. For the lone last word rely on `text-wrap: pretty` and `balance`, not `&nbsp;` hacks.
- In code: the properties act only at fragmentation (columns, pages); default minimum 2, 3 is stricter. `.columns { columns: 2 32ch; orphans: 3; widows: 3; } @media print { p { orphans: 3; widows: 3; } }`
- On screenshot: column tops and bottoms carry at least two lines of any paragraph.
- Fails when: these properties are expected to fix a one-word last line in an ordinary block; they do nothing there.

### Quotes, dashes, spaces
- What: real characters: curly quotes, apostrophe U+2019, ellipsis U+2026, multiplication sign for dimensions, non-breaking space before units and after short words.
- Fits when: all copy. Ranges use the en dash with no spaces (`9–17 h`, `2019–2024`). The em dash is banned in site copy (slop rule `em-dash`); rewrite with a comma, colon, period, or parentheses.
- In code: author the characters in content and let the browser pick language quotes.
  ```html
  <p lang="de">Der <q>Klartext</q> kostet 12&nbsp;€, Lieferung 3–5&nbsp;Tage.</p>
  <style>q { quotes: auto; } code { quotes: none; }</style>   <!-- auto follows lang: German low-high, English curly -->
  ```
- On screenshot: no straight `"` in prose; numbers never separate from their unit at a line break.
- Fails when: a build step converts quotes inside code samples, or spaced em dashes appear in copy.

## Type as graphic

### Oversized
- What: type so large it becomes the composition: a word at 20 to 40vw, a numeral filling the viewport, a headline that is the hero.
- Fits when: hero type `type-only` or `poster`, graphics approach `type-only`, Swiss and brutalist directions; when the copy is short enough to deserve it.
- In code: size in `vw` with a `rem` term and a cap so zoom still works; line-height below 1. `.giant { font-size: clamp(4rem, 2rem + 18vw, 22rem); line-height: 0.85; letter-spacing: -0.04em; }`
- On screenshot: the word touches or nearly touches the container edges on purpose; at 390px it fits without hyphenation.
- Fails when: the word is a generic noun (Welcome, Hello) or overflow causes a horizontal scrollbar.

### Cropped
- What: letters cut by the container edge, showing only the top or bottom half, or bleeding off the viewport.
- Fits when: poster and editorial layouts; a masthead that behaves like a printed cover.
- In code: the container clips, the text is pushed outside it; keep a visually hidden full copy for screen readers if this is the only heading.
  ```css
  .crop { overflow: hidden; height: 0.55em; font-size: clamp(5rem, 2rem + 20vw, 20rem); }
  .crop > span { display: block; line-height: 1; transform: translateY(-0.2em); }
  ```
- On screenshot: a readable word remains even half shown; the cut edge is straight and aligned to the grid.
- Fails when: the crop removes so much that the word is illegible.

### Rotated and vertical
- What: text turned 90 degrees as a spine, side label, or margin running head.
- Fits when: editorial columns, index lists, poster layouts; labels along the edge of a section.
- In code: `writing-mode` keeps text selectable and accessible; `transform` is for decorative angles only.
  ```css
  .spine    { writing-mode: vertical-rl; text-orientation: mixed; }       /* reads top to bottom */
  .spine-up { writing-mode: vertical-rl; transform: rotate(180deg); }    /* reads bottom to top, print spine */
  .tilt     { transform: rotate(-6deg); transform-origin: left bottom; }
  ```
- On screenshot: the rotated text aligns with a column edge; it does not float in a gap.
- Fails when: body copy is rotated, or a `transform`-rotated element still occupies its unrotated box and pushes neighbours.

### Outlined
- What: hollow letters: stroke without fill, or stroke plus fill in a second colour.
- Fits when: poster, neo-brutalist, risograph, and line-art surface styles; a second headline weight without a second face.
- In code: `-webkit-text-stroke` works in all current engines despite the prefix. `paint-order: stroke fill` keeps the stroke behind the fill so thin letters are not eaten (MDN BCD for text: Chrome 123 full, Firefox 60, Safari 11). `.outline { color: transparent; -webkit-text-stroke: 2px var(--text); } .outline-fill { -webkit-text-stroke: 3px var(--text); paint-order: stroke fill; color: var(--surface); }`
- On screenshot: stroke width constant along the letter, counters still open at the smallest size used.
- Fails when: stroke exceeds about 4 percent of the font size and closes the counters, or outlined text runs below 32px.

### Masked
- What: an image or texture visible only through the letterforms.
- Fits when: the image is the concept (a material, a place, a photograph the site is about). Gradient-through-text is the `harsh-gradients` slop rule; do not do it.
- In code: heavy weights show more image; mask with SVG `<mask>` or CSS `mask-image`, never `background-clip: text` with a gradient (that is the `harsh-gradients` rule); add a plain colour fallback.
  ```html
  <svg class="masked" viewBox="0 0 1200 300" role="img" aria-label="Stone">
    <mask id="word"><text x="0" y="260" font-weight="900" font-size="300" fill="#fff">Stone</text></mask>
    <image href="/img/stone.jpg" width="1200" height="300" preserveAspectRatio="xMidYMid slice" mask="url(#word)"/>
  </svg>
  ```
  ```css
  /* CSS alternative: the heading element itself is the mask shape via an SVG of the word */
  .masked-css { mask-image: url(/img/word.svg); mask-size: contain; mask-repeat: no-repeat; background: url(/img/stone.jpg) center / cover; }
  @supports not (mask-image: none) { .masked-css { background: none; color: var(--text); } }
  ```
- On screenshot: the image is recognisable through the letters; contrast against the surface still meets 3:1 for large text.
- Fails when: the fill is a gradient, or the weight is light so the image reads as noise.

### Kinetic
- What: type that moves: a variable axis animated, letters entering one by one, a headline that changes width on scroll.
- Fits when: motion character `kinetic-type` or `one-load-moment`; one moment per page, honouring reduced motion.
- In code: animate `font-variation-settings` or `font-weight` on a variable font. Split text into spans only when each piece needs its own timing, with `aria-hidden` on the spans and the whole string in `aria-label` on the heading.
  ```css
  @keyframes breathe { from { font-variation-settings: "wght" 300, "wdth" 85; } to { font-variation-settings: "wght" 800, "wdth" 125; } }
  .kinetic { font-variation-settings: "wght" 800, "wdth" 125; }
  @media (prefers-reduced-motion: no-preference) {
    .kinetic { animation: breathe 900ms var(--ease-out) forwards; }  /* one-shot load moment; an infinite loop is the marquee exception only */
  }
  ```
- On screenshot: capture at two frames; each state must be a good composition on its own.
- Fails when: animating `font-size` or `letter-spacing` (relayout every frame), looping animation on body text, or motion running under reduced motion.

## Loading

### Self-hosting
- What: font files served from the site's origin as woff2, declared with `@font-face`.
- Fits when: always. Third-party font CDNs add a connection, leak visitor IPs (a GDPR issue in Germany since the 2022 Munich ruling), and get blocked by some ad blockers.
- In code: download from Google Fonts or Fontshare, or install `@fontsource/<family>` (static) or `@fontsource-variable/<family>` and import only the subsets used.
  ```css
  @font-face { font-family: Archivo; src: url("/fonts/archivo-latin.woff2") format("woff2");
               font-weight: 100 900; font-stretch: 62% 125%; font-display: swap;
               unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+2000-206F, U+20AC, U+2122; }
  ```
- On screenshot: network panel shows fonts from the page origin only; no `fonts.googleapis.com` request.
- Fails when: the `<link href="https://fonts.googleapis.com/...">` from prototyping is left in.

### Subsetting
- What: strip glyphs you do not ship. A full variable family runs 300 to 800 KB; Latin-only is usually 20 to 60 KB.
- Fits when: every self-hosted font. Keep the characters the copy uses: Latin plus the currency, dash, and quote code points above.
- In code: `pyftsubset` from fonttools, or `glyphhanger` to measure a built site first. `--layout-features='*'` keeps OpenType features; the default drops stylistic sets.
  ```sh
  pyftsubset "Archivo[wdth,wght].ttf" --flavor=woff2 --layout-features='*' --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+2000-206F,U+20AC,U+2122" --output-file=public/fonts/archivo-latin.woff2
  npx glyphhanger https://localhost:4321 --subset="Archivo*.ttf" --formats=woff2
  ```
- On screenshot: not visible; check font request sizes in the network panel (target under 100 KB for all faces above the fold).
- Fails when: subsetting drops the en dash, Euro, or German quotes and the fallback font fills them in mid-word.

### font-display and the critical face
- What: `font-display` decides what shows while the font loads. `swap` shows fallback then swaps; `optional` uses the web font only if cached or very fast; `block` hides text briefly.
- Fits when: `swap` for the display face with a tuned fallback (next item); `optional` for body text on content sites where a one-visit fallback is acceptable; never `block`.
- In code: preload exactly one face, the one in the hero; preloading all of them delays everything else.
  ```html
  <link rel="preload" href="/fonts/bodoni-moda-latin.woff2" as="font" type="font/woff2" crossorigin>
  <style>@font-face { font-family: "Bodoni Moda"; src: url("/fonts/bodoni-moda-latin.woff2") format("woff2"); font-display: swap; }</style>
  ```
- On screenshot: a filmstrip or Lighthouse trace shows hero text in the first paint and no second reflow after the swap.
- Fails when: `crossorigin` is missing on the preload (the font is fetched twice), or three faces are preloaded.

### Fallback metrics to kill CLS
- What: a local fallback face scaled so its advance widths and vertical metrics match the web font; the swap changes pixels but not layout.
- Fits when: any face loaded with `swap`. Needed to pass the Lighthouse CLS part of `checks.mjs`.
- In code: generate values with Capsize, `fontaine`, or `next/font` adjustFontFallback rather than guessing. MDN BCD: `size-adjust` Chrome 92, Firefox 92, Safari 17; `ascent-override`, `descent-override`, `line-gap-override` Chrome 87, Firefox 89, Safari Technology Preview only at this check, so Safari may still shift vertically.
  ```css
  @font-face { font-family: "Archivo Fallback"; src: local("Arial");
               size-adjust: 104.2%; ascent-override: 88%; descent-override: 22%; line-gap-override: 0%; }
  :root { --font-display: Archivo, "Archivo Fallback", Arial, sans-serif; }
  ```
- On screenshot: toggle the web font off in devtools; line breaks and block heights stay within a pixel or two.
- Fails when: the fallback is bare `sans-serif` with no override, and headlines reflow by a line on swap.

### unicode-range splitting
- What: several `@font-face` blocks for one family, each covering a script range; the browser downloads only the ranges the page uses.
- Fits when: a site mixes Latin with Cyrillic, Greek, Vietnamese, or Devanagari; or a symbol font should load only when symbols appear.
- In code:
  ```css
  @font-face { font-family: Literata; src: url("/fonts/literata-latin.woff2") format("woff2"); unicode-range: U+0000-00FF, U+2000-206F, U+20AC; }
  @font-face { font-family: Literata; src: url("/fonts/literata-cyrillic.woff2") format("woff2"); unicode-range: U+0400-045F, U+0490-0491, U+2116; }
  ```
- On screenshot: a Latin-only page fetches one file; a page with a Russian quote fetches two.
- Fails when: ranges overlap and both download, or the Latin range omits U+2013 (en dash) and U+201E/U+201C (German quotes).
