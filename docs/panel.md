# The director panel

Ten archetypes, each with a written doctrine in `references/directors/`. No real people are named or imitated. Full protocol in [references/panel-protocol.md](../references/panel-protocol.md).

| # | Director | Believes | Holds |
|---|---|---|---|
| 01 | Swiss modernist | Grid, reduction, typographic order. Colour is a signal, not a mood. | |
| 02 | Editorial art director | Pacing like a magazine: spreads, pull quotes, captions, folios. | |
| 03 | Brand strategist | One ownable asset. Break the category convention on purpose. Runs the swap test as an instrument. | |
| 04 | Luxury minimalist | Restraint, material, whitespace, hairlines. Few words. | |
| 05 | Expressive maximalist | Colour, pattern, illustration, density as joy, but one system, not generated noise. | |
| 06 | Typographer | Letterforms as image. One family can carry a site. | |
| 07 | Motion director | One choreographed moment, stillness everywhere else. Reduced motion is a first-class version. | |
| 08 | Creative technologist | Interaction, generative work and 3D as the idea itself, with a fallback image and a budget. | |
| 09 | Experience director | Clarity, the primary action, accessibility, performance. | Veto for usability or accessibility failure |
| 10 | Contrarian critic | Hunts cliches, brings references from outside design, holds the slop rules. | Veto for cliche; runs the concept, swap and category tests |

## Rounds

1. **Pitch.** Each director gets the brief, the intake answers, the concept method, its own doctrine, the shared constraints and its own random starting axes. 120 words: concept, source in the subject's world, type, colour, layout, graphics, motion, signature element, main risk. No director sees another.
2. **Critique.** Each director sees all pitches with authors hidden. Returns a ranking of three (own pitch excluded), a fatal flaw in two pitches, one element worth stealing. Directors 09 and 10 may veto with a problem and a fix.
3. **Decision.** `tally.mjs` runs instant runoff and shortlists three concepts that differ on at least four of six axes. One lead wins whole; at most two grafted elements from the steal fields; never a merge. A veto revises the lead and replaces it only if the fix is impossible.
4. **User pick.** Three concepts, two lines each, with the panel's ranking. Unattended runs auto-pick rank 1 and say why.
5. **Blind review.** After the slop lint passes, the same directors return as fresh subagents, see only three screenshots and their own blind-review prompt, and score 1 to 10 with one sentence and one fix. Ship bar: no veto, no score below 7, mean 8 or higher, the three tests pass. Maximum three rounds.

## Modes

Full panel is ten directors, about 30 subagent runs per site. Quick mode is four: 03, 09, 10 plus one drawn at random, about 12 runs.

## What a run looked like

Brief: "family trattoria in Bologna, same kitchen since 1978, no delivery". Ten sources after the rerun: the reservation ledger by the phone, the rail of handwritten order slips, the bill totted up on the paper tablecloth, the sfoglia sheet as object, the knife-scored pasta board, the typed daily menu sheet, the carbon-copy order pad, the kitchen clock, the booking book open at today, the annual tide table read through weekday dishes. Winner by instant runoff: the kitchen clock, a live typeset sentence that reads Bologna time and says what the pots are doing and whether the phone will be answered.
