# DESIGN.md anatomy

Every site built with the skill carries a `DESIGN.md` at its root, written before any code. The headings are fixed so that reviews can be diffed and scripts can read it. Template with a worked example: [references/design-md-template.md](../references/design-md-template.md). Formats: [CONTRACTS.md §3](../CONTRACTS.md).

| Heading | Holds | Read by |
|---|---|---|
| Brief | Purpose, primary action, audience, assets, feeling, avoid list, assumptions for skipped intake questions | humans |
| Site facts | `Signup or payment`, `Async data`, `Product with UI`, `Mode`, `Attended` | `slop_lint.mjs` (conditions) |
| Panel record | Vote output, lead, grafts, vetoes, dissent, seed | humans |
| Concept | The statement, 1 to 3 sentences, names a source object | humans, the blind concept test |
| Divergence axes | Six axis values and the roll they departed from | humans |
| Type | Display, body, mono families with classification, scale ratio | `similarity.mjs` |
| Colour | Table of roles in OKLCH and hex, pasted from `palette.mjs` | `similarity.mjs` |
| Spacing and radius | Space scale, radius scale by element size | humans |
| Shadows | Policy, usually none | humans |
| Motion | Character, the one moment, budget, reduced-motion version, waivers needed | humans |
| Graphics language | One language: stroke, corners, palette, treatment | humans |
| Surface style | One id from surface-styles.md, where it is applied | humans |
| Layout structure | Hero, nav, features, footer types, grid, section order | `similarity.mjs` |
| Signature element | The one hand-built thing | humans |
| Tools | Chosen with concept reasons; rejected with reasons | humans |
| Baseline departures | One line per token changed from the category baseline | humans |
| Copy voice | Concept noun, three adjectives, banned words | humans |
| Placeholders | Every `[PLACEHOLDER: …]` and where it sits | the final summary |
| Slop waivers | `- <rule-id>: <reason>`, waivable rules only | `slop_lint.mjs` |
| Review log | One row per review round with lint, checks, mean, min, vetoes, tests, ship | humans |
