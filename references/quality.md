# Quality
Stage: 7 Front-end engineer, 8 Reviewer. Read for: the accessibility, performance and completeness bar every build must clear, and how to read the output of `scripts/checks.mjs` and `scripts/screenshot.mjs`.

Reports land in `<project>/review/`. The reviewer fails a round on any exit code 1 from `checks.mjs` and records the fix list in DESIGN.md `## Review log`.

## Accessibility

### WCAG 2.2 AA as the floor
- What: every page meets WCAG 2.2 level AA. The 2.2 additions that bite on marketing sites: focus not obscured (2.4.11), target size minimum (2.5.8), dragging alternatives (2.5.7), consistent help placement (3.2.6), redundant entry (3.3.7), accessible authentication (3.3.8).
- Fits when: every site, every page, including 404 and legal pages.
- In code: run `checks.mjs --only axe,contrast` on each page; axe covers roughly half of AA automatically, the rest is the keyboard path and reading order below.
- On screenshot: nothing specific; the a11y checks are in the report, not the pixels. Contrast failures are listed per element with the measured ratio.
- Fails when: any axe violation with impact `serious` or `critical`; any text under 4.5:1 (3:1 for text at 24 px or 18.66 px bold); any UI component boundary under 3:1.

### Semantic HTML and landmarks
- What: one `<header>`, one `<main>`, one `<footer>` per page; `<nav>` with `aria-label` when there are two; `<section>` only with a heading; `<article>` for self-contained items; `<ul>`/`<ol>` for lists; `<table>` for tabular data with `<th scope>`.
- Fits when: always. Divs are for layout only.
- In code: `<main id="main">` as the skip-link target; `<nav aria-label="Primary">` and `<nav aria-label="Footer">`.
- On screenshot: not visible; check with the html-validate section of the report and the landmark list in axe.
- Fails when: `<div class="header">`; a `<section>` without a heading; buttons made from `<div onclick>`; `<br>` used for spacing.

### Focus states
- What: every focusable element shows a visible focus indicator at 3:1 against adjacent colours, at least 2 px thick, that does not rely on colour alone (an outline, not a colour swap).
- Fits when: every link, button, input, summary, and anything with `tabindex="0"`.
- In code: `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px }` and `:focus:not(:focus-visible) { outline: none }` so mouse clicks show no ring. Pick `--focus` from the palette with 3:1 against both the surface and the primary colour; `palette.mjs` reports accent/surface.
- On screenshot: screenshot with the first link focused (Playwright `page.keyboard.press("Tab")` before capture) shows a ring that is distinct from hover styling.
- Fails when: `outline: none` with no replacement; a focus ring that matches the button border colour; a sticky header that covers the focused element (2.4.11).

### Minimum target size
- What: WCAG 2.5.8 (AA, new in 2.2): pointer targets are at least 24 by 24 CSS pixels, or have 24 px of spacing from neighbours. Exceptions in the criterion: inline links in prose, targets whose size is set by the user agent, and essential presentations. The 2.2 page on w3.org was behind a bot check when this file was written; the numbers are from the published criterion and were not re-fetched.
- Fits when: nav links, icon buttons, close buttons, pagination, social links in the footer.
- In code: `min-block-size: 24px; min-inline-size: 24px` on icon buttons; aim for 44 px on primary controls; footer link rows with `padding-block: 6px` and `gap: 8px`.
- On screenshot: at 390 px, no two tappable things sit closer than a fingertip; icon buttons have visible padding around the glyph.
- Fails when: a 16 px icon is the whole button; nav links stacked with no padding; a carousel dot row at 8 px dots and 4 px gaps.

### Alt text
- What: informative images get an alt that says what the image shows in the context of the page; functional images (a logo link) say the destination; decorative images get `alt=""` so screen readers skip them. No "image of", no filenames.
- Fits when: every `<img>`, `<svg>` (`role="img"` with `<title>`, or `aria-hidden="true"` when decorative), CSS backgrounds carrying meaning (move them into `<img>`).
- In code: `<img src="…" alt="Three loaves of sourdough on a cooling rack" width="1200" height="800">`; decorative: `<img alt="" …>`; inline SVG icon beside a text label: `aria-hidden="true" focusable="false"`.
- On screenshot: not visible; axe reports `image-alt` violations; grep the HTML for `alt=` count versus `<img` count.
- Fails when: alt repeats the caption; alt on a decorative texture reads "background"; an icon-only button has no accessible name.

### Keyboard paths
- What: everything a mouse can do, Tab, Shift+Tab, Enter, Space, Escape and the arrow keys can do. Focus order follows visual order. Nothing traps focus except an open modal, which returns focus on close.
- Fits when: nav menus, disclosure panels, galleries, dialogs, custom controls.
- In code: `<dialog>` with `showModal()` handles trap and Escape; `<details>/<summary>` for disclosures; a menu button pattern with `aria-expanded`; galleries with visible previous and next `<button>`s, not swipe only.
- On screenshot: a screenshot sequence tabbing through the hero shows focus landing on each visible control in order, none skipped, none landing on invisible elements.
- Fails when: the hidden mobile menu is still in the tab order on desktop; a custom cursor or hover reveal is the only path to content; focus disappears after a dialog closes.

### Captions for video
- What: any video with speech ships a `<track kind="captions">` WebVTT file; autoplaying hero video is muted, has no speech, respects `prefers-reduced-motion` (do not autoplay under reduce) and has a pause control.
- Fits when: product demos, founder clips, background loops.
- In code: `<video controls muted playsinline preload="metadata" poster="…"><source src="x.webm" type="video/webm"><source src="x.mp4" type="video/mp4"><track kind="captions" srclang="en" src="x.vtt" default></video>`.
- On screenshot: the poster frame is visible at load; a caption line is visible when the video is captured mid-play.
- Fails when: a looping background video has no pause; speech video has only auto-generated captions nobody checked; `autoplay` without `muted` (blocked anyway).

### Skip link
- What: the first focusable element on the page is a link to `#main`, visually hidden until focused.
- Fits when: every page with a nav.
- In code: `<a class="skip" href="#main">Skip to content</a>` as the first child of `<body>`; `.skip { position: absolute; translate: 0 -200% } .skip:focus-visible { translate: 0 1rem }`; `<main id="main" tabindex="-1">` so the target takes focus in every browser.
- On screenshot: a screenshot after one Tab press shows the skip link at the top left over the header.
- Fails when: the link exists but `#main` is missing; it is `display: none` (never focusable).

### Heading order
- What: one `<h1>` per page, which is the page's subject, not the site name. Levels descend without skipping. Headings describe the section below them; visual size comes from classes, not from picking a level.
- Fits when: every page; the 404 page too.
- In code: a `.display`, `.title`, `.heading` class set from `type_scale.mjs` steps, applied independently of `h1` to `h4`.
- On screenshot: reading the headings top to bottom gives a sensible outline of the page.
- Fails when: the logo is an `<h1>`; the hero uses `<h2>` because `<h1>` looked too big; cards use `<h5>` under an `<h2>`.

### Form labels and errors
- What: every input has a visible `<label for>`; required fields are marked in the label text, not by colour; errors are text placed next to the field, linked with `aria-describedby`, and say how to fix the problem; the field gets `aria-invalid="true"`.
- Fits when: contact forms, newsletter fields, signup, checkout.
- In code:
  ```html
  <label for="email">Email</label>
  <input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-hint email-err">
  <p id="email-hint">We reply to this address.</p>
  <p id="email-err" role="alert" hidden>Enter an address with an @ sign, like name@example.com</p>
  ```
  `autocomplete` tokens on every field (1.3.5). Do not clear fields on error (3.3.7).
- On screenshot: labels sit above fields; an error screenshot shows text under the field, not only a red border.
- Fails when: placeholder is the only label; errors appear in a toast far from the field; the submit button is disabled until valid (no path to learn what is wrong).

### aria only when HTML cannot
- What: use native elements first. `aria-*` is for patterns HTML lacks (tabs, combobox, live regions) and for naming things (`aria-label`, `aria-labelledby`). No `role` that duplicates the element's own role.
- Fits when: tempted to write `role="button"` or `aria-label` on something that already has text.
- In code: `<button>` not `<div role="button" tabindex="0">`; `<details>` not `aria-expanded` on a div; `aria-live="polite"` on the one container that announces async results.
- On screenshot: no visible effect; axe flags `aria-allowed-role`, `aria-hidden-focus`, `aria-valid-attr-value`.
- Fails when: `aria-label` overrides visible text with something different (voice control breaks); `aria-hidden="true"` on a container holding focusable elements.

## Performance

### Core Web Vitals thresholds
- What: at the 75th percentile: LCP within 2.5 s, INP at or under 200 ms, CLS at or under 0.1 (verified on web.dev/articles/vitals). Lighthouse in `checks.mjs --lighthouse` reports the lab proxies; performance and accessibility must score 90 or more.
- Fits when: every page; measured at 390 px on a throttled profile and at 1440 px.
- In code: the LCP element is the hero image or headline; it is in the initial HTML (no client render), not lazy loaded, and its font is preloaded. CLS: every image and embed has `width` and `height`; fonts use `size-adjust`; nothing inserts above existing content after load. INP: no long tasks on first interaction; hydration kept out of the hero.
- On screenshot: the fold screenshot at 390 px matches the final layout (no late shifts). `screenshot.mjs` disables animations, so a late-shift comparison is a manual Playwright step: capture the fold at 1 s and 3 s yourself and diff.
- Fails when: a web font swap moves the headline; a cookie banner pushes content down; the hero image is `loading="lazy"`.

### Image formats and sizes
- What: AVIF first, WebP fallback, JPEG/PNG last, served through `<picture>` or `srcset` with widths matching the layout (at least 400, 800, 1200, 1600). Every `<img>` has `width` and `height`. The hero image gets `fetchpriority="high"` and no lazy loading; everything below the fold gets `loading="lazy" decoding="async"`.
- Fits when: any raster image.
- In code:
  ```html
  <img src="hero-1200.jpg" srcset="hero-800.avif 800w, hero-1200.avif 1200w, hero-1600.avif 1600w"
       sizes="(min-width: 1024px) 60vw, 100vw" width="1600" height="1000"
       alt="…" fetchpriority="high" decoding="async">
  ```
  Astro's `<Image>` emits this. Target under 200 KB for the hero at 1600 px.
- On screenshot: no image is blurry at 1440 px and none is served at 3000 px for a 400 px slot (check the Network panel sizes column).
- Fails when: a 4 MB PNG hero; SVG logos exported as PNG; `object-fit: cover` hiding that the source is the wrong aspect ratio.

### Font subsetting and size-adjust
- What: self-host fonts as WOFF2, subset to the languages used (Latin plus the characters the copy needs; check for the German eszett and umlauts), two to four files total, `font-display: swap` with a metric-matched fallback so swap does not shift layout.
- Fits when: any web font. Variable fonts cut file count; still subset them.
- In code:
  ```css
  @font-face { font-family: "Display"; src: url(/fonts/display.woff2) format("woff2"); font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+2000-206F, U+20AC; }
  @font-face { font-family: "Display Fallback"; src: local("Arial"); size-adjust: 104%; ascent-override: 92%; descent-override: 24%; line-gap-override: 0%; }
  ```
  Compute override values with a fallback-metrics tool (Capsize or fontaine); `<link rel="preload" as="font" type="font/woff2" crossorigin>` for the display face used in the hero only.
- On screenshot: a screenshot at 300 ms with fonts blocked and one at 3 s show the same line breaks in the hero.
- Fails when: Google Fonts linked from the CDN on a German-market site (third-party request, consent question); more than 300 KB of fonts; `font-display: block` hiding the headline.

### JavaScript budget
- What: under 100 KB compressed JavaScript on a marketing site, zero JavaScript until an interaction where possible. Astro islands with `client:visible` or `client:idle`; no framework runtime for static pages.
- Fits when: every page. Stage 6 motion counts against this budget: GSAP core plus one plugin is roughly 30 KB compressed.
- In code: check `dist/` after build: `find dist -name "*.js" | xargs gzip -c | wc -c`. No analytics, chat widgets or A/B scripts without a line in DESIGN.md `## Tools` saying why.
- On screenshot: page renders fully with JavaScript disabled (Playwright `javaScriptEnabled: false`); only the island interactions are missing.
- Fails when: the nav needs JS to open on mobile (use `<details>` or a checkbox hack with a `<button>` enhancement); a carousel library for three images; a 400 KB bundle for a form.

### Third-party scripts
- What: none by default. Each one needs: a reason, a consent path if it sets cookies or sends personal data, `async` or `defer`, and a self-hosted alternative considered. Fonts, maps, video embeds and analytics are the usual offenders.
- Fits when: anyone proposes a tag.
- In code: embed video as a poster image that loads the player on click (facade); maps as a static image linking to the provider; analytics as a cookieless, self-hosted or server-side option when any at all.
- On screenshot: the Network panel at load shows only first-party origins.
- Fails when: a tag manager is added "for later"; a YouTube iframe loads 1 MB on a page nobody plays it on.

## Completeness

### Meta and Open Graph
- What: `<title>` of 50 to 60 characters as "Page subject, Site name"; `<meta name="description">` of 120 to 155 characters written as copy, not keywords; `og:title`, `og:description`, `og:image` (1200 by 630 PNG or JPEG under 300 KB, designed in the site's type and colour, not a screenshot), `og:url`, `twitter:card=summary_large_image`; `<link rel="canonical">`; `<html lang="de">` or the page language.
- Fits when: every page, including 404 (noindex there).
- In code: one layout component takes `title`, `description`, `image` props and emits the set; the OG image is a designed asset from stage 3's graphics language.
- On screenshot: paste the URL into a social preview tool and screenshot the card; the image is legible at 600 px wide.
- Fails when: all pages share one description; the OG image is a cropped hero photo with text cut off; `lang` is missing (screen reader pronunciation and hyphenation break).

### Favicon set
- What: `favicon.svg` (with a `prefers-color-scheme` media query inside for dark tabs), `favicon-32.png` for browsers that ignore SVG, `apple-touch-icon.png` at 180 by 180 with a solid background, and a `site.webmanifest` naming 192 and 512 PNGs.
- Fits when: every site. The mark comes from stage 3, not a generic letter.
- In code: `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`, `<link rel="icon" href="/favicon-32.png" sizes="32x32">`, `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`, `<link rel="manifest" href="/site.webmanifest">`.
- On screenshot: a browser tab screenshot shows the mark legibly at 16 px; a home-screen icon has no transparent corners.
- Fails when: only `favicon.ico` from a generator; the mark at 16 px is a smudge (simplify it for small sizes).

### 404 page
- What: a designed page in the site's voice that says the page was not found, offers the primary navigation and a link home, and returns HTTP 404 with `noindex`. Same layout component as other pages.
- Fits when: every site. Astro: `src/pages/404.astro`.
- In code: no search box unless the site has search; no joke that needs context; copy follows copy-rules.md.
- On screenshot: at 390 px the heading, one sentence, and the home link are visible without scrolling.
- Fails when: the host's default 404; the page returns 200; it has its own unrelated styling.

### Structured data
- What: JSON-LD in `<head>` for the type that matches the site: `Organization` (logo, url, sameAs), `LocalBusiness` subtypes (address, openingHoursSpecification, geo) for a shop or practice, `Product` with `offers` only when price is published and true, `Article` for blog posts, `BreadcrumbList` on nested pages.
- Fits when: the data is on the page already. Structured data repeats facts, it does not add them.
- In code: `<script type="application/ld+json">` emitted by the layout from the same source as the visible content; validate with the Schema.org validator before shipping.
- On screenshot: the validator result screenshot shows zero errors.
- Fails when: `aggregateRating` with invented ratings (slop `fake-stats` in another costume); `Product` with a placeholder price; opening hours that differ from the footer.

### Print styles
- What: a `@media print` block when the content is something people print: recipes, directions, legal pages, event details, documentation. Hide nav, footer, motion, backgrounds; expand link URLs after link text; set `orphans`/`widows`.
- Fits when: the brief mentions printing or the content type implies it. Skip for pure marketing pages.
- In code: `@media print { nav, footer, .marquee { display: none } a[href^="http"]::after { content: " (" attr(href) ")" } body { color: #000; background: #fff } }`.
- On screenshot: `page.emulateMedia({ media: "print" })` then capture; one or two pages, legible, no dark grounds.
- Fails when: a dark-ground design prints 20 pages of black; the price list prints without the prices (they were in a background image).

### Robots and sitemap
- What: `robots.txt` allowing crawl and pointing at `/sitemap-index.xml`; a sitemap listing every public page with `lastmod`; `noindex` on 404, thank-you and preview pages.
- Fits when: every public site. Astro: `@astrojs/sitemap`.
- In code: `Sitemap: https://example.de/sitemap-index.xml` in robots.txt; `<meta name="robots" content="noindex">` on utility pages.
- On screenshot: not visible; `checks.mjs` links check confirms sitemap URLs resolve.
- Fails when: the staging `Disallow: /` ships to production; the sitemap lists `localhost`.

### Legal pages
- What: terms and a privacy policy only when the site takes signups or payment; then slop rules `no-tos` and `no-privacy` run (condition `signup-or-payment`, red severity, not waivable) and probe the file tree for `terms`, `agb`, `privacy`, `datenschutz`, `impressum`. German-market sites have an Impressum duty under § 5 DDG for any business site regardless of signups, and a Datenschutzerklärung under the DSGVO as soon as anything processes personal data (a contact form, fonts from a CDN, analytics). Write these from what the site actually collects; never paste a generator's output unread.
- Fits when: `## Site facts` says `Signup or payment: yes`; or the site is a German business presence (Impressum always); or the site has a contact form (Datenschutz).
- In code: `src/pages/impressum.astro`, `src/pages/datenschutz.astro` (or `/privacy`, `/terms`), linked from the footer on every page, reachable in two clicks (German case law on "leicht erkennbar, unmittelbar erreichbar").
- On screenshot: the footer at 390 px shows the legal links without scrolling horizontally.
- Fails when: an Impressum with a placeholder address (use `[PLACEHOLDER: registered address]` per copy-rules.md and list it in `## Placeholders`); a privacy policy mentioning analytics the site does not run, or omitting the contact form.

### Loading states for async data
- What: when `## Site facts` says `Async data: yes`, every region that fills after load has a skeleton sized like the content it replaces (slop `no-skeleton`, yellow, absence probe for `skeleton`, `shimmer`, `loading.*`, `suspense`). Static sites with no fetches skip this.
- Fits when: prices, availability, a feed, search results.
- In code: a `.skeleton` block with the same `aspect-ratio` or `min-block-size` as the content, `aria-busy="true"` on the region, `aria-live="polite"` on the result container; also an empty state and an error state with copy (see copy-rules.md).
- On screenshot: a capture with the network throttled shows grey blocks where the data will land, and the layout does not shift when it arrives.
- Fails when: a spinner centred in a 0-height box; content jumps on arrival; the skeleton shimmers under `prefers-reduced-motion: reduce`.

## Checks

### Reading checks.mjs output
- What: `checks.mjs <url|file.html> [--out <dir>] [--only axe,contrast,html,links,lighthouse] [--lighthouse] [--json]`. Human mode prints one section per check; `--out <dir>` writes the same structure to `<dir>/checks.json` and `--json` prints it to stdout. Exit 0 means all pass; 1 means any critical or serious axe violation, any contrast failure, any html-validate error, any broken internal link, or Lighthouse performance or accessibility below 90; 2 is a usage error; 3 means the page failed to load.
- Fits when: stage 7 before handing over (`--only axe,contrast,html,links`, fast) and stage 8 on every round with `--lighthouse` against the built `dist/` served locally.
- In code: read sections in this order. `axe`: each violation lists rule id, impact, and the failing selectors; fix `serious` and `critical` first, the rest are advisory. `contrast`: one line per element with foreground, background, measured ratio and required ratio; a failure on text over an image means the overlay or scrim is too light. `html`: html-validate errors with file:line; warnings do not fail. `links`: each broken internal href with the page it appears on. `lighthouse`: four category scores; performance under 90 at 390 px usually means LCP image or fonts.
  ```
  node scripts/checks.mjs http://localhost:4321/ --out review --lighthouse
  node scripts/checks.mjs dist/index.html --only axe,contrast,html --json
  ```
- On screenshot: the reviewer pastes the summary line (counts per section plus exit code) into DESIGN.md `## Review log` with the round number.
- Fails when: the reviewer runs it against the dev server with HMR scripts (Lighthouse scores drop; always build first); when `--only` skips `links` and the sitemap has dead pages.

### Reading screenshot.mjs output
- What: `screenshot.mjs <url|file.html> --out <dir> [--widths 390,768,1440] [--name <prefix>] [--full|--fold] [--json]`. Writes `<prefix>-<width>.png`, full page by default, `--fold` for the first viewport only. Exit 0 on success, 3 when the page failed to load (treat as a broken build, not a design finding).
- Fits when: stage 7 after each page is built; stage 8 for the swap test and category test in review-rubric.md, and for every claim of "fixed" (no fix is accepted without a new screenshot).
- In code: `node scripts/screenshot.mjs http://localhost:4321/ --out review --name home` for full pages; add `--fold --widths 390,1440 --name home-fold` for the first viewport. Read the three widths in order 390, 768, 1440. At 390 check: no horizontal scroll (page width equals viewport), nothing clipped, tap targets spaced, type at least 16 px for body. At 768 check the layout has a deliberate mid state (not the 390 layout stretched). At 1440 check measure (45 to 75 characters per line) and that the grid from `## Layout structure` is visible in alignments.
- On screenshot: the fold capture at 390 shows the headline, one line of support and the primary action; the full capture has no empty bands over 200 px tall between sections.
- Fails when: a fix is reported without a fresh `<prefix>-<width>.png`; captures are taken before fonts load (add a small wait or check `document.fonts.ready` in the script); the reviewer only looks at 1440.
