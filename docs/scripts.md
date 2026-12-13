# Scripts

All scripts are ESM, Node 20 or newer, run from any directory, print human text by default and JSON with `--json`. Exit 2 means a usage error. Full contracts in [CONTRACTS.md §4](../CONTRACTS.md).

```
cd ~/.claude/skills/art-directed-site && npm install
```

| Script | Purpose | Example |
|---|---|---|
| `roll_axes.mjs` | Random starting values for the six divergence axes plus 1 or 2 creative constraints from a pool that never strips a page of material (austerity constraints only with `--austere`). Seeded for reproducibility. Quick mode also draws one director. | `node scripts/roll_axes.mjs --constraints 2 --seed 1962 --json` |
| `palette.mjs` | OKLCH tokens from four role colours: 11-step tonal scales, derived hover, active, border, muted and text-on shades, WCAG and APCA report. | `node scripts/palette.mjs --roles surface=#F2EFE8,text=#1B1A17,primary=#1B1A17,accent=#B8441F --format md` |
| `type_scale.mjs` | Fluid modular scale as CSS custom properties. Body stays 16px; display steps use clamp(). | `node scripts/type_scale.mjs --ratio 1.25 --format css` |
| `slop_lint.mjs` | Scans source and built output against `slop-rules.yaml`. Honours DESIGN.md waivers and site facts. Exit 1 on any red hit, yellow over threshold or invalid waiver. | `node scripts/slop_lint.mjs ./site --design ./site/DESIGN.md` |
| `screenshot.mjs` | Playwright full-page screenshots at 390, 768 and 1440 with reduced motion and fonts loaded. | `node scripts/screenshot.mjs ./site/index.html --out ./site/review/shots` |
| `checks.mjs` | axe-core (WCAG 2.2 AA tags), custom contrast and APCA pass, 24px target check, html-validate, internal link check, optional Lighthouse. | `node scripts/checks.mjs http://localhost:4321 --out ./site/review --lighthouse` |
| `similarity.mjs` | Compares two DESIGN.md files: palette ΔE in OKLab per role, shared font families, shared layout fields. Exit 1 when too similar. | `node scripts/similarity.mjs a/DESIGN.md b/DESIGN.md` |
| `tally.mjs` | Instant-runoff vote over director ballots with an axis-diverse shortlist, or aggregation of blind review scores against the ship bar. | `node scripts/tally.mjs --ballots review/ballots.json --shortlist 3` |

## Exit codes

| Script | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| slop_lint | clean or all waived | red hit, yellow over threshold, invalid waiver | usage | |
| checks | all pass | any serious/critical axe, contrast fail, html error, broken link, Lighthouse under 90 | usage | page failed to load |
| screenshot | wrote files | | usage | page failed to load |
| similarity | distinct | too similar | usage or no colour table | |
| tally | done | `--bar` and ship bar not met | usage | |
| palette | done | `--strict` and body contrast fails | usage | |

## Tests

```
npm test
```
Seventeen unit tests cover seeded rolls, clamp maths, instant-runoff on a five-ballot fixture, score aggregation that passes and fails the bar, and similarity on two DESIGN.md pairs. Two fixtures under `evals/fixtures/` exercise the linter: `slop-sample` plants eight tells and must exit 1; `clean-sample` must exit 0.
