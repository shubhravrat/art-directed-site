# Concept method
Stage: 1 Strategist (§brief), 2 Creative director / panel. Read for: how to write the brief, where a concept may come from, how to state it in words, and how to force concepts apart before any token is chosen.

Every section below is one item in the standard five-label form, followed by its working lists.

## Brief (strategist)

### Brief
- What: one page of facts the concept rests on. Facts, not adjectives. Written before any design word is spoken.
- Fits when: every build. Quick mode keeps it to the five answers plus assumptions.
- In code: DESIGN.md `## Brief`, prose and bullets. Not machine-read.
- On screenshot: not visible as such. Its effect: the primary action is the largest, earliest thing on the page.
- Fails when: it describes a look ("modern", "clean", "premium") instead of a purpose, an audience and a pile of real material.

A brief contains, in this order:

1. Purpose and primary action: the one thing a visitor should do (book, buy, call, read). One action. Anything else is secondary and is labelled secondary.
2. Audience: who arrives, from where (search, map pin, word of mouth, a poster), on what device, knowing what already.
3. Assets and facts available: logo, photos, prices, names, opening hours, address, reviews, certifications. List what exists and what does not. Missing material becomes a `## Placeholders` line, never invented content.
4. Feeling to leave: one sentence a visitor could say afterwards. ("They bake at four in the morning and it shows.")
5. Things to avoid: from the client, plus anything the strategist noticed as a worn category habit.
6. Category conventions as observed: what every site in this trade does (hero photo of the product, menu as PDF, map at the bottom, "Book now" top right). Listed so the concept can decide which to keep and which to break on purpose.
7. Competitor observations, 2 to 3, only if web research was done. Format: `<site>: <one observation>`. No palette, type or layout noted for reuse. Observations are for avoidance and for the swap test.

Intake questions. Ask verbatim, once, in one batch, all skippable:

1. What should a visitor do on this site (book, buy, call, read)?
2. Who is it for?
3. What real material do you have (logo, photos, prices, names, reviews)?
4. What should people feel or remember?
5. Anything you dislike or must avoid?

Rules:
- Ask once. No follow-up on a skipped question.
- No question tool available, or unattended run (`- Attended: no` in `## Site facts`): assume and continue. Do not stall.
- Every skipped or unanswered question gets an assumption line in `## Brief`: `- Assumed: <question, short form>: <assumption> (<reason>)`.
  Example: `- Assumed: primary action: phone call (bakery, no online ordering mentioned, number on the shopfront photo)`.
- Assumptions are visible to the panel. A director may object to an assumption, not only to a design.

## Where concepts come from

### Source worlds
- What: the concept is lifted from the subject's own world or from non-web design. Never from another website.
- Fits when: always. This is the rule that keeps two bakeries from looking alike.
- In code: the source object is named in `## Concept` and every departure from a category baseline is traced to it in `## Baseline departures`.
- On screenshot: a viewer can name the source object without being told.
- Fails when: the source is "modern SaaS", "like Stripe", "like Linear", "Apple-ish", a Dribbble shot, an Awwwards winner, or a template.

The subject's own world:
- materials: flour, steel, linen, enamel, concrete, vinyl, leather, tile
- objects: the oven, the chair, the ticket, the scale, the till
- printed matter: receipts, menus, labels, prescriptions, invoices, boarding passes, forms
- signage: shopfront lettering, hand-painted boards, neon, engraved brass, chalk
- packaging: bag, box, bottle, blister pack, sleeve, crate
- tools of the trade: dough knife, drill, stethoscope, mixer, trowel, tuning fork
- rituals: the morning queue, the appointment card, the soundcheck, the fitting
- sounds: bell, stamp, whir, bass, kettle
- places: the counter, the waiting room, the stage, the workshop bench, the yard

Non-web design:
- print: newspapers, timetables, catalogues, almanacs
- posters: concert, theatre, protest, public health, circus
- book covers and title pages
- film titles and end credits
- architecture and the lettering on buildings
- wayfinding: airports, hospitals, metro, trail markers
- record sleeves and cassette inlays
- museum labels and exhibition panels
- maps: survey, nautical, transit, cadastral
- instruments: dials, gauges, rulers, calipers, scales

Twelve prompts to mine a subject. Answer at least eight before pitching:

1. What does the customer hold in their hand?
2. What is printed in this trade, and by what process (rubber stamp, dot matrix, letterpress, laser, thermal receipt)?
3. What surface is everything laid on?
4. What is the first sound a customer hears?
5. What tool would the owner carry out of a fire?
6. What colour is the thing nobody chose (the floor, the apron, the van, the awning)?
7. What text already exists on site (signs, labels, price tags, forms, warnings)?
8. What is the shape of the appointment, ticket, order or receipt?
9. What does the place look like at opening time, before anyone arrives?
10. What do regulars call things that outsiders would not understand?
11. What is measured, counted or weighed here?
12. What would the owner never allow on the premises?

## Concept statement

### Concept statement
- What: one idea in words. 1 to 3 sentences. Names a source object. Implies type, colour, layout, graphics and motion without listing tokens.
- Fits when: always. Written before any token. Pasted verbatim into DESIGN.md `## Concept`.
- In code: every token in DESIGN.md traces back to a noun in this statement. A token with no noun behind it is a default and gets cut.
- On screenshot: a blind reviewer states the idea in one line from screenshots alone (review-rubric.md concept test).
- Fails when: it is a list of adjectives, names no object, or could sit above a competitor's site unchanged.

Cover test: cover the business name. Could the statement be for a competitor? Then it is weak.

Bakery
Weak: "Warm, modern, and inviting with a clean layout."
Strong: "The paper bag. Kraft-brown ground, stamped ink lettering, prices set like a handwritten counter list, one photograph of the oven."

Fintech
Weak: "Trustworthy, secure, and simple, with a professional feel."
Strong: "The bank statement. Ruled rows, tabular figures in one mono face, a thin black rule under every total, and a single green ink stamp on the only action on the page."

Dentist
Weak: "Calm, clean, and friendly for the whole family."
Strong: "The appointment card. White card stock the size of a pocket, one pale blue pen line for the date, the serif the practice has had on its door since 1987, and the phone number set larger than the name."

Techno club
Weak: "Dark, energetic, and immersive with bold visuals."
Strong: "The flyer in the wet gutter. Black ground, one acid colour chosen per month, type set too large for the page and cut off at the edges, the lineup as a flat list because that is all anyone reads."

What each strong statement already decides:

| statement | type | colour | layout | graphics | motion |
|---|---|---|---|---|---|
| paper bag | slab or grotesque, stamped | kraft ground, near-black ink, one awning accent | index-list | photography, one image | one-load-moment |
| bank statement | mono, tabular figures | white, black rule, one green | editorial-columns, table | data-graphic | none |
| appointment card | old-style serif | white, pale blue | single-column, small measure | type-only | none |
| gutter flyer | display grotesque, oversized | dark-ground, one acid hue | poster, broken-grid | type-only | kinetic-type |


## Contemporary register

### The page is a 2026 website
- What: the concept comes from the subject's world; the execution is a contemporary website, not a reproduction of the source object. A ledger concept gives you ruled rhythm and a numbered action, not a scanned ledger. A timetable concept gives you a live clock and a scrubbed scene, not a printed timetable.
- Fits when: always, unless the user asks for a print-like or austere page.
- In code: at least one of these carries the first viewport: full-bleed photography or video, a 3D or generative scene, an oversized product or object rendering, a kinetic type composition at display scale. Fluid layout across 390, 768 and 1440 with recomposition. One choreographed scroll or load moment that moves real objects (the signature element), guarded by reduced motion. A modern variable grotesque or a display face at wall size with tight tracking. Depth through imagery, lighting and layering, never through glass, glow or orbs.
- On screenshot: at 1440 the first viewport reads as a current studio site, not a document, a form, or a scan. A stranger would guess the page was made this year.
- Fails when: the page is text on paper with hairlines; the signature element is a table; placeholders dominate the first viewport; motion is absent because the roll said so; "print" or "paper" surface is chosen for a subject that is not print.

Scan test (run by the contrarian critic beside the three blind tests): could this page be mistaken for a scanned document, a spreadsheet or a 1990s brochure page? If yes, fail.

Placeholders in the first viewport: never a dashed box. When a photograph is missing, render an art-directed stand-in that belongs to the concept (a 3D primitive scene, a generative composition, a solid colour plate with a caption) and list it under `## Placeholders` as "stand-in visual, replace with photography of X".

## Divergence axes

### Six axes
- What: six independent dimensions a concept must take a position on. Vocabularies are fixed in CONTRACTS.md §3 and read by `roll_axes.mjs` and `tally.mjs` (pitches.json).
- Fits when: every pitch. Two pitches that share four or more axis values are the same pitch.
- In code: DESIGN.md `## Divergence axes`, one line per axis: `- Type personality: <value>`, and so on. Pitch files carry the same six keys as `axes`.
- On screenshot: each axis is visible at 1440 without reading copy.
- Fails when: an axis value is left at the category default without a stated reason, or two axes contradict the concept statement.

Vocabularies (exact, from CONTRACTS.md §3):

- type personality: `grotesque | neo-grotesque | geometric | humanist | old-style serif | transitional serif | didone | slab | mono | display | script`
- layout structure: `single-column | split | asymmetric | broken-grid | editorial-columns | poster | index-list | sidebar | horizontal-scroll | modular-blocks | full-bleed`
- colour logic: `mono-tonal | neutral-plus-one | two-colour | complementary | analogous | duotone | colour-blocking | dark-ground | material-derived`
- graphics approach: `type-only | photography | line-illustration | geometric | generative | data-graphic | 3d | collage | pattern | diagram`
- surface style: one id from surface-styles.md (`flat | print | paper | neo-brutalist | soft-skeuomorphic | blueprint | terminal | risograph | duotone | line-art | isometric | pixel | …`)
- motion character: `none | one-load-moment | scroll-narrative | hover-only | kinetic-type | path-draw | ambient | mechanical`

### Rolled axes and constraints
- What: `scripts/roll_axes.mjs [--seed <int>] [--constraints 1|2] [--mode full|quick] [--json]` prints a random starting value for each of the six axes, 1 to 2 creative constraints, and in quick mode one random director id.
- Fits when: stage 0, before the brief is read, so the roll cannot be biased toward the category default. In panel mode the constraints are shared and each director gets its own axis roll (seed base+n); solo mode uses one roll. Record the base seed.
- In code: the roll is pasted under `## Divergence axes` as `Rolled: <axis>=<value>, … constraints: <a>; <b> (seed <n>)`. The final chosen values follow on their own lines.
- On screenshot: a kept constraint is visible (two colours and no third, one typeface and no second).
- Fails when: the roll is treated as an order. A rolled axis is a starting push. The concept may overrule it, with the reason written next to the chosen value: `- Colour logic: material-derived (rolled duotone; the bag has one colour, duotone would invent a second)`.

Constraint pool (the 18 items `roll_axes.mjs` draws from, wording as in the script):
- two colours only
- one typeface
- no photography
- visible grid
- type-only hero
- no cards
- no icons
- one page one scroll
- monochrome plus one accent
- no rounded corners
- horizontal narrative
- nothing smaller than 16px
- a single image
- hand-drawn only
- no hover states
- no section backgrounds
- every number tabular
- one sentence per section

Signature rule: the signature element may not be the literal illustration of a rolled axis (data-graphic becomes a timeline, path-draw becomes a line that draws) or the brief's headline fact drawn once (twelve seats becomes twelve stools). Those are reflex answers.

A constraint is kept unless it fights the primary action. "No hover states" on a site whose only action is a phone link costs nothing. "No photography" on a photographer's site is overruled, reason stated.

## Forced divergence without the panel

### Solo divergence
- What: fallback when the Agent tool is unavailable, in either mode. One author produces the spread the panel would have produced.
- Fits when: panel-protocol.md cannot run. Not a shortcut when it can.
- In code: the five concepts and the discard reasons go to `review/pitches.json` with `director: "solo"`. The chosen one goes to `## Concept`; the two runners-up are listed in `## Panel record` under `Solo spread:`.
- On screenshot: the shipped site matches none of the first two discarded concepts.
- Fails when: the first concept written is the one built. The first two are always the category default wearing a hat.

Procedure:
1. Roll axes once. Write five concept statements, each with six axis values.
2. Discard concepts 1 and 2 unread. They are the reflex answers.
3. Concepts 3, 4 and 5 must differ from each other on every one of the six axes. Rewrite until they do.
4. Show the three to the user, two lines each: the statement, then the six axis values.
5. User picks. Unattended: auto-pick the one whose source object comes from the subject's own world over non-web design, and write the reason in `## Panel record`.

## Adapting a baseline

### Baseline departure
- What: color.md (§baselines) and layout.md give a sensible default per category. The concept takes the baseline apart and replaces each part with something derived from the source object.
- Fits when: a baseline exists for the category. Where none exists, the source object supplies everything and `## Baseline departures` says `none: no baseline for <category>`.
- In code: DESIGN.md `## Baseline departures`, one line per token changed: `- <token>: baseline <value> → <value> (<source>)`.
- On screenshot: nothing on the page could be mistaken for the baseline's category look.
- Fails when: the baseline ships with a different accent. Changing one token is a reskin, not a concept.

Worked example, bakery:

Baseline (restaurant): cream ground, tomato primary, olive accent.
Derived: kraft-brown ground from the bag itself, near-black stamped ink for text, tomato dropped, one accent taken from the shop's awning.

Recorded in DESIGN.md `## Baseline departures`:
- surface: baseline cream → oklch(80% 0.04 75) (kraft paper of the bag)
- text: baseline charcoal → oklch(22% 0.01 60) (stamp ink, slightly warm)
- primary: baseline tomato → dropped; primary is the ink itself (the bag has one ink)
- accent: baseline olive → oklch(38% 0.09 150) (the green awning in the shopfront photo)
- hero: baseline full-bleed-image → index-list (the price list is the hero, like the counter board)

Rule: two sites in the same category must not share palette, type pairing, or layout. `scripts/similarity.mjs <DESIGN.md A> <DESIGN.md B>` checks this and returns `too-similar` when any of: 2 or more roles with ΔE < 0.08, any shared display or body family, 3 or more of 5 layout fields equal. Run it against the nearest sibling build before the panel review.

## Tool choice

### Tool choice recorded
- What: every library, effect or technique is named in DESIGN.md `## Tools` with the concept reason it serves, and the rejected candidates are listed with the reason they do not serve it.
- Fits when: always, including "no libraries". Zero tools is a decision and is recorded.
- In code: `## Tools` lines `- <tool>: <what it does here> (<concept reason>)` followed by `Rejected: <tool>: <reason>; …`.
- On screenshot: no effect is present that the `## Tools` section does not name.
- Fails when: a tool is listed because it is available, or an effect appears that no line justifies.

Example, as written in DESIGN.md:

- GSAP SplitText: the stamped-letter load sequence, each glyph lands like a rubber stamp (the bag is stamped, not printed).
- Rejected: three.js, no 3D: a paper bag is flat. Lenis, no smooth scrolling: a counter list is read, not glided. Glass or backdrop blur: none serves the concept.

Stated as the one-line record: "GSAP SplitText for the stamped-letter load sequence. No 3D, no smooth scrolling, no glass: none serve the concept."
