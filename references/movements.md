# Movements
Stage: 2 (Creative director panel). Read for: a vocabulary of design movements a pitch may borrow one idea from, with the code move and the cliche to avoid for each.

Movements are a vocabulary, not presets. A pitch may borrow a single idea from one movement (a grid logic, a type attitude, a colour relationship, a material) and must say which idea and why it serves the concept. A site is never "in the style of" a movement; a page that could be captioned "Bauhaus-inspired" or "brutalist" has failed the concept test, because the movement became the concept. Borrow the mechanism, not the look. Where a movement's surface tempts a slop pattern the rule id is named; red rules cannot be waived, except liquid-glass and bento-grid which carry an explicit waivable flag; yellow ones only with a DESIGN.md `## Slop waivers` line.

### Bauhaus
- What: Form follows function; primary geometry (circle, square, triangle), primary colours, sans type, asymmetric balance, craft plus industry.
- Fits when: The product is a tool or a system; the concept is about construction, modularity or teaching.
- In code: Geometric sans at two weights; a strict modular grid with one element rotated or offset; red, blue, yellow used as single accents on a neutral ground, never all three at once.
- On screenshot: Shapes are flat, edges hard, one diagonal or circle breaks an otherwise orthogonal page.
- Fails when: Red circle, blue square, yellow triangle arranged as a logo; "Bauhaus poster" hero; three primaries on one screen.

### Swiss or International
- What: Objective typography on a mathematical grid; neo-grotesque sans, flush-left ragged-right, generous white space, photography over illustration, hierarchy by size and position only.
- Fits when: Information-dense content, documentation, institutions, anything where clarity is the brand.
- In code: 12-column grid with visible alignment; type sizes from one ratio; black on white with one accent; `text-align: left`, no centred blocks.
- On screenshot: The grid is readable without guides; type does the work; images are rectangular and aligned.
- Fails when: Helvetica plus red plus white as costume; a grid that is decorative (visible lines) rather than structural.

### De Stijl
- What: Horizontal and vertical only; rectangles of primary colour and black on white; asymmetric composition held by thick black rules.
- Fits when: A concept about structure, order or partition; a layout that is itself the graphic.
- In code: Layout blocks separated by thick (8 to 16px) black rules; `grid-template-areas` with unequal regions; one or two primary-colour fills on blocks that carry content.
- On screenshot: The page reads as a composition of rectangles; the rules are structural, not borders on cards.
- Fails when: Mondrian pastiche; primary colour blocks that hold nothing; rules as decoration.

### Constructivism
- What: Diagonals, photomontage, bold sans in red and black, type as a graphic force, propaganda energy.
- Fits when: Campaign pages, manifestos, launches; a concept with urgency or argument.
- In code: Headlines rotated 5 to 15 degrees or set on a diagonal grid line; two-colour palette (black plus one red or one warm); montage of cropped photographs with hard edges.
- On screenshot: Energy comes from angle and scale, not motion; one diagonal dominates.
- Fails when: Soviet-poster cosplay; stars and fists; diagonals on every element so nothing is stable.

### Art Deco
- What: Symmetry, stepped forms, sunbursts, geometric ornament, high-contrast display type with tall x-height or very low one, metallic and black.
- Fits when: Luxury, hospitality, events, heritage brands; a concept about ceremony or glamour.
- In code: Centred axis; a display face with geometric construction; stepped borders or repeated line motifs built in CSS, one per page; black ground with one metallic-tinted accent (muted gold, not yellow).
- On screenshot: Symmetric and formal; ornament appears in one place (a frame, a divider), not as a wallpaper.
- Fails when: Gatsby party invitation; gold gradients (slop rule harsh-gradients applies to gradient text); sunburst behind the headline.

### Art Nouveau
- What: Organic line, whiplash curves, plant and figure motifs, hand-lettered type, integrated ornament and structure.
- Fits when: Botanical, craft, hospitality, cultural institutions; a concept about growth or the hand-made.
- In code: One drawn SVG line motif used as a frame or divider; a display face with calligraphic contrast; curved `clip-path` on a single image; muted natural palette.
- On screenshot: One flowing element against mostly straight structure; the curve is drawn, not a CSS blob.
- Fails when: Floral borders on everything; vine clip art; curves on body-copy containers.

### Mid-century modern
- What: Optimistic geometry, atomic and boomerang shapes, mustard, teal, orange on warm neutrals, playful sans and script, illustration over photo.
- Fits when: Consumer products, food, furniture, leisure; a concept about optimism or domestic life.
- In code: A rounded geometric sans; palette of two muted warm hues plus one cool; one flat spot illustration per section with no outline; generous leading.
- On screenshot: Warm and flat; shapes are simple; type is friendly without being round.
- Fails when: Boomerangs and starbursts as pattern; cream ground by default (slop rule cream applies; keep only with a DESIGN.md waiver); retro as costume.

### Memphis
- What: Clashing pattern, squiggles, confetti, pastel plus black, deliberately anti-functional ornament, postmodern joke.
- Fits when: Youth brands, culture, fashion; a concept that is about irreverence and knows it.
- In code: One loud pattern (stripes or terrazzo) confined to one region; a colour clash of exactly two saturated hues plus black; type mixing one grotesque with one geometric.
- On screenshot: One area shouts; the rest is plain so the shout reads.
- Fails when: Squiggle and confetti everywhere; pastel on every section (slop rule pastel applies); "fun" with no idea behind it.

### Psychedelic
- What: Melting letterforms, vibrating complementary colours, dense all-over pattern, poster lettering that is barely legible by intent.
- Fits when: Music, events, festivals; a concept about sensory overload or altered perception.
- In code: One warped display headline via SVG text on a path or variable font axes; two vibrating complementaries used only in that headline; body in a plain sans at full contrast.
- On screenshot: The distortion is in one element; everything else is legible and still.
- Fails when: Full-spectrum colour (slop rule rainbow applies: conic-gradient, hue-rotate); illegible navigation; tie-dye backgrounds.

### Punk and zine
- What: Photocopy texture, cut-and-paste letters, ransom-note type, torn edges, black and white plus one spot, deliberate roughness.
- Fits when: Independent culture, protest, small-run print, personal sites; a concept about DIY or anti-polish.
- In code: Mixed type sizes within one headline via spans; high-contrast black and white with one spot colour; hard-edged image masks; a visible 1px misregistration offset on one element.
- On screenshot: Rough in one controlled way; the rest of the page is readable and aligned.
- Fails when: Grain overlay on everything (slop rule dither applies; keep only with a DESIGN.md waiver); "distressed" font everywhere; roughness as a filter not a structure.

### Editorial
- What: Magazine logic: strong headlines, deck and byline, drop caps, pull quotes, multi-column text, images with captions, a visible masthead.
- Fits when: Content-first sites, journals, long-form product stories; a concept about reading.
- In code: `columns` or a two-column grid for body text with a measure of 60 to 75 characters; a serif or grotesque with a display cut for headlines; pull quote at a larger size set across columns; captions one step below body.
- On screenshot: Hierarchy is unmistakable: headline, deck, body, caption at four sizes; white space is shaped into margins.
- Fails when: Serif plus eyebrow label plus centred hero (slop rule eyebrow applies); "editorial" as a synonym for "put a serif on it"; Instrument Serif (slop rule instrument-serif applies).

### Brutalist
- What: Raw material shown as it is: default HTML, visible structure, system fonts, hard edges, no ornament, honest about being a web page.
- Fits when: Developer tools, archives, personal sites, anti-marketing concepts.
- In code: System font stack or one mono; 1px solid borders in the text colour; no radius; tables as tables; underlined links; default blue allowed if chosen on purpose.
- On screenshot: Nothing is softened; the structure is the design; it still aligns.
- Fails when: Neo-brutalist candy: thick black borders with hard offset shadows and pastel fills on every card (slop rules drop-shadows, card-everything, pastel apply); raw as an excuse for misalignment.

### Luxury minimal
- What: Extreme restraint: very little on screen, large margins, small type, slow pacing, high-quality photography, a monochrome palette.
- Fits when: Fashion, jewellery, architecture, high-ticket services; a concept about confidence through omission.
- In code: Body 16px (labels may drop to 14px) with wide tracking off; margins over 15% of viewport; one image per fold at full bleed; black, white and one near-neutral.
- On screenshot: Empty space is shaped; the eye has one thing to do per fold.
- Fails when: Tiny grey text that fails contrast; cream ground by default (slop rule cream applies; keep only with a DESIGN.md waiver); thin serif plus beige as a template.

### Japanese minimalism and wabi-sabi
- What: Asymmetry, emptiness as content (ma), natural materials, imperfection accepted, vertical rhythm, restraint in colour.
- Fits when: Craft, tea, ceramics, architecture, wellness without the wellness cliches; a concept about attention and time.
- In code: Off-centre single elements with large empty regions; a vertical text element via `writing-mode: vertical-rl` used once; muted palette derived from a material (clay, indigo, ash); one imperfect hand-drawn SVG mark.
- On screenshot: Composition is asymmetric and still; emptiness is deliberate, not unfilled.
- Fails when: Enso circles and brush-stroke fonts; "zen" copy (slop rule word-quiet applies); grain texture to simulate paper (slop rule dither applies; keep only with a DESIGN.md waiver).

### Scandinavian
- What: Functional warmth: light grounds, natural wood tones, humanist sans, honest materials, soft but not rounded, democratic design.
- Fits when: Home goods, family products, public services; a concept about everyday use.
- In code: Humanist sans at comfortable size; palette of white, one wood-derived warm neutral, one cool accent; hard corners with 2 to 4px radius on controls only; photography in daylight.
- On screenshot: Light, calm, nothing shouts; still has one clear hierarchy.
- Fails when: Beige-on-beige; cream ground as default (slop rule cream applies; keep only with a DESIGN.md waiver); "hygge" copy; indistinguishable from luxury minimal.

### Retro-futurist
- What: The future as imagined in a past decade: chrome, grids receding to a horizon, rounded monospace, amber and green phosphor, airbrushed gradients.
- Fits when: Gaming, synth music, nostalgia-aware tech; a concept that knows the future it quotes.
- In code: One monospace or rounded geometric display face; a single-colour phosphor palette (amber or green on near-black) or a two-colour chrome; a perspective grid drawn once in SVG as a hero ground.
- On screenshot: One retro device, the rest contemporary and legible.
- Fails when: Neon on black everywhere (slop rules neon, purple-black apply); glowing text-shadow; scanline overlays as texture.

### Industrial and utilitarian
- What: Designed for use in the field: stencil and DIN-like type, safety colours used as signals, labels and part numbers, visible fasteners, grid like a spec sheet.
- Fits when: Hardware, logistics, tools, infrastructure; a concept about reliability and specification.
- In code: A DIN-flavoured or grotesque sans with tabular figures; black on grey or white with one safety orange or yellow used only for actions and warnings; data in tables with hairlines; part-number style metadata in mono.
- On screenshot: Looks like it could be printed on the product; nothing decorative.
- Fails when: Hazard stripes as decoration; stencil font in the headline only; fake part numbers (slop rule numbered-sections applies to decorative numbering).

### Organic and hand-made
- What: Irregular shapes, drawn lines, visible hand, natural palette, imperfection as warmth.
- Fits when: Food, craft, children, small studios; a concept about the person behind the product.
- In code: One hand-drawn SVG element (an underline, a frame, a mark) used sparingly; irregular `border-radius` with eight values on one image; a humanist or hand-informed display face paired with a plain body sans.
- On screenshot: Hand appears in one or two places; the structure beneath is straight.
- Fails when: Blob shapes behind every section (slop rule radial-orbs applies to floating blurred circles); squiggle underlines on all headings; handwriting font for body text.

### Maximalist
- What: More is more: dense layering, pattern on pattern, many type sizes, saturated colour, no empty space, controlled by a strong grid underneath.
- Fits when: Culture, fashion, festivals, editorial features; a concept about abundance or noise that is argued, not accidental.
- In code: A rigid grid that every dense element still snaps to; three or four type sizes used at high contrast; a palette of three saturated hues plus black with assigned roles; overlapping layers via `grid-area` overlap, not absolute positioning.
- On screenshot: Dense but navigable; the grid is felt under the noise; one element still dominates each fold.
- Fails when: Density without a grid; animation added to density; rainbow colour (slop rule rainbow applies).

### Technical and monospace
- What: Terminal and spec-sheet aesthetics: monospace type, fixed-width columns, tabular data, hairline rules, code-like labelling, no imagery.
- Fits when: Developer tools, APIs, data products, documentation; a concept about precision.
- In code: One monospace at two sizes plus an optional grotesque for prose; tables and definition lists as the main layout; 1px rules in the text colour at 30% opacity; `font-variant-numeric: tabular-nums`.
- On screenshot: Columns align character to character; nothing is rounded.
- Fails when: Fake terminal windows with traffic-light dots (slop rule terminal-window applies); green-on-black hacker mode (slop rule neon); mono for body text over 60 characters.

### Dark academia
- What: Library and lecture-hall materials: old-style serif, ink and parchment, marginalia, footnotes, engraving, deep muted colour.
- Fits when: Education, publishing, research tools, archives; a concept about scholarship or depth.
- In code: An old-style or transitional serif with real italics and small caps; dark green, oxblood or ink navy as the one accent on a near-white or deep ground; sidenotes via a grid margin column; engravings as the only imagery.
- On screenshot: Reads like a well-set book page; hierarchy via size and italics, not colour.
- Fails when: Parchment texture (slop rule dither applies; keep only with a DESIGN.md waiver); cream ground by default (slop rule cream applies; keep only with a DESIGN.md waiver); candle and quill imagery; Instrument Serif (slop rule instrument-serif applies).

### Solarpunk
- What: Optimistic ecology: living architecture, Art Nouveau curve meets solar panel grid, greens and golds, hand and machine together, community over consumer.
- Fits when: Climate tech, cooperatives, civic projects, energy; a concept about a buildable better future.
- In code: One structural grid (the "panel") holding one organic drawn element (the "plant"); palette of leaf green, warm gold and white with the green as the action colour; photography of real places and real installations.
- On screenshot: Order plus one living line; the page feels built and growing at once.
- Fails when: AI-generated glowing cities; gradients from green to gold (slop rule harsh-gradients applies when hues are far apart); leaf icons on every feature; greenwashing copy with no mechanism.

## Known cliche: Corporate Memphis illustration

Flat vector people with oversized limbs, tiny heads, no faces, in purple, coral and teal, floating around a laptop: this is the default illustration style of 2017 to 2022 tech marketing. It signals "startup template" faster than any other single element and it is unrelated to the Memphis movement above. Do not use it under any concept. If a concept needs figures, use photography, a commissioned line style described in DESIGN.md `## Graphics language`, or no figures. Related rules: slop rules purple-black, pastel and three-cards tend to appear alongside it; treat any one of them as a prompt to check for the other two.
