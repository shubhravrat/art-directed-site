# How it works

The skill changes where a design comes from, then filters the result. Banning patterns alone does not stop a model from picking the most probable design at every step, so the pipeline forces the idea to come from somewhere else first.

## The pipeline

```
intake ─► brief ─► panel pitch ─► critique ─► vote ─► user pick
                                                        │
          DESIGN.md ◄─ art direction ◄─ winning concept ◄┘
              │
            build ─► slop lint ─► checks ─► screenshots ─► blind panel review ─► ship bar
                        ▲                                        │
                        └──────── fixes (max 3 rounds) ◄─────────┘
```

| Stage | Role | What happens |
|---|---|---|
| 0 | Intake | Roll random starting axes and 1 to 2 creative constraints before reading about the category. Ask five skippable questions once. |
| 1 | Strategist | Write the brief: one primary action, audience, real assets, feeling, things to avoid, category conventions to break. |
| 2 | Panel | Ten director archetypes pitch independently from their own doctrine, critique each other blind, vote by instant runoff. One lead concept wins whole. |
| 3 | Art director | Derive type, palette, layout, surface and graphics from the concept noun, not from a template. |
| 4 | Design-systems architect | Write DESIGN.md with every token, the signature element, the tools chosen and rejected, and every departure from the category baseline. |
| 5 | Copywriter | Voice from the concept. No invented facts; placeholders where material is missing. |
| 6 | Motion designer | One choreographed moment, stillness everywhere else. Reduced motion is the default version. |
| 7 | Front-end engineer | Build from DESIGN.md only. Astro plus plain CSS by default, or one self-contained HTML file. |
| 8 | Reviewer | Slop lint, axe and contrast checks, screenshots at 390, 768 and 1440, then the panel reviews blind and scores. |

## Why a panel

A single author converges on the category default. Ten archetypes with written doctrines produce ten different answers, and the cross-critique surfaces the fatal flaws before anyone builds. The chair never pitches, votes or scores; it runs the protocol and records dissent.

The panel is tested: on the first live run, 7 of 10 pitches for a Bologna trattoria converged on the same signature element (a line from 1978 to today) because every director received the same random axes. The fix, now in the protocol, is one axis roll per director and a rule that the signature element may not be the literal illustration of a rolled axis or of the brief's headline fact. The rerun produced ten different sources.

## Why DESIGN.md before code

Every token traces to a noun in the concept statement. A token with no noun behind it is a default and gets cut. The file is also what the scripts read: `slop_lint.mjs` reads site facts and waivers, `similarity.mjs` compares two builds' palettes, fonts and layout fields.

## Why the slop linter is the gate

The rule table lists 48 tells (plus 3 visual report-only checks) that mark a page as generated, from `blur-3xl` hero glows to em dashes in copy to three pricing tiers. Red rules fail on one instance. Yellow rules fail above a density threshold and can be waived only when the concept needs them (kraft paper is cream on purpose; a scroll narrative is the one moment). The waiver lives in DESIGN.md with a one-line reason, so the choice is visible.

## Why there is a contemporary register

The first two example sites came out as a ledger and a timetable: honest, slop-free, and dull, because the shared roll handed every director austerity constraints and the concept method pointed at printed matter. The rule now: the concept comes from the subject's world, the execution is a 2026 website. The first viewport carries imagery, a 3D or generative scene or display-scale type, one choreographed moment moves real objects, and the contrarian critic runs a scan test (could this be mistaken for a scanned document) beside the other three.

## Why the review is blind

The reviewing directors see three screenshots and their own doctrine. Not the concept, not the code. If they cannot state the idea from the screenshots, the concept test fails. If a competitor's logo would fit unchanged, the swap test fails. If it could pass as a generic SaaS landing page, the category test fails. Scores are reported as they are. "Met the ship bar" is the strongest claim the skill is allowed to make.
