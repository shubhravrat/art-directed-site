# UX laws
Stage: 1 (Strategist). Read for: the behavioural rules that shape section order, control size, choice count and default states before the concept is pitched.

Use: the Strategist checks the brief against each row and writes any consequence into DESIGN.md `## Brief` (for example "max 5 nav items", "one CTA per fold", "skeletons sized to content"). The Reviewer uses the last column on screenshots. Table columns map to the standard five labels: What says = What, What it changes = In code, Check on screenshot = On screenshot. Fits when and Fails when are folded into the notes below the table.

| Law | What it says | What it changes in a page | Check on screenshot |
|---|---|---|---|
| Fitts | Time to hit a target falls with size and nearness. | Controls at least 24x24px, the primary action at least 44x44px; CTA near the content it acts on; nav items with padding, not bare text. | Measure the smallest tappable thing at 390px; under 24px fails, a primary action under 44px fails. |
| Hick | Decision time grows with the number and complexity of choices. | Nav of 3 to 6 items; one primary CTA per fold; pricing with the number of plans actually sold. | Count choices per fold; more than one primary action or more than 7 nav items fails. |
| Jakob | Users expect your site to work like the sites they already use. | Logo top-left links home; nav where expected; forms behave normally. Divergence is spent on content and composition, not on controls. | Can a stranger find home, nav and the main action in 3 seconds? |
| Miller | Working memory holds about 7 items, chunked. | Lists longer than 7 get grouped or sectioned; forms split into steps; nav grouped by concern. | Any ungrouped list longer than 7 fails. |
| Tesler | Every system has irreducible complexity; someone must absorb it. | The page absorbs it: sensible defaults, prefilled fields, inferred values. Do not hide it behind "simple" copy. | Does the form ask for anything the system could know? |
| Postel | Be liberal in what you accept, strict in what you send. | Inputs accept paste, spaces, mixed case; outputs are formatted and consistent. | Paste a phone number with spaces into the form; rejection fails. |
| Doherty threshold | Response under 400ms keeps attention. | Interactions give feedback within 400ms; async data shows a skeleton sized like the content (slop rule no-skeleton applies when Async data: yes). | After clicking, is there visible change before 400ms? Spinners in empty space fail. |
| Von Restorff | The one thing that differs is remembered. | One accent per fold; one element breaks the grid; the signature element is distinct and rare. | Count accent-coloured elements per fold; more than one fails. |
| Zeigarnik | Unfinished tasks stay in mind. | Multi-step flows show progress; signup shows remaining steps; checklists show what is left. | Is current position in a flow visible? |
| Serial position | First and last items are recalled best. | Most important nav item first, CTA last; sections open with the hook and close with the action. | Read nav first and last items; are they the two most important? |
| Peak-end | Experiences are judged by the peak moment and the end. | One deliberate high point (the signature element, the proof section) and a clean ending (confirmation, footer colophon). | Is there one memorable moment? Does the page end on purpose, not trail off? |
| Aesthetic-usability | Attractive things are perceived as easier to use. | Craft pass is not optional; alignment and spacing errors read as bugs. Beauty cannot replace function, so test function separately. | Would you trust this with a card number? |
| Goal gradient | Effort increases as the goal nears. | Show progress with a head start (step 1 of 4 already complete); shorten the last step. | Does a multi-step flow show progress? Is the final step the shortest? |
| Pareto | Roughly 80% of use comes from 20% of features. | The page leads with the 20%; the rest goes to a secondary page or a table. | Is the first fold about the main use, or about everything? |
| Occam | The simplest sufficient solution wins. | Fewer sections, fewer controls, fewer type sizes; remove until it breaks, then add one back. | Can any element be removed without loss? If yes, fails. |
| Progressive disclosure | Show only what is needed now; reveal the rest on request. | Advanced options behind a clear control; details in expandable rows; long specs on a dedicated page. | Is the first view simpler than the full capability? Is the path to detail labelled? |
| Recognition over recall | Recognising is easier than remembering. | Visible labels, not placeholder-only inputs; icons with text; recently used items shown. | Any input with placeholder as its only label fails. Any icon without text or tooltip fails. |

## Notes on fit

- Fits when: every row applies to pages with controls (nav, forms, CTAs). On a text-only or poster site, Fitts, Hick, Miller, Serial position, Von Restorff and Peak-end still apply; the rest can be skipped and the skip noted in the brief.
- Fails when: a law is used to justify a slop pattern. Von Restorff does not justify a glow (slop rule hero-glow). Peak-end does not justify a scroll-triggered reveal (slop rule scroll-fade, waivable only with a DESIGN.md waiver). Doherty does not justify a fake pulsing "live" dot (slop rule pulsing-dot). Aesthetic-usability does not justify shadows and radius on static blocks (slop rules drop-shadows, soft-radius, card-everything).
- Fails when: Jakob's law is used to copy competitors' composition. It governs controls and conventions; the concept must still pass the category test in review.
- Fails when: Hick's law is read as "hide everything". Fewer choices per decision, not fewer total; progressive disclosure is the mechanism.

## Conflicts to resolve in the brief

- Hick vs Pareto: a product with many features still gets one lead message. Resolve with progressive disclosure: lead with the 20%, link to a table.
- Jakob vs the divergence axes: hold conventions on controls (logo, nav position, form behaviour), spend divergence on layout structure, type and graphics.
- Tesler vs Occam: removing a field the system cannot infer moves the complexity to the user. Remove only what can be inferred or defaulted.
- Von Restorff vs the signature element: both want one distinct thing. They should be the same thing.

## Brief checklist (Strategist writes these into DESIGN.md `## Brief`)

- Nav item count and order, first and last named (Hick, Serial position).
- One primary action per fold, named per section (Hick, Von Restorff).
- Minimum control size at 390px: 24px, 44px for the primary action (Fitts).
- Any list over 7 items and how it is grouped (Miller).
- Fields the system can infer or default, so they are not asked (Tesler).
- Input tolerance: paste, spaces, case, locale formats accepted (Postel).
- Async surfaces and their skeleton shapes, if Async data: yes (Doherty).
- Steps in any multi-step flow, with the progress indicator and the shortest last step (Zeigarnik, Goal gradient).
- The 20% lead message, and where the remaining 80% lives (Pareto, Progressive disclosure).
- The peak moment and the ending state (Peak-end).
- Labels visible on every input; every icon has text (Recognition over recall).

## Screenshot pass order (Reviewer, per width 390 / 768 / 1440)

1. Fold by fold: count primary actions and accent elements; one each (Hick, Von Restorff).
2. Smallest tappable target at 390px measured in pixels: 24px minimum, 44px for the primary action (Fitts).
3. Nav read aloud: first and last item, total count (Serial position, Miller).
4. Forms: placeholder-only inputs, inferred fields asked anyway (Recognition, Tesler).
5. Flows: progress visible, last step shortest (Zeigarnik, Goal gradient).
6. Async regions: skeleton present and sized like content (Doherty; slop rule no-skeleton).
7. Remove-one test on each section (Occam).
8. Ending: does the page stop on purpose? (Peak-end).

Record each failure as a `fix` line in `review/scores-round<n>.json`; a Fitts or Recognition failure on a signup or payment page is a veto candidate.
