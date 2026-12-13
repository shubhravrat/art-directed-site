# Panel protocol
Stage: 2 Creative director (pitch, critique, vote), 8 Reviewer (§review). Read for: how the chair runs the director panel through independent pitches, cross-critique, instant-runoff vote, user pick and blind screenshot review, and exactly what each subagent is allowed to see.

The chair is the main agent. Directors are fresh subagents (Agent tool, `general-purpose`), one per call, no shared memory. A director's identity is its doctrine file in `references/directors/`; its id is the file basename without `.md` (`01-swiss-modernist` to `10-contrarian-critic`). The chair never pitches, never votes, never scores. Paths given to subagents are absolute.

## Modes
- Full panel (default): all 10 directors.
- Quick mode (user asks for speed, or `- Mode: quick` in DESIGN.md `## Site facts`): 4 directors: `03-brand-strategist`, `09-experience-director`, `10-contrarian-critic`, plus one drawn by `node scripts/roll_axes.mjs --mode quick --json` (field `director`).
- Both vetoes (09 and 10) sit in both modes. Quick mode never drops them.

## Round 0: roll
```
node scripts/roll_axes.mjs --constraints 2 [--mode quick] --seed <base> --json > review/roll.json
for n in 1..N: node scripts/roll_axes.mjs --seed <base+n> --json > review/roll-<id>.json
```
Constraints are shared: every director gets the two constraints from `roll.json`. Axes are per director: director n receives the axes from `roll-<id>.json` (seed base+n). A single shared axis roll was tested and made 7 of 10 pitches converge on the same signature element; different starting axes keep the dice pushing apart. Record the base seed in DESIGN.md `## Panel record`.

Signature rule, stated in every pitch prompt: the signature element may not be the literal illustration of the rolled graphics axis (data-graphic becomes "a timeline", path-draw becomes "a line that draws") and may not be the brief's headline fact drawn once (twelve seats becomes "twelve stools"). Those are the reflex answers; the panel exists to get past them.

## Round 1: independent pitches
Launch N subagents in one message so they run in parallel. Each receives ONLY:
1. the brief, verbatim from the user,
2. the intake answers and the chair's stated assumptions,
3. the path to `references/concept-method.md`,
4. the path to its own doctrine file,
5. the shared constraints from `review/roll.json` and its own axes from `review/roll-<id>.json`.
Nothing else: no other doctrine, no other pitch, no DESIGN.md, no code. Do not tell a director who else is on the panel.

Prompt template (replace every `<...>`):
```
You are director <id>. Read your doctrine at <abs path>/references/directors/<id>.md and the concept method at <abs path>/references/concept-method.md. Pitch one site concept for the brief below, in your own school's voice. Do not name or imitate any real person, studio or brand.

BRIEF
<brief verbatim>

INTAKE AND ASSUMPTIONS
<bullet list>

ROLLED CONSTRAINTS (shared by the panel) AND YOUR STARTING AXES (yours alone; a push, not an order; overrule with a stated reason)
<constraints from review/roll.json; axes from review/roll-<id>.json>

SIGNATURE RULE: the signature element may not be the literal illustration of your rolled graphics or motion axis, and may not be the brief's headline fact drawn once. Find the object, document or ritual in the subject's world that nobody else would pick.

REGISTER RULE: the execution is a 2026 website (concept-method.md §Contemporary register). The first viewport carries imagery, a 3D or generative scene, or display-scale kinetic type; one choreographed moment moves real objects. A pitch whose page would read as a scanned document, a form or a brochure is rejected by the chair before round 2.

Write a pitch of at most 120 words covering, in this order: the concept in one line; where it comes from in the subject's world; direction for type, colour, layout, graphics and motion (one clause each); the signature element; the main risk. Then set the six axis values using only these vocabularies:
type: grotesque | neo-grotesque | geometric | humanist | old-style serif | transitional serif | didone | slab | mono | display | script
layout: single-column | split | asymmetric | broken-grid | editorial-columns | poster | index-list | sidebar | horizontal-scroll | modular-blocks | full-bleed
colour: mono-tonal | neutral-plus-one | two-colour | complementary | analogous | duotone | colour-blocking | dark-ground | material-derived
graphics: type-only | photography | line-illustration | geometric | generative | data-graphic | 3d | collage | pattern | diagram
surface: one id from surface-styles.md (flat | print | paper | neo-brutalist | soft-skeuomorphic | blueprint | terminal | risograph | duotone | line-art | isometric | pixel | collage | kinetic-type | material-you, or another listed id)
motion: none | one-load-moment | scroll-narrative | hover-only | kinetic-type | path-draw | ambient | mechanical

Return exactly one JSON object and nothing else:
{ "director": "<id>", "concept": "<one line>", "source": "<where in the subject's world>", "axes": { "type": "", "layout": "", "colour": "", "graphics": "", "surface": "", "motion": "" }, "signature": "<one line>", "risk": "<one line>", "text": "<the pitch, at most 120 words>" }
```

Chair, on return:
- Validate: all 6 axis values in vocabulary, `text` at most 120 words, no real names. An invalid pitch goes back once with the error named; a second failure drops that director from the round, recorded in the panel record.
- Shuffle the pitches, then assign ids `P01` to `P<N>` in shuffled order so that id order reveals nothing about director number.
- Write `review/pitches.json` in the CONTRACTS §4 format. The extra fields `source`, `signature`, `risk` may stay; `tally.mjs` ignores them.

## Divergence check (before round 2)
Compare the pitches:
- clustered if more than 3 pitches name the same concept source (the same object, place or process in the subject's world) or the same signature element type (a timeline, a counted row of seats), or
- clustered if more than 3 pitches share identical values on 4 or more of the 6 axes.
If clustered: re-roll axes for the clustered directors only (`node scripts/roll_axes.mjs --seed <new+n> --json`), keep the shared constraints, and rerun ONLY the clustered directors with the new constraints in their prompt plus the line: "Your first pitch clustered with others on <source | axes>. Find a different source in the subject's world." One retry. If still clustered, proceed and note it in the panel record. Replace the clustered entries in `review/pitches.json`, keeping their P ids.

## Round 2: cross-critique
N fresh subagents, same doctrine files, in parallel. Each receives every pitch from `review/pitches.json` with the `director` field removed, plus the id of its own pitch so it can exclude it.

Prompt template:
```
You are director <id>. Read your doctrine at <abs path>/references/directors/<id>.md. Below are <N> anonymous pitches for the brief. <Pxx> is yours: it must not appear in your ranking, flaws or steal.

BRIEF
<brief, one paragraph>

PITCHES
<review/pitches.json with "director" stripped>

Judge from your doctrine only. Return exactly one JSON object and nothing else:
{ "director": "<id>", "ranking": ["P__", "P__", "P__"], "flaws": { "P__": "<fatal flaw, one sentence>", "P__": "<fatal flaw, one sentence>" }, "steal": { "from": "P__", "element": "<one element worth grafting onto another concept>" } }
Ranking: exactly 3 ids, best first. Flaws: exactly 2 pitches; they may be ranked ones. Steal: one element from one pitch.
```
For `09-experience-director` and `10-contrarian-critic` append:
```
You hold a formal veto. If a pitch, as described, cannot be built without a failure your doctrine lists under veto criteria, add the field "veto": { "pitch": "P__", "problem": "<what fails>", "fix": "<smallest change that clears it>" }. Veto at most one pitch. A veto without a fix is discarded. Omit the field if nothing qualifies.
```
Chair writes `review/ballots.json` (CONTRACTS §4): the `ballots` array, and a `vetoes` array built from any `veto` fields with the director id added. A ballot that ranks its own pitch, ranks fewer or more than 3, or flaws fewer than 2 goes back once, then is dropped and recorded.

## Round 3: decision
```
node scripts/tally.mjs --ballots review/ballots.json --shortlist 3
```
Read the instant-runoff rounds, the final ranking, and the shortlist of 3 that differ on the divergence axes (the winner, then the next ranked pitches that differ from every shortlisted pitch on at least 4 of the 6 axes; tally relaxes to 3, then 2, and says so when the ranking runs out).

Rules the chair applies, in order:
1. One lead concept wins whole. The top of the ranking leads unless the user picks otherwise (below).
2. Grafts: the lead may take at most 2 elements, both taken from `steal` fields in the ballots, each from a different pitch, each named in DESIGN.md (`## Signature element` or `## Graphics language`) with its source P id. No other borrowing.
3. Never average, blend or merge concepts. "P03's colour with P07's layout" is a merge and is refused.
4. Vetoes: each names a problem and a fix. The lead concept is revised to apply the fix. It is replaced by the next ranked concept only if the fix cannot be applied inside the concept (the vetoing director said so, or applying it removes the signature element). A veto on a non-lead pitch is recorded and ignored unless that pitch later leads.
5. Dissent: every director whose first choice is not the lead has its first choice and its flaw on the lead (if any) recorded.

Write to DESIGN.md `## Panel record`: mode, seed, the `tally.mjs` human output pasted, lead P id and director id, grafts with source ids, vetoes (director, pitch, problem, fix, applied or lead replaced), dissent lines, and the clustering note if any.

## User pick
Show the shortlist in ranking order, two lines per concept:
```
Panel shortlist (instant-runoff, <N> ballots, <k> rounds)

1. P07  <concept, one line>
        type <v>, layout <v>, colour <v>, graphics <v>, surface <v>, motion <v>. Signature: <one line>
2. P03  <concept, one line>
        type <v>, layout <v>, colour <v>, graphics <v>, surface <v>, motion <v>. Signature: <one line>
3. P10  <concept, one line>
        type <v>, layout <v>, colour <v>, graphics <v>, surface <v>, motion <v>. Signature: <one line>

Vetoes: <none | 09 on P07: <problem> (fix: <fix>, applied)>
Panel's pick: 1 (P07). <one sentence from the tally and the dissent>
```
- Attended (`- Attended: yes`, question tool available): ask with the question tool; options are the three P ids and "take the panel's pick". The chosen concept leads whole, same graft and veto rules.
- Unattended (`- Attended: no`, or no question tool): auto-pick rank 1 and write the reason in the panel record: "Auto-picked P07: won instant-runoff in round <k> with <m> of <N> ballots; no unresolved veto."
- Never offer to combine two concepts. If the user asks for a combination, state the no-merge rule once and offer the three again.

## Build handoff
- Stage 3 (art director) loads the winning director's doctrine file alongside its own row of references and works inside that school. No other doctrine is loaded.
- Stage 4 (design-systems architect) writes DESIGN.md from the lead pitch, the grafts and the veto fixes. `## Divergence axes` carries the lead's six axis values.
- Stages 5 to 7 follow DESIGN.md. No stage reopens the vote. A builder who cannot realise the signature element reports to the chair; the chair applies the veto procedure (revise, not replace) or, if impossible, moves to the next ranked concept and records why.

## §Review (stage 8)
Precondition: `slop_lint.mjs` exits 0 (clean or all waived) and `checks.mjs` exits 0. Do not spend review runs on a page that fails lint.

1. `node scripts/screenshot.mjs <url> --out review/shots --name round<n> --widths 390,768,1440 --json` returns three paths.
2. Launch the same N directors as fresh subagents, in parallel. Each receives ONLY: the three screenshot paths (the subagent reads the images itself) and the text of the `## Blind review prompt` section from its own doctrine. Not the concept, not DESIGN.md, not the code, not the other reviews, not any earlier round's scores.
   Prompt template:
   ```
   You are director <id> on a blind review. Read these three screenshots of one site: <abs path>/review/shots/round<n>-390.png, <abs path>/review/shots/round<n>-768.png, <abs path>/review/shots/round<n>-1440.png. You have no other information about the site and must not ask for any.

   <paste the text inside the ## Blind review prompt fence from references/directors/<id>.md>
   ```
3. Each returns the review object (CONTRACTS §4 scores format): `{ "director", "score", "reason", "fix", "veto" }`. `10-contrarian-critic` also returns `tests` with the concept, swap, category and scan results (scan: could it be mistaken for a scanned document, spreadsheet or 1990s brochure; yes = fail).
4. Chair writes `review/scores-round<n>.json`: `round`, the `reviews` array, and `tests` copied from director 10's object. A review missing a field, or carrying a veto without a fix, goes back once; if still invalid it is recorded as score 7 with reason "invalid return", which neither blocks nor lifts the mean.
5. `node scripts/tally.mjs --scores review/scores-round<n>.json --bar`

Ship bar (exit 0): no veto, no score below 7, mean 8.0 or higher, concept, swap, category and scan tests all pass.

Below the bar:
- Read `agreedFixes` (most-named first). It is a lexical grouping (shared significant words) and under-counts fixes that agree in substance but not in vocabulary; the chair reads all fixes once and merges groups that name the same change before counting. Apply every veto fix and every fix named by 2 or more directors, in DESIGN.md first, then in code.
- A fix named by one director is applied if cheap and consistent with the concept; otherwise it is recorded as an unresolved objection with the reason.
- Re-lint, re-check, re-screenshot, re-review with fresh subagents. Increment the round: `scores-round2.json`, `scores-round3.json`.
- Maximum 3 rounds. After round 3 the site ships as it stands.

Delivery statement, every time, in the final report to the user and in DESIGN.md `## Review log`:
```
Panel review, round <n> of 3
Mean <x.x>, min <m> (<director id>), vetoes: <none | director: problem>
Tests: concept <pass|fail>, swap <pass|fail>, category <pass|fail>
Ship bar: <met | not met>
Unresolved objections:
- <director id>: <reason> (proposed: <fix>; not applied because <reason>)
```
State the real scores. Never round up, never omit a below-7 score, never describe the result as perfect or as approved by the panel. "Met the ship bar" is the strongest claim allowed. If the bar was not met after round 3, say so in the first line of the report.

## Files the chair owns
```
<project>/review/
  roll.json              round 0 output, one per site (plus roll-retry.json if a divergence retry ran)
  pitches.json           round 1, CONTRACTS §4 pitches format, P ids in shuffled order
  ballots.json           round 2, CONTRACTS §4 ballots format, vetoes array included
  shots/round<n>-<w>.png screenshot.mjs output per review round
  scores-round<n>.json   stage 8, CONTRACTS §4 scores format, one per round
  lint.json              stage 8 gate 1, slop_lint.mjs --json output per round (overwritten)
  checks.json            stage 8 gate 2, written by checks.mjs --out review
  summary.md             stage 8 gate 7, the final summary from review-rubric.md
```
DESIGN.md `## Panel record` holds the vote, dissent and vetoes; `## Review log` holds the delivery statement for every round. Raw subagent text is not kept; the JSON objects are the record.

## Failure handling
- A subagent that returns prose around the JSON: extract the first JSON object; if none parses, send back once with "Return only the JSON object."
- A subagent that times out or errors in round 1 or 2: rerun once; if it fails again, continue with N-1 and record the missing director. Tally handles any N of 3 or more.
- A missing 09 or 10 in any round is not acceptable; rerun until both have returned, since the vetoes depend on them.
- A director that names a real person, studio or brand: send back once with the rule; a second offence drops the pitch and is recorded.
- A review round where `tally.mjs --bar` and the chair's own reading disagree: the script wins; the chair does not recount by hand.

## Cost note
Full panel: about 30 subagent runs per site (10 pitch, 10 critique, 10 review), plus 10 per extra review round and up to 10 for a divergence retry. Quick mode: about 12 (4, 4, 4), plus 4 per extra round. Pitch and critique prompts are small; review runs carry three images each. Run every round's subagents in one parallel message; never serialise directors.

## Chair's checklist
- Shared constraints, per-director axes; the signature rule in every pitch prompt.
- Directors never see each other in round 1 or in review; in round 2 they see pitches without director ids.
- Shuffle before assigning P ids.
- One lead, at most 2 grafts from `steal`, no merges.
- Veto is problem plus fix; revise, do not replace, unless impossible.
- Review is blind: screenshots and the doctrine's own prompt, nothing else.
- Ship bar comes from `tally.mjs --bar`, not from the chair's reading of the numbers.
- Deliver with the real numbers and the open objections.
