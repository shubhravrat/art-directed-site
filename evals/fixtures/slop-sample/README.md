# slop-sample fixture

Single deliberately slopped page for `scripts/slop_lint.mjs`. Run from the skill root:

    node scripts/slop_lint.mjs evals/fixtures/slop-sample
    node scripts/slop_lint.mjs evals/fixtures/slop-sample --json

Expected exit code: **1**.

`DESIGN.md` next to it sets `Signup or payment: yes`, `Async data: no`, one valid waiver
(`cream`, waivable) and one invalid waiver (`hero-glow`, red, not waivable).

## Expected hits

| rule id | severity | hits | status | planted by |
|---|---|---|---|---|
| hero-glow | red | 1 | fail + invalid waiver flag | Tailwind extra-large blur utility on the hero div (line 18) |
| pill-above-headline | red | 1 | fail | fully rounded bordered span before the h1 (line 19) |
| instrument-serif | red | 1 | fail | Google Fonts link for the banned serif (line 7) |
| fake-stats | red | 1 | fail | the uptime percentage claim (line 22) |
| em-dash | red | 1 | fail | em dash in the hero paragraph |
| liquid-glass | red | 2 | fail | frosted panel utility on the trial section (line 39), plus this README table: the rule's own id matches its `\bglass\b` pattern |
| three-cards | yellow (threshold 2) | 3 | fail | three-column grid utility twice (lines 27, 33) + a CSS repeat() of three columns (line 11) |
| scroll-fade | yellow (threshold 0) | 1 | fail | animate-on-scroll fade-up data attribute (line 33) |
| cream | yellow (threshold 0) | 1 | waived | Tailwind stone-50 background on body (line 15); the warm hex in the CSS is not caught, see below |
| no-tos | red (absence) | 1 | fail | no terms page in the tree |
| no-privacy | red (absence) | 1 | fail | no privacy/Impressum page in the tree |
| no-demo | red (absence) | 1 | fail | no screenshot/demo asset in the tree |
| no-skeleton | yellow (absence) | 0 | skipped (condition) | `Async data: no` |

Every other rule: `clean`. Summary line: `FAIL: 9 red, 2 yellow over threshold | WARN: 0 | waived: 1 | invalid waivers: 1`.

The three absence rules fire on purpose: the page has a signup `<form>` and the fixture ships no
terms, privacy or demo files. `--site-type static` or `--no-absence` suppresses them.

This README is a doc file: copy-scope rules skip it, code-scope rules do not, so it avoids literal
class names and font names.

Known rule-file quirk: the `cream` hex pattern in `references/slop-rules.yaml` requires seven hex
digits, so the six-digit warm hex in the style block does not register; the fixture adds the stone-50 utility so the waiver has
a real hit to waive.

## Non-hits checked

`©`, the word "Internet", `border-radius: 4px` and `transition: opacity .2s` must not produce any
hit (see `../clean-sample/index.html`, expected exit 0 with zero fails).
