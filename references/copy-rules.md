# Copy rules
Stage: 5 Copywriter. Read for: writing every word on the site from the concept, inventing nothing, marking what is missing, and clearing the copy slop rules before the engineer sees the text.

Outputs of this stage: the copy itself (in the content files), DESIGN.md `## Copy voice` (concept noun, three adjectives, two banned words) and DESIGN.md `## Placeholders` (one line per gap). Run `slop_lint.mjs` on the content folder before handing over; copy-scope rules run on comment-blanked text and skip README, CHANGELOG and docs.

## Claims

### Specific claims over adjectives
- What: replace every evaluative adjective with the fact that would make a reader supply the adjective themselves. "Fast delivery" becomes "Ordered by 14:00, delivered tomorrow in Essen." "Premium ingredients" becomes "Flour from Mühle Hasselbach, 40 km away."
- Fits when: every headline, every feature line, every button label.
- In code: grep the content for `best|premium|seamless|powerful|beautiful|innovative|cutting-edge|world-class|effortless|intuitive|robust`; each hit is a sentence to rewrite with a noun, a number or a place.
- On screenshot: read the hero at 390 px. If you can swap the company name for a competitor's and nothing becomes false, the copy has no claims in it.
- Fails when: three adjectives stacked before a noun; a claim with no mechanism ("saves you time": how, how much, compared with what).

### Sourced numbers only
- What: a number appears only with its source inline ("4,200 orders in 2025, from our POS export") or as a footnote marker linking to the source. A number with no source is cut, and the sentence is rewritten around the mechanism.
- Fits when: any digit in marketing copy. Prices, dates, opening hours and addresses are facts the client supplies and need no footnote, but they must come from the brief, not from you.
- In code: `<sup><a href="#src-1">1</a></sup>` with an `<ol class="sources">` at the end of the section or page; the sources list is content, not fine print at 10 px.
- On screenshot: every number on the page sits next to a source, a footnote marker, or is a price, time or address.
- Fails when: slop `fake-stats` fires on `99.9%`, `10x faster`, `2.3M users`, `10,000+ teams`; when a number is "approximately" something nobody measured.

### No invented facts
- What: never write statistics, testimonials, named people, client logos, awards, press mentions, team members or pricing that the brief did not supply. Two options only: omit the section, or insert a placeholder.
- Fits when: the layout from stage 3 has a slot for it and the brief has nothing to fill it.
- In code: delete the section from the page template (preferred when the layout survives without it) or replace the content with a `.placeholder` block (below) when the slot is structural.
- On screenshot: no face you cannot name, no logo wall, no quote marks around text nobody said, no "Trusted by" row.
- Fails when: slop `fake-testimonials` (Jane Doe, Lorem ipsum, pravatar, Acme) or `testimonial-shape` (quote plus author plus role fields) fires; when a price table shows round numbers chosen to look plausible (slop `three-tiers` often follows).

### Placeholder format
- What: a gap in the content is marked in exactly one way. Visible text `[PLACEHOLDER: what is needed]` inside an element with class `placeholder`; the class renders a dashed outline, the page's text colour, no fake content behind it. Every placeholder also appears in DESIGN.md `## Placeholders` as `- [PLACEHOLDER: <what>] at <location>` and in the final summary to the user.
- Fits when: the brief lacks a fact the layout needs (address, opening hours, a photo of the owner, a price, a testimonial).
- In code:
  ```html
  <p class="placeholder">[PLACEHOLDER: owner photo, landscape, at least 1600 px wide]</p>
  ```
  ```css
  .placeholder { outline: 1.5px dashed currentColor; outline-offset: 4px; padding: 0.5rem 0.75rem; font: inherit; }
  ```
  ```
  ## Placeholders
  - [PLACEHOLDER: owner photo, landscape, at least 1600 px wide] at /about, section "Who bakes"
  - [PLACEHOLDER: opening hours, Monday to Saturday] at footer, every page
  ```
  The bracketed text starts with what is needed, then constraints (size, format, count). No `TODO`, no `TBD`, no grey boxes with made-up words.
- On screenshot: the dashed outline is visible at 390 px and the text inside is readable; nothing else on the page looks like a placeholder.
- Fails when: a stock photo stands in for the owner; "Coming soon" replaces a section (either ship it or remove it); the placeholder is listed in DESIGN.md but not visible on the page, or the reverse.

## Voice

### Voice derived from the concept
- What: three lines, written into DESIGN.md `## Copy voice`. Line 1: the concept noun from `## Concept`. Line 2: three adjectives that describe how that noun would talk if it could. Line 3: two words the voice would never use (usually the two the category always uses). Every sentence on the site is tested against the three adjectives.
- Fits when: before writing a single headline. If `## Concept` has no noun, send it back to stage 2.
- In code:
  ```
  ## Copy voice
  - Concept noun: paper bag
  - Adjectives: plain, warm, early-morning
  - Banned: artisanal, curated
  ```
  Worked example, bakery, concept "paper bag". The bag is brown, unprinted, folded at the top, still warm. Plain: short common words, no French. Warm: first person plural, names the baker and the street. Early-morning: times appear in copy ("From 6:30, the first Roggen is out at 7"). Banned: artisanal (every bakery says it), curated (nothing here is curated, it is baked). Headline that passes: "Bread from Rüttenscheid, baked at five, sold warm." Headline that fails: "Artisanal breads, lovingly crafted."

  ```
  ## Copy voice
  - Concept noun: ledger
  - Adjectives: exact, dated, reconciled
  - Banned: seamless, empower
  ```
  Worked example, fintech, concept "ledger". A ledger is ruled, every line has a date and a counterparty, and the columns balance. Exact: numbers with units and dates, never "around". Dated: copy says when ("Statements close on the last banking day"). Reconciled: every claim has its other side (fee shown next to what it pays for). Banned: seamless (a ledger has seams, that is the point), empower (ledgers record, they do not empower). Headline that passes: "Every transfer, posted the day it clears, with the fee on the same line." Headline that fails: "Seamless payments that empower your business."
- On screenshot: read the hero and one body paragraph; could you guess the three adjectives from them? If a stranger would guess "friendly, modern, professional", the voice has not reached the page.
- Fails when: the adjectives are category defaults (modern, clean, trustworthy); when the banned words are ones nobody would have used anyway; when body copy and button labels have different voices.

### Headline rules
- What: one idea per headline. Subject, verb, object, in that order. Concrete nouns. Under twelve words for an h1, under eight for section headings.
- Fits when: every h1 to h3.
- In code: no `<em>` or `<i>` inside h1 to h3 (slop `italic-word`, red); no pill, badge or rounded label above the h1 (slop `pill-above-headline`, red); no small uppercase letterspaced line above any heading (slop `eyebrow`, yellow, threshold 2); no "It's not X, it's Y" construction (slop `not-x-its-y`, red); no run of two-word fragments (slop `two-word-sentences`, yellow, threshold 1); no em dash (slop `em-dash`, red); no "quiet" or "quietly" (slop `word-quiet`, red); no "real" as an anti-claim (slop `word-real`, yellow, threshold 1).
  ```
  Passes: We deliver to all of Essen by bicycle before noon.
  Fails:  Ship faster. Sleep better.               (two-word-sentences, no subject)
  Fails:  It's not a bakery, it's a neighbourhood.  (not-x-its-y)
  Fails:  Bread that is actually good               (italic adverb, anti-claim)
  ```
- On screenshot: cover the logo; the h1 alone should tell you what the site sells and to whom.
- Fails when: the headline is a slogan that needs the subhead to make sense; when emphasis is carried by slant or a pill instead of word choice.

## Microcopy

### Buttons
- What: verb plus object, two to four words, describing what happens next: "Order bread", "See opening hours", "Download the price list (PDF, 240 KB)". No arrows except on links that leave the site or advance a multi-step flow (slop `arrows`, yellow, threshold 2). The primary action on a page appears once.
- Fits when: every `<button>` and every link styled as a button.
- In code: `<button type="submit">Send message</button>`, not "Submit"; `<a href="https://maps…">Open in Google Maps</a>` may carry an external-link icon with `aria-hidden="true"` and the words "opens in a new tab" when `target="_blank"`.
- On screenshot: read only the buttons on the page; they form a list of things a visitor can do here.
- Fails when: "Learn more", "Click here", "Get started" (no object); "Submit"; two primary buttons side by side; an arrow on every card.

### Forms
- What: label above the field in sentence case; an example value in the placeholder prefixed with a hint word ("like name@example.com"); help text under the field when a rule exists (format, length, what the data is for); error text that says what to do, not what went wrong.
- Fits when: contact, newsletter, booking, checkout.
- In code: see quality.md for the markup. Copy pattern for errors: `<what to do> like <example>`. "Enter a postcode with five digits, like 45130." Not "Invalid postcode."
- On screenshot: every field shows its label without focus; the error state screenshot shows a sentence a stranger could act on.
- Fails when: placeholder is the only label (disappears on typing); "This field is required" with no name of the field; a privacy sentence under the submit that promises things the policy does not say.

### Empty and error states
- What: an empty state says what will appear here and how to make it appear ("No orders yet. Your first order shows here after checkout."). An error state names the thing that failed, what the visitor can do now, and how to reach a person if that fails. Both in the site's voice, no apologies longer than two words.
- Fits when: search with no results, lists before first use, failed fetches, offline, the 404 page.
- In code: each state is a component with `role="status"` (empty) or `role="alert"` (error) and one action. 404 copy: "There is no page at this address. The menu above lists every page we have." plus a home link.
- On screenshot: the state is as designed as the content it replaces: same type scale, same measure; no centred grey icon with a single word.
- Fails when: "Oops! Something went wrong"; a blank region; an error code with no next step; a joke that assumes the visitor is not annoyed.

### Confirmation
- What: after an action, say what happened, what happens next and when. "Your message was sent. We reply within one working day from kontakt@…". Keep the data the visitor entered visible for checking.
- Fits when: form submit, order placed, newsletter signup, file download started.
- In code: a thank-you page or inline `role="status"` block; the page carries `noindex`; the heading states the outcome, not "Thank you".
- On screenshot: the confirmation names the time frame and the channel the reply arrives on.
- Fails when: a toast that disappears in three seconds; "Success!" with no detail; a confirmation that invites signup to something else.

## Length and rhythm

### Sentence length variety
- What: alternate. A long sentence that carries a mechanism, then a short one that lands it. Average 12 to 18 words, with range from 4 to 30. Never two fragments in a row.
- Fits when: body copy, section intros, about pages.
- In code: in a draft, mark each sentence length in the margin; if three consecutive sentences are within two words of each other, rewrite one.
- On screenshot: the ragged right edge of a paragraph varies; a paragraph whose lines are all the same length reads as a list.
- Fails when: everything is a 7-word punch; everything is a 25-word compound; the staccato pattern trips slop `two-word-sentences`.

### Paragraph caps per section
- What: hero: one headline, one sentence of support, one action. Feature or service section: an intro of at most two sentences, then items of at most 40 words each. About: four paragraphs of at most 70 words. Footer: addresses and hours as data, one sentence of text at most.
- Fits when: laying out any section; the copy length is set before the layout is drawn, not fitted afterwards.
- In code: a `wc -w` per content block during review; anything over the cap is cut, not shrunk in font size.
- On screenshot: at 390 px no paragraph runs taller than the viewport; at 1440 px the measure is 45 to 75 characters and no paragraph exceeds eight lines.
- Fails when: the hero has a three-sentence subhead; when a section needs "Read more" to hide its own length.

### Reading level
- What: aim for a 13-year-old reader: common words, active voice, one clause per sentence most of the time, technical terms defined on first use. German copy: avoid nominal style (Substantivierungen), prefer verbs, keep compounds under four parts, use the du or Sie form the brief specifies and never mix them.
- Fits when: all copy including legal pages where the law allows plain language (the Impressum has fixed content; the Datenschutzerklärung can be plain).
- In code: run the text through a readability check (Flesch for English, Wiener Sachtextformel or Flesch-Kincaid DE for German) and record the score in `## Copy voice` as a fourth line if the client asks.
- On screenshot: read the hero aloud once; if you stumble, rewrite it.
- Fails when: jargon from the brief is copied unexplained; passive voice hides who does what ("Orders are processed"); Denglisch where a German word exists.

## Forbidden list

| rule id | severity, threshold | what it catches | fix |
|---|---|---|---|
| `em-dash` | red, 0 | em dash in copy, `&mdash;` | period, colon, comma, parentheses; rewrite the sentence |
| `two-word-sentences` | yellow, 1 | two or more two-word fragments in a row | one sentence with subject, verb, object |
| `word-quiet` | red, 0 | "quiet", "quietly" as a mood claim | state the mechanism that produces the calm |
| `word-real` | yellow, 1 | "real" as an anti-claim, "actually works" | name the specific thing (the ingredient, the time, the place) |
| `fake-stats` | red, 0 | 99.9%, 10x faster, 2.3M users, 10,000+ teams | source inline or cut; describe the mechanism |
| `fake-testimonials` | red, 0 | Jane Doe, Lorem ipsum, pravatar, CEO of Acme | zero testimonials until one linkable one exists; placeholder if the slot is structural |
| `testimonial-shape` | white, 3 | quote plus author plus role data | verify every person; if any is invented, cut all |
| `not-x-its-y` | red, 0 | "It's not X, it's Y" | say what it is on the first try |
| `dots` | yellow, 2 | middots gluing metadata ("Essen · 2025 · Bakery") | a list, a table, or a sentence |
| `arrows` | yellow, 2 | arrow glyph or ArrowRight icon on buttons | arrow only on links that leave the page or advance a flow |
| `eyebrow` | yellow, 2 | uppercase letterspaced label above a heading | delete; fix the heading |
| `italic-word` | red, 0 | one italic word inside h1 to h3 | cut the word, or give it weight or size |
| `pill-above-headline` | red, 0 | badge or pill above the h1 | delete; news goes in a banner or the headline |
| `checkmark-bullets` | yellow, 3 | walls of tick bullets | plain bullets or prose; ticks only in a comparison with crosses |
| `numbered-sections` | yellow, 3 | 01 / 02 / 03 on unordered sections | number only sequences a reader follows in order |
| `three-tiers` | yellow, 0 | Free / Pro / Enterprise, "Most popular" | price what is sold, with the client's numbers |

Red rules fail the build on one hit and cannot be waived, except liquid-glass and bento-grid which carry an explicit waivable flag. Yellow rules fail above their threshold and can be waived in DESIGN.md `## Slop waivers` only if marked `waivable: true` in slop-rules.yaml; none of the copy rules are, so the fix is always the rewrite.
