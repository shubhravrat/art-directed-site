# DESIGN.md: L'orologio della cucina (trattoria, Bologna)

## Brief
Purpose and primary action: reserve a table by telephone. No delivery, no online booking. Secondary: know when the phone is actually answered, what is cooking, where the place is.
Audience: Bolognesi regulars plus visitors arriving from a map or word of mouth, mostly on phones.
Assets: none supplied. Photos, menu prices, address, phone, family name are all placeholders.
Feeling to leave: the kitchen has not changed since 1978 and that is the point. Continuity, not nostalgia styling.
Avoid: delivery-app look, tourist tricolore cliches, stock pasta photography, the word "autentico".
Category conventions observed (color.md Restaurant baseline): cream ground #FFF4E0, tomato primary #D9381E, olive accent #4A5A2A, full-bleed food photo hero, top-bar nav, menu as PDF.
- Assumed: primary action: reserve by phone (no online booking mentioned)
- Assumed: audience: regulars plus map visitors, on phones
- Assumed: assets: none; everything factual is a placeholder
- Assumed: feeling: continuity
- Assumed: avoid: delivery-app look, tricolore, stock pasta, "autentico"
- Assumed: language: Italian, lang="it", with one English line at the booking section so a visitor understands the action
- Assumed: kitchen schedule (ragù at 7, sfoglia at 10, services 12:30 and 19:30, phone 10 to 12 and 17 to 19): invented by the pitch, not confirmed. Rendered as editable placeholder data with a visible "orari da confermare" note.

## Site facts
- Signup or payment: no
- Async data: no
- Product with UI: no
- Mode: full
- Attended: no

## Panel record
Full panel, 10 ballots, instant-runoff 7 rounds, P10 (08-creative-technologist) won with 5 of 9 continuing ballots over P05; shortlist P10, P02, P08; vetoes by 09 and 10 both on P07 (not lead), recorded; base seed 1962, per-director axes seeds 1963 to 1972; round 1 was rerun once after 7 of 10 first pitches converged on a 1978 timeline (shared axis roll), fixed by per-director axis rolls and the signature rule.
Lead: P10, 08-creative-technologist. Concept: the kitchen clock. The page reads the time in Bologna and says what the pots are doing and whether anyone will pick up the phone. Source: the kitchen's unchanged day since 1978. Signature: a live typeset sentence seeded from the Bologna clock, with the phone shown in the accent colour only while someone can answer; fallback a still of the full day's row. Risk named by the pitch: placeholder hours make the clock a liar.
Grafts (2):
- from P09 (09-experience-director): the phone number set at 44px as a one-tap target beside the hours the phone is answered, inside the first fold at 390, with the words "niente consegne".
- from P05 (06-typographer): today's date typed live beneath a wall-size OGGI header as the one thing that changes.
Vetoes: 09-experience-director and 10-contrarian-critic both vetoed P07 (not the lead); recorded, not applied.
Flaws on the lead, applied:
- 09-experience-director: hover-only reveal of the hour a dish started, and open/closed state carried by link colour alone, fail phones and colour-blind users. Fix applied: every hour sits in plain text in the dish list and the day table; the answered/not-answered state is a sentence in words, colour is a second cue.
- 07-motion-director: a today marker drifting with the clock is imperceptible ambient motion. Fix applied: no drift, no transition; the sentence, the marker and the current table row re-render once per minute and nothing animates.
Dissent: none recorded against the lead beyond the two flaws above.

## Concept
The kitchen clock. A wall clock in the kitchen of a trattoria: enamel face, ink numerals, one red hand. The page runs the kitchen's day against the time in Bologna and tells the visitor, in a sentence, what is on the fire and whether the phone will be picked up. Everything else on the page is the still version of that day: a table of the hours, the dishes with the hour they start, the phone and when it is answered.

## Divergence axes
Rolled: type=didone, layout=full-bleed, colour=analogous, graphics=type-only, surface=print, motion=hover-only; constraints: a single image (seed 1970). Shared constraints (seed 1962): monochrome plus one accent; type-only hero.
- Type personality: didone (as rolled; a letterpress menu card)
- Layout structure: full-bleed (as rolled; type runs edge to edge, no boxes)
- Colour logic: neutral-plus-one (rolled analogous, overruled by the shared constraint "monochrome plus one accent"; the clock has one red hand)
- Graphics approach: type-only (as rolled; the day row is type and hairlines)
- Surface style: print (as rolled; flat ink on enamel-coloured paper)
- Motion character: hover-only (as rolled; the clock re-renders per minute without animating, per 07's fix)
Constraints kept: monochrome plus one accent (yes); type-only hero (yes). The per-director constraint "a single image" is kept trivially: there is no photograph, the page has zero images, and the one graphic is the day row set in type.

## Type
- Display: Bodoni Moda (didone)
- Body: Source Sans 3 (humanist)
- Mono: none
- Scale ratio: 1.333
Reason: Bodoni Moda carries the opsz axis so hairlines thicken at the sentence size and thin at the OGGI size; Source Sans 3 is the low-contrast humanist body that pairs by contrast with a didone (typography.md §Pairing by contrast), carries tabular figures for the table and the clock. Loaded from Google Fonts in one link, `display=swap`, fallbacks Didot / Bodoni 72 / Georgia and Helvetica Neue / Arial.
Scale (type_scale.mjs --ratio 1.333 --format css):
--step--2: 0.563rem
--step--1: 0.75rem
--step-0: 1rem
--step-1: clamp(1.266rem, 1.241rem + 0.102vw, 1.333rem)
--step-2: clamp(1.603rem, 1.538rem + 0.266vw, 1.777rem)
--step-3: clamp(2.029rem, 1.903rem + 0.517vw, 2.369rem)
--step-4: clamp(2.569rem, 2.35rem + 0.897vw, 3.158rem)
--step-5: clamp(3.252rem, 2.896rem + 1.458vw, 4.209rem)
--step-6: clamp(4.117rem, 3.563rem + 2.274vw, 5.61rem)
--leading-tight: 1.1; --leading-body: 1.5; --leading-loose: 1.7; --measure: 65ch
Steps -2 and -1 are not used for text (9px and 12px are below the 16px floor). Minimum rendered text is 16px (step-0) at every width, including captions, footnotes, table body, hour marks and the colophon (round 2, director 06). Bodoni Moda is used only at 28px and above (OGGI, the live sentence at step-3 from 48rem and at exactly 1.75rem = 28px under it, section headings at step-3, the phone number at 44px); everything below 28px is Source Sans 3, so the masthead name, the date line, dish names and their time marks, table times and the 'adesso' markers are Source Sans (rounds 2 and 3). The pull line was removed in round 3. OGGI letter-spacing -0.035em so it sets as one word at 1440. One oversized token outside the scale, per typography.md §Oversized: `--giant: clamp(5rem, 2rem + 20vw, 20rem)` for the single word OGGI. One fixed size from the P09 graft: the phone number at 2.75rem (44px).

## Colour
Source object: the kitchen wall clock. Surface is the enamel face (a grey-white, not cream), text and primary are the ink of the numerals, accent is the red second hand.
| role | oklch | hex |
|---|---|---|
| surface | oklch(94.7% 0.008 106.6) | #eeeee8 |
| text | oklch(21.8% 0.006 91.6) | #1b1a17 |
| primary | oklch(21.8% 0.006 91.6) | #1b1a17 |
| accent | oklch(50.5% 0.180 29.2) | #b5261c |
| surface-hover | oklch(88.7% 0.008 106.6) | #dadad4 |
| surface-active | oklch(84.7% 0.008 106.6) | #cdcdc7 |
| surface-border | oklch(80.0% 0.002 106.6) | #bebebc |
| surface-muted | oklch(94.7% 0.003 106.6) | #eeeeeb |
| text-on-surface | oklch(21.8% 0.010 106.6) | #1b1a15 |
| text-hover | oklch(27.8% 0.006 91.6) | #292825 |
| text-active | oklch(31.8% 0.006 91.6) | #33322f |
| text-border | oklch(80.0% 0.001 99.1) | #bebebd |
| text-muted | oklch(47.3% 0.002 91.6) | #5c5c5a |
| text-on-text | oklch(97.0% 0.006 91.6) | #f6f5f1 |
| primary-hover | oklch(27.8% 0.006 91.6) | #292825 |
| primary-active | oklch(31.8% 0.006 91.6) | #33322f |
| primary-border | oklch(80.0% 0.001 99.1) | #bebebd |
| primary-muted | oklch(47.3% 0.002 91.6) | #5c5c5a |
| text-on-primary | oklch(97.0% 0.006 91.6) | #f6f5f1 |
| accent-hover | oklch(44.5% 0.180 29.2) | #a00402 |
| accent-active | oklch(40.5% 0.166 29.2) | #8d0000 |
| accent-border | oklch(80.0% 0.045 67.9) | #d2b99f |
| accent-muted | oklch(66.0% 0.072 29.2) | #ba8279 |
| text-on-accent | oklch(97.0% 0.006 29.2) | #f9f4f3 |
Contrast (palette.mjs --strict, exit 0):
| pair | level | WCAG ratio | WCAG | APCA Lc | APCA |
|---|---|---|---|---|---|
| text/surface | body | 14.94:1 | pass | 93.9 | pass |
| text/primary | body | 1.00:1 | fail | 0.0 | not a text pair (primary is the ink itself) |
| accent/surface | ui | 5.53:1 | pass | 70.1 | pass (also passes 4.5:1 so the accent may carry the phone text) |
| text-on-primary/primary | body | 15.96:1 | pass | -99.9 | pass |
| text-on-accent/accent | body | 5.90:1 | pass | -78.8 | pass |
| muted-text/surface | body | 5.78:1 | pass | 72.9 | pass |
Roles used on the page: surface, text, primary (same as text), accent, accent-hover, surface-border, text-muted. Tonal scales were generated and are not used. Tokens are written in oklch() in the page; the hex fallbacks in the `@supports not` block are the palette.mjs output.
Accent budget (round 3, directors 03, 07, 10): the accent appears in exactly three places: the 'adesso' needle on the day row, the word "adesso" after the time mark of a dish that is on the fire in 'In cucina', and the phone number while the phone window is open. The hour table's current row is bold with the word "adesso" in ink, not red (round 3, director 07). Nowhere else; focus rings are ink. Every caption, note, the English line and the colophon are set in the text colour; only the hour marks on the day row use text-muted, which passes 5.78:1 (round 3, director 09).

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
Radius: --radius-0: 0 on everything. Print has no rounded corners. Focus ring outline-offset 3px, no radius.

## Shadows
Policy: none. Flat ink on paper. Separation by 1px hairline rules (surface-border) and spacing only.

## Motion
- Character: hover-only
- Moment: exactly one (round 2 and 3, director 07). The 'adesso' needle on the day row appears once on load with a 400ms ease-out transform and opacity keyframe (scaleX from the left in the vertical chart under 48rem, scaleY from the top in the horizontal row), inside a prefers-reduced-motion: no-preference guard. The hero sentence, the current table row and the dish marks render static with no transition, and the per-minute re-render animates nothing (07's round 1 fix stands: no drift).
- Budget: links change text-decoration colour on hover and focus (150ms, text-decoration-color only). A dish row underlines its hour on hover. No scroll observers, no other keyframes.
- Reduced motion: the needle simply appears; everything else is already static.
- Waivers needed: none

## Graphics language
Type only. The one graphic is the day row: four lanes (ragù, sfoglia, servizio, telefono) as hairline-ruled HTML rows at least 32px tall with ink bars positioned by hour, hour marks every three hours in text beneath, the current hour band lightly shaded (surface-hover) in every lane, and a 3px red needle labelled 'adesso HH:MM'. Under 48rem (round 3, directors 08 and 10) the same markup turns by CSS grid into a vertical chart: hours run down the left (0 to 24, a mark every 3 hours), the four tracks are columns of at least 56px (3.5rem) with their names across the top, the bars run downward at 50% of the column width (at least 20px at 390, where a column is about 75px), the chart body is 30rem tall so one hour is 20px, and the needle is a horizontal red line across all four columns with its label above it. Built in HTML and CSS, not SVG, so the lane labels stay real text at every width and the chart reflows instead of shrinking. No icons, no photographs, no illustration. The favicon is an inline SVG clock face: enamel circle, ink hour and minute hands at ten past seven, one red second hand.

## Surface style
print (surface-styles.md). Enamel-grey paper ground chosen on purpose (not the default cream), flat ink, hairline rules as the only structure, no shadows, no radius, no translucency.

## Layout structure
- Hero: type-only
- Nav: none
- Features: table
- Footer: colophon
- Grid: 12 columns from 80rem with the section heading in columns 1 to 3 as a side label and content in columns 4 to 12; from 48rem a 2-column hero (sentence left, phone right) and 2-column dish list; at 390 one column. Section padding varies: hero space-12, table space-8, dishes space-12, phone space-16, where space-8, colophon space-6. Hairline rule above each section.
- Hero (round 3, director 04 partial): OGGI, the date line, the live sentence, the phone block (label, number, state) and the day row. At 390 the phone block also carries the 'niente consegne' line under the phone (P09 graft); from 80rem that line is hidden in the hero and lives only in 'Si prenota'. The chart caption and the 'orari da confermare' note sit below the chart, so nothing else is above the fold. The live sentence is capped at 34rem from 80rem (round 3, director 06) and set one clause per line, balanced, under 48rem, with the optional sfoglia and sala clauses hidden there.
- Day row (round 3, directors 08 and 10): under 48rem a vertical chart, hours down the left every 3 hours, four columns of at least 56px with the track names across the top, bars running downward, 30rem body (20px per hour), horizontal 3px needle across all four columns with its time label, current hour band shaded in every column. From 48rem the horizontal row: labels in a 7rem left column, lanes 32px tall, marks every 3 hours beneath, vertical needle; it reads the same at 768 and 1440.
- Pull line: removed in round 3 (directors 10 and 03). The phone hours are stated once in the booking section as a plain line directly under the 'Si prenota per telefono' heading; the day row and the hour table are the source of truth.
- Dish marks (round 3, directors 10 and 03): every dish in 'In cucina' carries a time mark at the right of its name ("dalle 7", "dalle 10", "dalle 12:30"), Source Sans 3, ink, tabular figures, weight 400; a dish whose window contains 'adesso' gets the word "adesso" in red after the mark, so the clock reaches below the fold.
- Sections: oggi (OGGI, date, live sentence, phone, day row) → giornata (table of the day) → cucina (dishes with the hour they start) → prenotare (phone hours as one plain line, the 'niente consegne' copy, English line) → dove (address) → colophon (with the 'Sono le HH:MM.' sign-off and the no-JavaScript note)

## Signature element
The live sentence. Input: the current time in Europe/Rome from the visitor's device via Intl.DateTimeFormat. Output: one typeset sentence in Bodoni Moda, step-3 (never under 28px), max 30ch, in Italian: "Sono le 15:10. Il ragù è sul fuoco da otto ore. Il telefono risponde dalle 17." Grammar: time, then the state of the ragù (before it goes on, on for N hours in words, off for the day), then the sfoglia if it is being rolled or is next, then the service if the room is open, then the phone (answered now until HH, or answered from HH, or tomorrow). Beneath it the day row shows a 3px red "adesso HH:MM" needle at the current hour and shades the current hour band in every lane; the day table marks the current row bold with the word "adesso" in ink and aria-current; every dish in 'In cucina' whose window contains the current time gets the word "adesso" in red after its time mark. The phone block states in words whether someone answers now; while the phone window is open the number takes the accent colour as a second cue. The colophon ends with the same clock function writing "Sono le HH:MM." once as a plain sign-off. The needle is the single animated moment (400ms ease-out on load, reduced-motion guarded); the sentence, the table row, the dish marks and the sign-off render static. Under 48rem the sentence is written as one span per clause, each a balanced block, and the optional clauses (sfoglia, sala) are hidden; from 48rem the spans run inline as one sentence.
Data: one JS object `GIORNATA` at the top of the inline script, commented as an assumption and a placeholder, with the same hours repeated in plain HTML in the table and the booking section. A visible one-line note under the day row caption reads "Orari da confermare con la famiglia." so the clock never claims more than it knows.
Fallback without JavaScript: the sentence is the kitchen's whole day in one line ("La cucina fa la stessa giornata dal 1978: ragù sul fuoco alle 7, sfoglia alle 10, pranzo alle 12:30, cena alle 19:30."), the day row shows every lane without the needle or the shaded band, the table shows every row, the phone block states the answering hours, the colophon sign-off reads a static line. The page is complete without the script, and the colophon says so: "Senza JavaScript la pagina mostra la giornata intera."
Budget: inline script measured at 6019 bytes raw, 2249 bytes gzipped, including the commented GIORNATA object (the pitch said under 2KB; the honest comment block and the Italian grammar cost the difference, recorded here rather than hidden). Whole page 7811 bytes gzipped before fonts. The script runs synchronously at the end of body, one setTimeout to the next minute boundary then one setInterval of 60s, no layout thrash (text replacement and one custom property). LCP element is the OGGI word in the initial HTML. Main thread cost well under 150ms. No library. States: the sentence always has a value; if Intl throws, the fallback text stays and the marker never appears.
Keyboard and touch: nothing to operate; the equivalent text is the table. Screen readers: the sentence has aria-live="polite" and the marker text is real text.

## Tools
- Plain HTML, CSS custom properties, inline script: the whole site is one file by instruction (no build step, no framework).
- Google Fonts, one `<link>`: Bodoni Moda (opsz, wght 400 to 700) and Source Sans 3 (wght 400, 600), `display=swap` (the single external request allowed; a GDPR-minded owner should self-host before publishing, noted in the colophon).
- Intl.DateTimeFormat with timeZone Europe/Rome: the clock reads Bologna time whatever the visitor's zone.
Rejected: SVG for the day row (text in a scaled SVG shrinks to illegibility at 390; HTML lanes keep real text). Canvas (nothing to draw that type cannot set). Any animation library (07's fix removes all motion from the signature). Tailwind (seven colour tokens and nine type steps do not need a utility layer). Icon sets (no icons on a menu card). A map embed (third-party request for a placeholder address). JSON-LD (structured data repeats facts; every fact here is a placeholder, so it would publish placeholders).
One-line record: "No libraries. Intl for the clock, one Google Fonts link, nothing else."

## Baseline departures
Baseline (restaurant, color.md §baselines): cream #FFF4E0, text #23201C, tomato primary #D9381E, olive accent #4A5A2A, full-bleed food photo hero, top-bar nav.
- surface: baseline cream #FFF4E0 → oklch(94.7% 0.008 106.6) #eeeee8 (enamel face of the kitchen clock; hue cooled past 100, chroma under 0.01, so it reads as grey-white paper, not cream)
- text: baseline #23201C → oklch(21.8% 0.006 91.6) #1b1a17 (ink of the numerals, slightly warm)
- primary: baseline tomato #D9381E → the ink itself #1b1a17 (monochrome plus one; the page has no buttons to colour)
- accent: baseline olive #4A5A2A → oklch(50.5% 0.180 29.2) #b5261c (the red second hand; deeper and less orange than the tomato, and used only on the phone while it is answered)
- hero: baseline full-bleed-image → type-only (OGGI and the live sentence; no photograph exists and none is faked)
- nav: baseline top-bar → none (one page, five sections, one action)
- features: baseline photo cards → table (the kitchen's day as hours)
- footer: baseline sitemap with social icons → colophon
Similarity: no sibling build in this category yet.

## Copy voice
- Concept noun: kitchen clock
- Adjectives: punctual, plain, Bolognese
- Banned: autentico, tradizione
Who speaks: the family at the counter, first person plural, present tense. Times as "12:30" and "alle 7", hours in words inside the sentence ("da otto ore"). Short declaratives, one mechanism per sentence. Italian throughout, one English line at the booking section marked lang="en". No adjectives for food; name the hour and the ingredient instead. No "quiet", no "real", no em dashes, no middots, no arrows (copy-rules.md).

## Placeholders
- [PLACEHOLDER: nome della trattoria e della famiglia] at header masthead and footer colophon
- [PLACEHOLDER: telefono] at hero phone block (a 44px ink-outlined block in Source Sans 3 600, 2px solid border, no tel: link until the number exists)
- [PLACEHOLDER: orari della cucina: ragù alle 7, sfoglia alle 10, pranzo 12:30 a 14:30, cena 19:30 a 22:30] at inline script object GIORNATA, section #giornata table, section #cucina dish hours, hero sentence fallback
- [PLACEHOLDER: orari in cui si risponde al telefono: 10 a 12 e 17 a 19] at inline script object GIORNATA, section #prenotare, hero phone state
- [PLACEHOLDER: giorno di chiusura settimanale] at section #prenotare
- [PLACEHOLDER: listino prezzi] at section #cucina
- [PLACEHOLDER: indirizzo] at section #dove
- [PLACEHOLDER: ragione sociale e partita IVA] at footer colophon
- [PLACEHOLDER: immagine Open Graph 1200x630 e URL canonico] at head (og:image, og:url and canonical omitted rather than invented)

## Slop waivers
none

## Review log
| round | date | lint | checks | mean | min | vetoes | tests | ship |
|---|---|---|---|---|---|---|---|---|
| 1 | 2026-12-13 | 0 red, 0 yellow over threshold, 0 waived | axe 0, contrast 0, html 0, links 0, RESULT PASS | 7.10 | 5 | 0 | concept pass, swap pass, category pass | not met |
| 2 | 2026-12-13 | 0 red, 0 yellow over threshold, 0 waived | axe 0, contrast 0, html 0, links 0, RESULT PASS; shots round2 390x4395, 768x3475, 1440x3287 | 7.10 | 4 | none | concept pass, swap pass, category pass | no |
| 3 | 2026-12-13 | 0 red, 0 yellow | PASS | 7.20 | 5 | none | pass pass pass | no |

Round 2 changes (chair's list): day row full-width block at 390 with 32px lanes, 3-hour marks, 3px needle, shaded current hour (08, 10); OGGI -0.035em, nothing under 16px, Bodoni only at 28px and above (06); captions at 4.5:1 or better and a legible phone placeholder inside the 44px block (09); exactly one animated moment, the needle on load (07); red only on needle, table marker and open phone, plus the 'Sono le HH:MM.' sign-off in the colophon (03); hero cut to OGGI, date, sentence, phone, day row, note moved under the day row caption (04, partial); 'Si prenota per telefono' lede as a full-width Bodoni pull line (02); no-JavaScript fallback confirmed and named in the colophon (08).

Round 3 changes (chair's list, final revision): at 390 the day row turns into a vertical chart, hours down the left every 3 hours, the four tracks as columns of at least 56px with bars at least 20px wide running downward, the 'adesso' needle a horizontal red line across all four columns with its time label (08 twice, 10); from 48rem the horizontal row is unchanged. The phone hours are stated once as a plain line under 'Si prenota per telefono' and the Bodoni pull line is gone; every dish in 'In cucina' carries a time mark ("dalle 7", "dalle 10", "dalle 12:30") in Source Sans, ink, tabular figures, and the dishes on the fire at 'adesso' get the word "adesso" in red after the mark, driven by the same clock function (10, 03). The hour table's 'adesso' row keeps bold and the word in ink; the needle is the only red moving element and the only animated one (07). The live sentence is set one clause per line under 48rem with text-wrap: balance so no word strands, the optional clauses (sfoglia, sala) are hidden there, and the measure is capped at 34rem at 1440 (06). Captions, notes, the English line and the colophon are ink; the hour marks stay muted; the phone placeholder is a 44px ink-outlined block in Source Sans 600 (09). At 1440 the first viewport holds OGGI, the date, the sentence, the phone block and the day row; the 'Orari da confermare' note sits below the chart under its caption and the 'niente consegne' line is hidden from the hero from 80rem, living in 'Si prenota' (04 partial).

Unresolved objections:
- 01-swiss-modernist (round 2 score 7, asked again in round 3): remove Bodoni Moda entirely and carry hierarchy in Source Sans 3 alone. Not applied: the didone is the concept's letterpress menu-card voice; removing it removes the signature. Recorded as dissent.
- 05-expressive-maximalist (round 2 score 4, asked again in round 3): run the four lanes as full-bleed colour-blocked section grounds in four hues and repeat the tick grid as divider rules. Not applied: breaks the shared constraint "monochrome plus one accent" and the two-colour rule in this file. This is the floor score both rounds and it stays unmet by choice.
- 02-editorial-art-director (round 2 score 7): bleed a photograph of the ragù pot or the sfoglia board between 'La giornata' and 'In cucina'. Not applied: no photograph exists and inventing one is forbidden; a placeholder figure would be a fake image. The numbered caption half was not applied either: the chart caption stays a sentence, since a "Fig. 1" label would be the only editorial apparatus on the page.
- 04-luxury-minimalist (round 2 score 6), the other half: move the phone block and the day row below the fold and set 'adesso' in ink weight. Not applied: the phone in the first fold at 390 is the P09 graft and the primary action; the day row is the signature and the needle is its one red. The fold was thinned instead.
- 09-experience-director (round 2 score 7, asked again in round 3), the other half: a real tel: link. Not applied: no number exists; the 44px block is now an ink-outlined placeholder until the family supplies one.
- 06-typographer (round 3, partial): "max 3 lines" for the live sentence at 390. Applied as one clause per line, balanced, with optional clauses hidden under 48rem; the ragù clause can still wrap to two lines at 28px, so the sentence runs 3 to 5 lines, never with a stranded word. Going under 28px for Bodoni is ruled out by the Type section.

Panel review, round 3 of 3
Mean 7.2, min 5 (05-expressive-maximalist), vetoes: none
Tests: concept pass, swap pass, category pass
Ship bar: not met (mean under 8.0 and one score under 7 after the third round; the site ships as it stands)
Unresolved objections:
- 05-expressive-maximalist: colour-blocked grounds and drawn dishes (not applied: breaks the shared constraint "monochrome plus one accent" and the two-colour rule)
- 01-swiss-modernist: one type family only (not applied: the didone is the concept's letterpress voice); the grey current-hour band (not applied, round limit)
- 04-luxury-minimalist: remove the red except the chart line; fewer words in the first viewport (partly applied in round 3; remainder not applied, round limit)
- 10-contrarian-critic and 07-motion-director: the red "adesso" tag on every dish dilutes the one now-mark (not applied, round limit; agreed as the first fix of a fourth round); builder notes in the footer (not applied, round limit)
- 09-experience-director: 14px chart labels at 390 and a real tel: link (labels: round limit; number: none supplied)
- 02-editorial-art-director: a display breather spread between In cucina and Si prenota (not applied, round limit)
- 06-typographer: hand-break the hero lead at 1440, raise it one step at 390 (not applied, round limit)
