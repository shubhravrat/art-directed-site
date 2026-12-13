# DESIGN.md: Izakaya Kreuzberg, das Reservierungsbuch

## Brief
Purpose and primary action: reserve one of twelve counter seats by sending a prefilled e-mail from a line in the ledger (no payment, no online booking system). Secondary: find the opening date, hours and address.
Audience: Kreuzberg locals and Berlin food-curious, 25 to 45, arriving from Instagram or a friend, on phones.
Assets: none supplied. Restaurant name, chef, address, phone, e-mail, opening day, hours, prices and the counter photograph are all placeholders.
Feeling to leave: twelve seats, one counter, you watch the cook; small and deliberate, opening soon.
Avoid: Japan cliche (cherry blossom, red and black, brush-stroke fonts, lanterns), delivery look, "authentic".
Category conventions observed (Restaurant baseline): cream ground, tomato primary, olive accent, full-bleed food hero, top-bar nav, booking widget.
- Assumed: language: German first (`lang="de"`), one English sentence beside the booking action so a non-German visitor can still book
- Assumed: two sittings per evening do not exist as a fact; the ledger has one line per seat, not per time

## Site facts
- Signup or payment: no
- Async data: no
- Product with UI: no
- Mode: quick
- Attended: no

## Panel record
Quick panel (03, 06, 09, 10), 4 ballots, instant-runoff, P02 (09-experience-director) won with 3 of 4 first preferences; shortlist P02, P03, P01; vetoes: 09 on P04 (horizontal band hides the action), 10 on P03 (strip wall fails swap and category tests), both not lead, recorded; base seed 777, per-director axes seeds 780, 783, 786, 787; round 1 was rerun once after all 4 first pitches converged on 'twelve stools' (shared axis roll), fixed by per-director axis rolls and the signature rule.
Lead: P02, 09-experience-director. Concept: the reservation ledger, the page is the counter's ruled booking book, and reserving is writing your name on a line. Source: the dog-eared yoyaku book kept beside the till, twelve ruled lines per night, pencil, a phone number on the inside cover.
Grafts: from P03 (06-typographer, stolen by 03, 09 and 10): the single non-dish line carrying the phone number set exactly as large as the dearest price.
Vetoes and flaws: vetoes were on P04 and P03, not the lead, recorded not applied. 06 flaw on P01 and 10 flaw on P03 do not touch the lead. Risk named by the lead itself: blank ruled lines read as live availability; fix applied: every line states "Wir bestätigen per Antwort" and a note under the ledger says the lines show no availability.

## Concept
The reservation ledger. The ruled booking book by the till, printed as a two-ink riso: navy for every word and rule, a warm yellow-ochre ink only on the twelve lines a guest can write on. Tapping a line opens a prefilled mail; the ink on every line says we confirm by reply.

## Divergence axes
Rolled: type=neo-grotesque, layout=sidebar, colour=two-colour, graphics=type-only, surface=risograph, motion=one-load-moment; constraints: a single image (seed 786, director 09). Shared roll (seed 777): type=slab, layout=single-column, colour=neutral-plus-one, graphics=photography, surface=line-art, motion=hover-only; constraints: type-only hero; hand-drawn only.
- Type personality: neo-grotesque
- Layout structure: sidebar
- Colour logic: two-colour
- Graphics approach: type-only
- Surface style: risograph
- Motion character: one-load-moment
Constraints kept: type-only hero (the fold is the headline and the first ruled lines, no image). Hand-drawn only (no illustration exists on the page; rules are rules, not drawings, so nothing competes with the primary action). A single image (the counter before opening, kept as one placeholder figure below the ledger; it never takes the fold from the action).

## Type
- Display: IBM Plex Sans (neo-grotesque)
- Body: IBM Plex Sans (neo-grotesque)
- Mono: IBM Plex Mono
- Scale ratio: 1.25
Reason: Plex is the neo-grotesque with the most voice in the open catalogue (the pitch asked for one neo-grotesque, tabular figures, 18px body); Plex Mono is its sibling and carries the line numbers and placeholder prices in tabular figures, the way the till prints. Not Inter (slop rule), not Instrument Serif. Loaded with one Google Fonts link, `font-display: swap`, fallback stack `"Helvetica Neue", Arial, sans-serif` and `"SFMono-Regular", Menlo, monospace`.
Scale (type_scale.mjs --ratio 1.25 --base 18 --min-base 17):
--step--2: clamp(0.68rem, 0.665rem + 0.061vw, 0.72rem)
--step--1: clamp(0.875rem, 0.86rem + 0.06vw, 0.9rem)
--step-0: clamp(1.063rem, 1.039rem + 0.095vw, 1.125rem)
--step-1: clamp(1.257rem, 1.201rem + 0.228vw, 1.406rem)
--step-2: clamp(1.487rem, 1.386rem + 0.413vw, 1.758rem)
--step-3: clamp(1.759rem, 1.597rem + 0.668vw, 2.197rem)
--step-4: clamp(2.081rem, 1.834rem + 1.014vw, 2.747rem)
--step-5: clamp(2.462rem, 2.101rem + 1.48vw, 3.433rem)
--step-6: clamp(2.913rem, 2.4rem + 2.101vw, 4.291rem)
--step-display (h1 only, round 2): clamp(2.25rem, 1rem + 5vw, 6rem), line-height 0.98, letter-spacing -0.02em, four hand breaks kept with `<br>`
--leading-tight: 1.1; --leading-body: 1.5; --leading-loose: 1.7; --measure: 65ch
Minimum rendered size: 17px body at 390. step--1 (floor raised to 14px in round 2) is used for the footer colophon, the English booking line, the row numbers and the sidebar labels at 768 and up; nothing on the page renders below 14px. step--2 and step-6 are not used.

## Colour
| role | oklch | hex |
|---|---|---|
| surface | oklch(93.4% 0.011 89.7) | #ece9e1 |
| text | oklch(30.1% 0.082 266.5) | #1b2b57 |
| primary | oklch(30.1% 0.082 266.5) | #1b2b57 |
| accent | oklch(53.4% 0.111 79.2) | #8f6400 |
| surface-hover | oklch(87.4% 0.011 89.7) | #d8d5cd |
| surface-active | oklch(83.4% 0.011 89.7) | #cbc8c1 |
| surface-border | oklch(80.0% 0.003 89.7) | #bebebc |
| surface-muted | oklch(93.4% 0.004 89.7) | #eae9e6 |
| text-on-surface | oklch(30.1% 0.020 89.7) | #322e23 |
| text-hover | oklch(36.1% 0.082 266.5) | #293b68 |
| text-active | oklch(40.1% 0.082 266.5) | #344674 |
| text-border | oklch(80.0% 0.021 178.1) | #b1c2be |
| text-muted | oklch(52.3% 0.033 266.5) | #616a7d |
| text-on-text | oklch(97.0% 0.014 266.5) | #f1f5ff |
| primary-hover | oklch(36.1% 0.082 266.5) | #293b68 |
| primary-active | oklch(40.1% 0.082 266.5) | #344674 |
| primary-border | oklch(80.0% 0.021 178.1) | #b1c2be |
| primary-muted | oklch(52.3% 0.033 266.5) | #616a7d |
| text-on-primary | oklch(97.0% 0.014 266.5) | #f1f5ff |
| accent-hover | oklch(47.4% 0.099 79.2) | #795400 |
| accent-active | oklch(43.4% 0.090 79.2) | #6b4a00 |
| accent-border | oklch(80.0% 0.028 84.4) | #c6bdaa |
| accent-muted | oklch(67.4% 0.044 79.2) | #a59478 |
| text-on-accent | oklch(97.0% 0.015 79.2) | #fbf4ea |
Contrast (palette.mjs --strict, exit 0):
| pair | level | WCAG ratio | WCAG | APCA Lc | APCA |
|---|---|---|---|---|---|
| text/surface | body | 11.31:1 | pass | 87.1 | pass |
| text/primary | body | 1.00:1 | fail | 0.0 | not a text pair (primary is the ink itself) |
| accent/surface | ui | 4.34:1 | pass | 62.9 | pass |
| text-on-primary/primary | body | 12.58:1 | pass | -96.6 | pass |
| text-on-accent/accent | body | 4.82:1 | pass | -74.6 | pass |
| muted-text/surface | body | 4.49:1 | fail | 64.2 | not used: text-muted appears nowhere on the page |
Ink logic: two inks only. Ink 1 is `text` = `primary` (navy), every word, rule and the pressed state of a line. Ink 2 is `accent` (yellow-ochre at full strength) for the twelve writable rules and the hover underline; the writable field is ink 2 printed as a tint, `--ink2-tint: color-mix(in oklch, var(--color-accent) 60%, var(--color-surface))`, which is how a riso prints a tint (used once, the action block on line 1; text on it: navy, about 5.0:1, measured by checks.mjs). Text on navy uses `surface`, not `text-on-primary`, so no third hex enters the page. Tonal scales from `--format css` are not pasted into the page: their hex fallbacks (#f8f7f4 and friends) would trip the `cream` rule for colours that never render.

## Spacing and radius
Spacing (base 4px, ratio 1.5, fluid):
--space-1: clamp(0.25rem, 0.24rem + 0.05vw, 0.3rem)
--space-2: clamp(0.5rem, 0.47rem + 0.1vw, 0.6rem)
--space-3: clamp(0.75rem, 0.71rem + 0.15vw, 0.9rem)
--space-4: clamp(1rem, 0.95rem + 0.2vw, 1.2rem)
--space-6: clamp(1.5rem, 1.4rem + 0.35vw, 1.85rem)
--space-8: clamp(2rem, 1.85rem + 0.55vw, 2.6rem)
--space-12: clamp(3rem, 2.7rem + 0.9vw, 4rem)
--space-16: clamp(4rem, 3.5rem + 1.5vw, 5.6rem)
Radius: --radius-0: 0 on everything (a ledger is ruled, nothing in it is rounded). No other radius token exists.

## Shadows
Policy: none. Paper printed on a riso is flat. Separation by 1px rules in ink 1 and by the sidebar's ink-1 ground.

## Motion
- Character: one-load-moment
- Moment: the second ink lands off-register once on load: the ink-2 layer (the twelve rules) starts at `translate: 4px -3px; opacity: .6` and settles to `translate: 0 0; opacity: 1` over 360ms, `cubic-bezier(0.2, 0.8, 0.2, 1)`, no delay, transform and opacity only, inside `@media (prefers-reduced-motion: no-preference)`
- Budget: the load moment above (ink 2 only); press (translateY 1px) and focus (2px outline in ink 1, offset 2px) on lines, links and the two stepper buttons; hover changes the rule colour only; nothing else moves
- Reduced motion: base stylesheet has no animation; the page renders in register with the inks already landed
- Waivers needed: none

## Graphics language
type-only. No icons, no illustration, no photograph on the page. The marks are: 1px rules in ink 1 between every row; the twelve writable rules in ink 2 (1.5px), blank above each; line numbers in Plex Mono tabular figures. The one image slot (constraint: a single image) is a placeholder figure for the counter before opening, dashed outline, no fake photo behind it. Favicon: inline SVG, a navy square with one ochre rule, the ledger line at 16px.

## Surface style
risograph (surface-styles.md). Two ink tokens, flat fills, `mix-blend-mode: multiply` on the ink-2 rules on paper (normal on the navy line 1 at 390), misregistration of the ink-2 layer once on load. The ink-2 tint field was dropped in round 2 (three directors read it as a dead button) and returns in round 3 on one element only, the action block on line 1, now at 60% so it is a live button, not a field. No grain (dither rule not needed; grain on a page of text would be grain on text, which the style's own fails line forbids).

## Layout structure
- Hero: type-only
- Nav: sidebar
- Features: list
- Footer: colophon
- Grid: 390: one column. The sidebar collapses into a navy band (the `Zeile 12/12` date mark in Plex Mono with a 1.5px ochre rule under it, then name, the one-line sentence, opening month, a details disclosure holding hours, address and phone) and the navy ground carries on without a break behind the h1 and lede, the ledger head with the Personen stepper and the one-sentence how-to under it, and line 1 of the ledger; the paper starts at line 2. No jump link. The first 844px hold the name, the sentence, the stepper, the how-to sentence and line 1 with its filled action block. 768 and up: `grid-template-columns: 15rem minmax(0, 1fr)`, sidebar sticky in ink-1 ground with surface text (date mark first), the main column on paper from the h1 down, ledger at full measure. 1440 and up: `grid-template-columns: 17rem minmax(0, 1fr) 20rem`, the menu and the image move into a third column beside the ledger so the twelve lines stand alone in the middle; the dish list there is `grid-template-columns: 1fr max-content` with `white-space: nowrap` on the price cell, so a price never wraps (round 3, 06)
- Sections: inside cover (sidebar, date mark on top) → the ledger head with the stepper and one sentence on how a reservation works (the four numbered steps were cut in round 3, 10) → the ledger, twelve lines, one caption under it (the honesty note, the one English sentence, the address placeholder) → what comes onto the counter (dishes, placeholder prices, phone line) → the counter before opening (image placeholder) → colophon

## Signature element
The twelve ruled writing lines. An `<ol class="ledger">` of twelve `<li>`, each one `<a class="row">` the full width of the row and the whole tap target, at least 36px tall, 8px apart so twelve lines read as twelve lines and not one block (round 3, 09). Each row is a ruled line that already carries its own written entry, visible at every width, no sr-only copy: "Zeile n, <position>, N Personen" ("Zeile n," in Plex Mono 14px as the lead column, the stool's position in 600 weight: Ecke links, links zweiter Hocker, vor dem Grill links, vor dem Grill, vor dem Grill rechts, Mitte links, Mitte rechts, vor dem Schneidbrett, vor der Fritteuse, am Durchgang, rechts vorletzter Hocker, Ecke rechts, then the seat count from the stepper, "1 Person" at one), so the book reads as kept, not as twelve copies of one button (round 3, 10). Under each row the 1.5px ochre baseline rule (ink 2, a `::after` so it can misregister); no filled field, no pill, no icon. Line 1 is the line being written on right now and carries the single action on the page: "Anfragen für N Personen" as a 44px-tall filled block in ink 2 printed at 60% (`--ink2-tint: color-mix(in oklch, var(--color-accent) 60%, var(--color-surface))`, hex fallback #b4995a, navy text on it measures about 5.0:1), full width under the entry at 390, at the end of the line at 768 and up. Lines 2 to 12 have no button: the lede and the one how-to sentence under the stepper say that any line can be chosen. `href` is `mailto:?subject=Reservierung%3A%20<N>%20Personen%2C%20Zeile%20<n>%2F12%2C%20<position>&body=...` with date, name, seat count and phone lines left blank; the body repeats the stamp "Zeile n/12, <position>" and "Wir bestätigen per Antwort." The address is empty because none was supplied. The same stamp appears as the date mark at the top of the inside cover ("Zeile 12/12", Plex Mono, the same ochre rule under it) and once in the colophon ("Zeile 12/12 ist die letzte Zeile im Buch"). Screen reader text per row is the visible text: "Zeile 3, vor dem Grill, links, 2 Personen" and on line 1 also "Anfragen für 2 Personen". At 390 line 1 sits on the navy ground with surface text (the first line is written on the inside cover), the rule stays ochre. Hover: rule darkens to accent-hover, the action block to a 70% tint. Press: translateY 1px. Focus: 2px currentColor outline. The ochre rules are the layer that misregisters on load. Nothing on a row implies availability. Every helper line (English sentence, photo caption, honesty note, colophon) is set in the text ink on paper, 11.3:1; text-muted is still used nowhere.

## Tools
- Single self-contained HTML file: inline CSS, inline JS (about 30 lines for the stepper and the subject rewrite), no build step (the brief is one page, one action).
- Google Fonts, one `<link>` with `preconnect`: IBM Plex Sans 400 and 600, IBM Plex Mono 400 (the only external request; self-hosting is not possible inside a single file without a data URI bloating it).
- CSS custom properties from palette.mjs and type_scale.mjs; `color-mix()` for the ink-2 tint; `mix-blend-mode: multiply` for overprint.
- CSS `@keyframes` for the one load moment.
Rejected: Astro (one page, no components, no build wanted). Tailwind (nine tokens, a utility layer adds nothing). GSAP or Framer Motion (one 360ms translate needs no runtime). Any icon set (a ledger has no icons). feTurbulence grain (grain would sit on text). A booking widget or form backend (none exists yet; a mailto is the honest action).

## Baseline departures
Baseline (Restaurant, color.md §baselines): #FFF4E0 cream ground, #23201C charcoal text, #D9381E tomato primary, #4A5A2A olive accent, full-bleed food hero, top-bar nav, booking widget.
- surface: baseline #FFF4E0 → oklch(93.4% 0.011 89.7) #ece9e1 (uncoated riso stock: lower L, chroma under 0.012, reads as grey paper, not cream)
- text: baseline #23201C → oklch(30.1% 0.082 266.5) #1b2b57 (riso navy ink, the pitch's "no black")
- primary: baseline #D9381E → oklch(30.1% 0.082 266.5) #1b2b57 (the same navy; a two-ink print has no third colour for buttons, the pitch's "no red")
- accent: baseline #4A5A2A → oklch(53.4% 0.111 79.2) #8f6400 (the warm yellow ink at full strength, deep enough to pass 3:1 as a rule; printed as a tint for the writable field)
- hero: baseline full-bleed-image → type-only (the headline and the first ruled lines are the fold)
- nav: baseline top-bar → sidebar (the inside cover of the book carries hours, address, phone, opening date)
- features: baseline card grid → list (dishes as a ruled definition list, no prices invented)
- footer: baseline sitemap → colophon
Similarity: no sibling build in this eval set; similarity.mjs not run.

## Copy voice
- Concept noun: Reservierungsbuch
- Adjectives: knapp, datiert, verbindlich
- Banned: authentisch, Erlebnis
Who speaks: the person at the till, Sie form, present tense, German first. One English sentence beside the ledger for the booking action only. Numbers as the book writes them: "12 Plätze", "18:00", prices as "0,00" in placeholders. No adjectives for food; name the dish and the counter. No "quiet", no "real", no em dashes, no "authentisch".

## Placeholders
- [PLACEHOLDER: Name der Izakaya] at sidebar top, title tag, footer colophon
- [PLACEHOLDER: opening date] at sidebar "Eröffnung März" line
- [PLACEHOLDER: Öffnungstage und Uhrzeiten] at sidebar hours row
- [PLACEHOLDER: Straße und Hausnummer, 10997 Berlin] at sidebar address row and footer
- [PLACEHOLDER: Telefonnummer] at sidebar phone row (span, no tel: href); [PLACEHOLDER: Telefon] at the menu's phone line, linked to #kontakt
- [PLACEHOLDER: reservation e-mail address] at the note under the ledger; every line's `href="mailto:"` has no recipient until the client supplies it
- [PLACEHOLDER: Preis] at each dish row in the list, eight rows
- [PLACEHOLDER: Foto, der Tresen vor der Öffnung, leer, 2400px quer] at the figure below the dishes (the single image)
- [PLACEHOLDER: Impressum, Betreiberangaben] at footer colophon

## Slop waivers
none

## Review log
| round | date | lint | checks | mean | min | vetoes | tests | ship |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | 0 red, 0 yellow, 0 waived | axe 0, contrast 0, html 0, links 0 | 7.00 | 6 | none | pass pass pass | no |
| 2 | 2026-12-13 | 0 red, 0 yellow, 0 waived | axe 0, contrast 0, html 0, links 0 | 7.25 | 6 | none | pass pass pass | no |
| 3 | 2026-12-13 | 0 red, 0 yellow | PASS | 7.50 | 7 | none | pass pass pass | no |

Panel review, round 3 of 3
Mean 7.5, min 7 (06-typographer, 09-experience-director), vetoes: none
Tests: concept pass, swap pass, category pass
Ship bar: not met (mean under 8.0 after the third round; the site ships as it stands)
Unresolved objections:
- 03-brand-strategist: carry the ledger numbering into the dish list (proposed: dishes as Zeile 13 onwards; not applied because the round limit was reached)
- 06-typographer: h1 floor 48px at 390, helper text 16px, balance the Zeile 11 wrap (not applied, round limit)
- 09-experience-director: a visible Anfragen affordance on all twelve rows; the e-mail address remains a placeholder because none was supplied
- 10-contrarian-critic: Datenschutz link beside the Impressum placeholder; attach the button to the tapped Zeile (not applied, round limit)
