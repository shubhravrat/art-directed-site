# Design principles
Stage: 3 (Art director). Read for: the composition, hierarchy and craft rules a concept is judged against before any token is chosen.

Use: pick the three or four principles the concept leans on and name them in DESIGN.md `## Concept`. The rest are the checklist for the screenshot pass. Where a principle tempts a known slop pattern, the slop rule id is named; red rules cannot be waived, except liquid-glass and bento-grid which carry an explicit waivable flag; yellow ones only with a DESIGN.md `## Slop waivers` line.

## Foundations

### Contrast
- What: Difference along one axis (size, weight, value, hue, texture, form) that makes two things read as different.
- Fits when: Something must be seen first, or two kinds of content must not be confused.
- In code: Type steps at least two scale steps apart for display vs body; value contrast before hue contrast; one weight jump (400 to 700), not three.
- On screenshot: At 25% zoom the hero still has one dark mass and one light mass; the headline is visible, body is a texture.
- Fails when: Everything contrasts with everything (no hierarchy), or contrast is faked with colour alone and vanishes in grayscale.

### Repetition
- What: Reusing the same treatment for the same role so the reader learns the system once.
- Fits when: Any page longer than one screen; any list of equivalent things.
- In code: One class per role (`.h2`, `.meta`, `.rule`), never per instance; token values reused, not re-typed.
- On screenshot: Every h2 looks the same; every caption looks the same; rules all share one weight and colour.
- Fails when: Repetition becomes monotony: identical cards all the way down (slop rule card-everything applies).

### Alignment
- What: Every element shares an edge or axis with something else.
- Fits when: Always. Alignment is the cheapest signal of competence.
- In code: One container width, one column grid, text left edges on grid lines; no centred text under left-aligned text.
- On screenshot: Draw vertical lines down the page in your head: there should be two to four of them, not ten.
- Fails when: Mixed centre and left alignment in one section; images not snapped to the text column.

### Proximity
- What: Things near each other are read as one group; distance separates.
- Fits when: Labels and their values, headings and their paragraphs, images and their captions.
- In code: Space inside a group is smaller than space between groups by at least 2x; heading margin-bottom is half its margin-top.
- On screenshot: Blur your eyes: groups should appear as distinct blobs with clear gaps.
- Fails when: Uniform spacing everywhere so nothing belongs to anything (the "16px between all things" page).

### Balance
- What: Distribution of visual weight across the frame. Symmetric: mirrored. Asymmetric: unequal masses that still settle. Radial: arranged around a centre.
- Fits when: Symmetric suits formal, institutional, luxury. Asymmetric suits editorial, modern, anything with tension. Radial suits a single object or brand mark.
- In code: Asymmetric: a 5/7 or 4/8 column split with the heavy element small and the light element large; symmetric: a single centred column with equal margins.
- On screenshot: Cover half the page; the other half should feel neither empty nor overloaded. Asymmetric balance still rests; it does not tip.
- Fails when: Centred everything by default (symmetric without intent) or asymmetry that is just a left-aligned block with a void beside it.

### Emphasis and dominance
- What: One element rules each composition. Dominance is the hierarchy's top, emphasis is how it gets there.
- Fits when: Every screen. Without a dominant element the eye has nowhere to land.
- In code: The dominant element gets the largest type step or the largest image, and the most negative space around it; secondary elements step down at least two levels.
- On screenshot: Ask "where did I look first?" within one second; if the answer is "nowhere" or "three places", fix it.
- Fails when: The logo, the headline, the hero image and the CTA all compete at the same size.

### Unity and variety
- What: Unity: the page reads as one thing. Variety: enough difference to keep attention. They pull against each other.
- Fits when: Unity comes from the token system; variety from layout changes between sections.
- In code: Same type, colour and radius throughout; change section layout (one column, then split, then full bleed) rather than section colour.
- On screenshot: Scroll fast; the page should look like one document, not a stack of templates, and no two adjacent sections should share the same layout.
- Fails when: Variety is achieved by alternating section backgrounds (the zebra page) instead of changing structure.

### Rhythm
- What: Repetition with interval. Regular rhythm is a grid; progressive rhythm grows or shrinks; flowing rhythm is organic.
- Fits when: Long pages, lists, timelines, type scales.
- In code: Spacing on one scale (4, 8, 16, 32, 64) so vertical gaps repeat; type scale with one ratio; images on a common height.
- On screenshot: Section gaps look like beats of a bar, not random; nothing is spaced "about that much".
- Fails when: Spacing values are eyeballed per element; section padding differs for no reason.

### Proportion
- What: Size relationships between parts, and between parts and the whole.
- Fits when: Choosing type scale, column split, image aspect, button size relative to type.
- In code: Pick one ratio (see Proportion systems) and derive from it; buttons are 2.5 to 3x their font size in height; captions are one scale step below body.
- On screenshot: Nothing looks slightly too big or slightly too small; a 48px headline above 16px body is 3:1, which is readable as intentional.
- Fails when: The headline is 1.3x body (timid) or 8x body with nothing in between (a jump with no ladder).

### Visual weight
- What: How strongly an element pulls the eye: size, darkness, saturation, complexity, isolation all add weight.
- Fits when: Balancing an asymmetric layout, deciding where the CTA sits, sizing images against type.
- In code: A small saturated element balances a large pale one; a dense paragraph is heavier than a large heading in thin weight; isolation adds weight for free.
- On screenshot: Convert to grayscale; the darkest, densest regions are the heavy ones. There should be one heavy region per viewport.
- Fails when: Weight is added by shadow and glow instead of size and value (slop rules drop-shadows, hero-glow apply).

### Tension
- What: Deliberate near-conflict: an element close to an edge, a crop that cuts, a scale jump, an off-axis line.
- Fits when: Editorial, poster, brutalist, anything that should feel alive rather than settled.
- In code: Headline overlapping an image edge by one grid unit; a crop that removes 30% of a face; type that breaks the container on one side only.
- On screenshot: It should look like a choice, not an accident; the tension element must be the only unstable thing on screen.
- Fails when: More than one tension device per screen, or tension applied to body copy and UI controls.

### Negative space
- What: The empty area around and between elements. It is a material, not leftover.
- Fits when: Luxury, minimal, editorial; also any dense page that needs breathing room between groups.
- In code: Section padding at least 2x the largest type size; hero with one line of type in the upper third and nothing else; `max-width` on text so space appears on wide screens.
- On screenshot: Space should be shaped (a column, a band, a margin), not scattered gaps.
- Fails when: Space is filled with decoration because it "looked empty" (slop rules radial-orbs, dot-grid, hero-glow apply).

## Proportion systems

### Golden ratio
- What: 1:1.618. A pleasing but not magic relationship.
- Fits when: Type scale ratio for display-heavy sites; image aspect for portrait crops; column split (38/62).
- In code: `type_scale.mjs --ratio 1.618` for display-only steps; body steps use a smaller ratio (1.2 to 1.25) or text sizes jump too far.
- On screenshot: Headline to subhead to body form a visible staircase.
- Fails when: Applied to everything, including spacing and UI controls, producing odd pixel values that fight the 8-point grid.

### Rule of thirds
- What: Divide the frame into thirds; place focal points on the lines or intersections.
- Fits when: Hero compositions, image crops, placing a headline over a photograph.
- In code: `object-position` set to a third; headline top at 33vh in a full-bleed hero; CTA at the lower-right intersection.
- On screenshot: Overlay a 3x3 grid; the focal point sits on an intersection, not dead centre.
- Fails when: Used to justify a centred composition (it argues against centring).

### Modular grid
- What: Columns plus rows, producing modules that content snaps to.
- Fits when: Catalogues, portfolios, index pages, image-heavy sections.
- In code: `grid-template-columns: repeat(12, 1fr)`, `grid-auto-rows` on the baseline multiple; items span whole modules.
- On screenshot: Image edges align both horizontally and vertically across the page.
- Fails when: Modules of mixed span hold an icon and four words (slop rule bento-grid applies; waivable only when tiles hold real content, with a DESIGN.md waiver).

### Baseline grid
- What: All text sits on a common vertical rhythm, usually 4px or 8px.
- Fits when: Editorial, multi-column text, anywhere text in adjacent columns should align.
- In code: Line heights as multiples of 4px (`--leading-body: 1.5` unitless, 24px at 16px); margins in the same multiples; heading line heights rounded to the grid.
- On screenshot: Lines of text in neighbouring columns align across the gutter.
- Fails when: Headings with fractional line heights throw every paragraph below off the grid.

### Root-2 and other rectangles
- What: Root-2 (1:1.414, the A-series paper ratio) halves into itself; root-3, 3:2, 4:3, 16:9 are other stable rectangles.
- Fits when: Choosing card, image and hero aspect ratios; a print-flavoured concept uses root-2 for paper feel.
- In code: `aspect-ratio: 1.414`, `aspect-ratio: 3 / 2`; pick one ratio per role and hold it.
- On screenshot: All images of the same role share one shape.
- Fails when: Three different aspect ratios in one grid row.

### The 8-point system
- What: All spacing, sizing and radii in multiples of 8 (4 for fine adjustments).
- Fits when: Any product UI; any site with buttons, forms, nav.
- In code: Spacing tokens `--space-1` through `--space-6` as in layout.md, stepping on a 4px base; type sizes may deviate but line heights stay on 4.
- On screenshot: Zoom to 200%; gaps match each other exactly, not approximately.
- Fails when: Mixed with golden-ratio spacing, producing 13px and 21px gaps next to 16px ones.

## Hierarchy

### Scale contrast
- What: Size difference is the strongest hierarchy signal; weight and colour are secondary.
- Fits when: Always for headings; for UI, size separates primary from secondary actions.
- In code: Display at least 3x body; h2 at least 1.5x body; skip steps rather than use adjacent ones for adjacent levels.
- On screenshot: Three distinct text sizes are visible at a glance; a fourth is rare.
- Fails when: Five sizes within a 1.1 ratio of each other, so hierarchy is conveyed by weight and colour alone.

### One focal point per screen
- What: Each viewport-height slice of the page has one thing the eye lands on.
- Fits when: Every section. The hero's focal point is the headline or the image, not both.
- In code: Per section, one element gets the top scale step, the others step down; CTAs are one per section.
- On screenshot: Screenshot at 1440 and 390; mark the first thing seen in each fold. Exactly one mark per fold.
- Fails when: Headline, hero image and badge compete (slop rule pill-above-headline applies to the badge).

### Squint test
- What: Blur the page (squint or 25% zoom); only hierarchy survives.
- Fits when: Reviewing every screenshot before fine checks.
- In code: Nothing; it is a test. Fixes are scale and value changes.
- On screenshot: At 25% zoom you can still tell headline from body, section from section, CTA from text.
- Fails when: The blurred page is uniform grey texture, or a decoration (gradient, orb) is the brightest thing.

### F and Z reading patterns
- What: F: readers scan down the left edge and across the first lines (text-heavy pages). Z: eye moves top-left to top-right, diagonally down, then across (sparse pages, heroes).
- Fits when: F for documentation, articles, lists. Z for landing heroes and single-message screens.
- In code: F: strong left edge, front-loaded headings, short first sentences. Z: logo top-left, nav top-right, headline on the diagonal, CTA bottom-right.
- On screenshot: Trace the pattern; the important content sits on the path, not off it.
- Fails when: Key content is placed bottom-left in a Z layout or right-aligned in an F layout.

### Information scent
- What: Each link, heading and label promises what lies behind it; the reader follows the strongest promise.
- Fits when: Nav labels, section headings, CTA text, card titles.
- In code: Nouns and verbs that name the destination ("Pricing", "Read the spec"); never "Learn more" twice on one page.
- On screenshot: Read only the headings and links; you should be able to retell the page.
- Fails when: Headings are moods ("Built for you") and links are generic ("Get started" five times).

## Gestalt

### Proximity (Gestalt)
- What: Elements close together are perceived as a group.
- Fits when: Form fields with labels, metadata rows, nav clusters.
- In code: Label to input gap 4 to 8px, field to field 16 to 24px; nav items 24px apart, nav groups 48px apart.
- On screenshot: Groups are visible without boxes around them.
- Fails when: Boxes are added because spacing did not do the job (slop rule card-everything applies).

### Similarity
- What: Elements that look alike are perceived as related and of the same kind.
- Fits when: Links, buttons, tags, list items.
- In code: One link style, one button style per level; same icon stroke everywhere; tags share one radius and size.
- On screenshot: All clickable things look like one family; nothing clickable looks like body text.
- Fails when: Buttons in three styles with no mapping to importance.

### Continuity
- What: The eye follows lines and curves past interruptions.
- Fits when: Timelines, process steps, aligned image edges, a rule leading to a CTA.
- In code: A single 1px rule running through a section; images whose edges continue the text column; steps on one horizontal axis.
- On screenshot: Lines do not stop and restart at slightly different positions.
- Fails when: A timeline line breaks at each card.

### Closure
- What: The mind completes incomplete shapes.
- Fits when: Logos, cropped images, bracket-style frames, partially drawn borders.
- In code: Corner brackets instead of full borders; a headline cropped at the viewport edge that is clearly a word.
- On screenshot: The incomplete shape reads as whole; nothing looks broken.
- Fails when: Closure is applied to UI controls so the hit area is unclear.

### Common region
- What: Elements inside the same bounded area are grouped.
- Fits when: Forms, pricing blocks, comparison columns; cases where proximity alone is ambiguous.
- In code: One background tint or one hairline border around the group; never both border and shadow.
- On screenshot: Regions are few (one or two per section) and contain genuinely related items.
- Fails when: Every paragraph gets a region (slop rules card-everything, soft-radius, drop-shadows apply).

### Common fate
- What: Elements that move or change together are perceived as a group.
- Fits when: Hover states on a card (title and image change together), accordion contents, carousel slides.
- In code: Transition the parent, not the children separately; one `transition` on the group container with named properties.
- On screenshot: In a hover screenshot, the whole unit changed, not one child.
- Fails when: Each child animates at a different delay (slop rule scroll-fade applies to staggered reveals).

### Symmetry
- What: Mirrored or balanced arrangements are perceived as whole and stable.
- Fits when: Formal, institutional, luxury; two-column comparison; centred masthead.
- In code: Equal padding, centred axis, mirrored column widths.
- On screenshot: Fold the page down the middle in your head; the halves match in mass.
- Fails when: Symmetry is accidental (default centring) and the content is not formal.

### Figure and ground
- What: The eye separates a subject (figure) from its background (ground); the relationship can flip.
- Fits when: Dark grounds with light type; images with knocked-out subjects; logos.
- In code: Ground is one colour per section; figure is high contrast against it; no mid-value ground that is neither.
- On screenshot: Text is clearly figure; nothing in the ground competes for figure status.
- Fails when: Gradients, grain and orbs give the ground figure qualities (slop rules hero-glow, dither, radial-orbs apply; dither is waivable with a DESIGN.md waiver when the subject is print or hardware).

### Praegnanz
- What: Perception favours the simplest interpretation.
- Fits when: Layout structure, icon design, diagram shapes.
- In code: Fewer boxes; one grid; icons from circles, squares and lines at one stroke.
- On screenshot: The layout can be described in one sentence.
- Fails when: The page needs a legend to understand its own structure.

### Focal point (Gestalt)
- What: Whatever differs from its surroundings captures attention first.
- Fits when: The CTA, the key figure, the one image.
- In code: One accent colour used once per viewport; one element breaks the grid; one element in a second typeface.
- On screenshot: Count accent-coloured elements per fold: one.
- Fails when: Accent on every button, link and icon (nothing is focal).

## Rams: ten principles, one line each for a web page

Compressed to a table per CONTRACTS §5. Columns map to the five labels: What | What it changes (In code) | On screenshot | Fails when. Fits when: all ten, at the stage named in the second column.

| Principle | What | What it changes in a web page | On screenshot | Fails when |
|---|---|---|---|---|
| Innovative | Solves the problem in a way the category has not. Concept stage. | A hero or nav type from the vocabulary the category does not use (index-list hero for SaaS, table features for a studio). | The category test in review passes. | Innovation is a new animation on an old layout. |
| Makes a product useful | Every element helps the reader do what they came for. Cutting stage. | Sections that do not change a decision are deleted; every CTA leads where the reader wants. | Each section answers "what does the reader do with this?". | Feature sections exist because the template had a slot. |
| Aesthetic | Visual quality is part of usefulness. Craft pass. | Type, spacing, colour from one system; optical alignment done. | Nothing looks unfinished or accidental. | Pursued with effects (glow, glass, grain) instead of proportion. |
| Understandable | The page explains itself. Nav, headings, forms. | Headings describe content; links name destinations; labels, not placeholders. | A stranger says what the site is for in five seconds. | Clever copy hides the proposition. |
| Unobtrusive | Design serves content, does not perform. Motion and decoration. | Motion only on state change; accent once per fold; no uncaused ambient animation outside the one budgeted moment. | You remember the content, not the transitions. | Slop rules scroll-fade, hover-animations apply. |
| Honest | Promises nothing the product does not do. Copy, proof, imagery. | Real screenshots; zero testimonials until one is real; no invented numbers. | Every claim could be checked. | Slop rules fake-stats, fake-testimonials, terminal-window, no-demo apply. |
| Long-lasting | Avoids fashion so it does not date. Type, colour, surface. | Type chosen for voice; palette from the subject; no year-specific effects. | Would it look fine five years ago and five years from now? | Slop rules instrument-serif, liquid-glass, harsh-gradients, purple-black apply. |
| Thorough to the last detail | Nothing arbitrary. Craft pass and review. | One radius and stroke per role; optical alignment; hover and focus on every control. | Zoom to 200% on any corner; it holds. | Defaults accepted (browser focus ring, stock icon stroke; slop rule lucide-default applies). |
| Environmentally friendly | Wastes nothing: bytes, attention, energy. Assets and scripts. | Two to four font files; images sized to slot; no animation library for one fade. | Lighthouse performance above 90 in `checks.mjs`. | 4MB hero video to show a gradient. |
| As little design as possible | Less, but better. Final question at every stage. | Remove one element per section; keep the removal if nothing was lost. | Nothing could be removed without loss. | The page is full because emptiness felt risky. |

## Narrative and brand

### Concept first
- What: One sentence stating the idea the whole site expresses; every decision is tested against it.
- Fits when: Before any token, type or colour is chosen. Written in DESIGN.md `## Concept`.
- In code: The concept predicts the axes (type personality, layout, colour logic, graphics, surface, motion); if a choice cannot be derived from the sentence, it goes.
- On screenshot: A reviewer can guess the concept sentence from the page (the concept test in review).
- Fails when: The concept is a mood ("clean and modern") rather than an idea with consequences.

### Page as story
- What: Sections in narrative order: hook, problem, proof, offer, action.
- Fits when: Landing pages, product pages, campaign pages.
- In code: `## Layout structure` Sections line follows the order; each section has one job; proof precedes offer.
- On screenshot: Read headings only; they form a sentence sequence.
- Fails when: Features come before the problem, or there are three offers and no proof.

### Voice in copy
- What: The brand speaks in one consistent register that matches the concept.
- Fits when: Headlines, button text, error messages, footer.
- In code: Copy rules in DESIGN.md `## Copy voice`; verbs the brand uses and words it does not.
- On screenshot: Button text sounds like the headline, which sounds like the footer.
- Fails when: Headline is bold, body is corporate, buttons are startup-generic (slop rules word-quiet, word-real, not-x-its-y, two-word-sentences apply).

### One signature element
- What: A single recurring device the site owns: a mark, a rule style, a type treatment, a motion, a layout move.
- Fits when: Every site. Recorded in DESIGN.md `## Signature element`.
- In code: Implemented once as a component or utility and reused in two to four places, never everywhere.
- On screenshot: A reviewer can point at it and say "that is the thing this site does".
- Fails when: There are three signatures (none is), or the signature is an effect from the slop list.

## Craft

### Optical alignment
- What: Aligning by how things look, not by their bounding boxes. Round shapes and pointed glyphs overshoot; text has side bearings.
- Fits when: Icons beside text, play triangles in circles, headlines against image edges, text in buttons.
- In code: Negative margin on headlines equal to the font's side bearing (`margin-left: -0.05em`); icons shifted 1px toward their visual centre; `text-box-trim` where supported.
- On screenshot: Zoom to 200% on each alignment; edges look aligned even if DOM boxes are not.
- Fails when: Headlines sit 3px inside the rule they should align with; icons sit visibly high in buttons.

### One radius and stroke value per role
- What: Each element role has exactly one border radius and one border width; related roles share them.
- Fits when: Buttons, inputs, cards, images, tags.
- In code: `--radius-control`, `--radius-surface`, `--radius-media` (or fewer); `--stroke: 1px`; nested radius equals outer radius minus padding.
- On screenshot: Zoom in on any two corners of the same role; identical.
- Fails when: Tailwind `rounded-lg` and `rounded-xl` mixed per element (slop rule soft-radius applies above threshold).

### Consistent icon grid
- What: All icons drawn on one grid (16, 20 or 24) at one stroke, one corner style, sized to the type they sit beside.
- Fits when: Any icon appears.
- In code: Icon size equal to the cap height plus 20% of adjacent text (1.2em typical), stroke matched to the type weight (1.5px at 400, 2px at 600); one set, re-stroked if imported.
- On screenshot: Icons sit on the text baseline area and look the same weight as the letters.
- Fails when: Default 24px stroke-2 icons beside 14px light text (slop rule lucide-default applies).

### Pixel-level spacing checks
- What: Measuring spacing in the rendered page rather than trusting the CSS.
- Fits when: Final craft pass on each screenshot width.
- In code: Browser devtools or `screenshot.mjs` output opened at 200%; measure gaps between heading and paragraph, between items, between section edges.
- On screenshot: Equivalent gaps measure equal to the pixel; margins collapse the way intended; no 1px jogs between adjacent elements.
- Fails when: Collapsing margins, line-height slack or inline-block whitespace add unintended pixels and no one measured.
