# Examples

Two sites from one unattended run of the skill on the same category (restaurant), kept with their full panel record so the process can be read, not only the result.

| Folder | Brief | Mode | Lead concept | Director |
|---|---|---|---|---|
| `bologna-trattoria/` | family trattoria in Bologna, same kitchen since 1978, no delivery | full panel (10) | the kitchen clock: a live typeset sentence reads Bologna time and says what the pots are doing and whether the phone is answered | 08 creative technologist |
| `vellum-one/` | consumer hardware: wireless over-ear headphones, one product, pre-orders not open | directed build, no pitch panel (user-set concept: Apple-grade tech showcase) | the object taken apart in your hands: Three.js primitives scene scrubbed by GSAP ScrollTrigger, turn, explode, recolour, reassemble | 08 creative technologist |
| `berlin-izakaya/` | new izakaya in Berlin Kreuzberg opening in March, twelve seats, counter only | quick panel (4) | the reservation ledger: twelve ruled lines, one per stool, each a prefilled mail | 09 experience director |

`vellum-one/` is the contemporary-register example added after the first two read as documents; it has no pitch round, so its review/ holds the brief only. Each other folder holds `index.html` (one self-contained file), `DESIGN.md` (tokens, panel record, review log with the real scores and the unresolved objections), and `review/` with the brief, the roll, the pitches, the ballots, the scores for every round, and `round1-attempt1/` (the first pitch round that converged and was rerun).

Final blind-review numbers, as recorded:

| Site | Round | Mean | Min | Vetoes | Concept / swap / category | Ship bar |
|---|---|---|---|---|---|---|
| Bologna trattoria | 3 of 3 | 7.20 | 5 | none | pass / pass / pass | not met |
| Berlin izakaya | 3 of 3 | 7.50 | 7 | none | pass / pass / pass | not met (mean under 8) |

Every fact that was not supplied is a visible `[PLACEHOLDER: …]`. The kitchen hours in the Bologna site are an assumption the pitch made and are marked as such on the page.

`node scripts/similarity.mjs examples/bologna-trattoria/DESIGN.md examples/berlin-izakaya/DESIGN.md` returns `distinct`.

`baseline-no-skill/` is the same Berlin brief built by a plain model call with no skill, kept for comparison with its slop-lint output.
