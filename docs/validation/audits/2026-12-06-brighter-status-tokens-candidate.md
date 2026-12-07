# Brighter status palette candidate

Immutable candidate: [`81034035b6db32321154b552b6f1d5edd20f3d18`](https://github.com/Sapien-Technologies/pipa-design-system/commit/81034035b6db32321154b552b6f1d5edd20f3d18).
GitHub commit and contents APIs independently returned the candidate and matching
bytes for both CSS files. Hashes and 24 measurements: [contrast JSON](2026-12-06-brighter-status-tokens-contrast.json).

## Token inventory and use

For each of `positive`, `negative`, `warning`, `info`, `neutral`, `brand`:

| Role | Token | Use |
|---|---|---|
| Soft fill | `--status-<family>-tint` | Badge background |
| Border | `--status-<family>-border` | Soft badge outline |
| Soft ink | `--status-<family>-ink` | Label on tint |
| Solid accent | `--status-<family>-solid` | Filled badge background or accent |
| Solid ink | `--status-<family>-on-solid` | Label on solid |

Each name is bridged as `--color-status-<family>-<role>`; for example,
`bg-status-positive-solid text-status-positive-on-solid`. Direct CSS variables
work without Tailwind. Hosts own badge layout, fonts, icon/dot choices and size.

## Contrast

All are normal-text AA at 11–12px. Ratios below are displayed rounded; tests use
unrounded values with a 4.5 threshold. Computation reads the actual CSS with WCAG
relative luminance and the sRGB 0.04045 breakpoint. Soft and solid backgrounds
are opaque: source-over compositing yields the same fill over every backdrop.
The guarantee applies to the specified pair with no extra opacity, filters or
consumer overrides. Borders have a separate distinction check, not a claimed
WCAG UI-component conformance threshold.

| Family | Light soft | Light solid | Dark soft | Dark solid |
|---|---:|---:|---:|---:|
| Positive | 7.518 | 6.542 | 7.518 | 8.554 |
| Negative | 6.782 | 4.697 | 7.968 | 5.810 |
| Warning | 7.285 | 8.972 | 7.285 | 8.972 |
| Info | 7.127 | 6.478 | 7.127 | 6.478 |
| Neutral | 8.399 | 6.963 | 8.399 | 12.024 |
| Brand | 6.469 | 5.599 | 9.227 | 8.254 |

Reproduce numerical checks with `python3 tests/test_status_tokens.py --report`.
`tests/status-theme-check.js` loads the real stylesheet on loopback and checks
all thirty properties through light → dark → light (90 computed styles).

## Scope and limits

Existing tint/border/ink names retain their roles but change values. Opaque fills
and stronger chroma intentionally change appearance when a consumer upgrades.
Positive stays green, negative red/rose, warning amber, info blue/sky, neutral
slate, brand purple. Distinct accents and borders are mechanically checked;
"brighter" and visual fit remain design judgments. All non-status-family
declarations, including frozen CTA primitives and `--ink-on-brand`, are unchanged.
Package exports remain the two CSS files.

Pinned consumers do not update automatically. Atlas's inspected brief reports
its older `5698ee6` pin and existing triplet consumption; this is source evidence,
not live deployed-state proof. Atlas must render and audit before/after frames,
then obtain Glen's explicit design approval before adopting on dev. Package
review or issue closure is not that approval. No other consumer pin changed;
README's pipa-web S21 hold remains. Revert via reviewed PR, or restore prior pin.

## Independent gap review

Added immutable readback/hash binding, distinct accent/border checks and real
browser cascade evidence in response to the validation-plan review. No new
components, screen runner, credentials, launcher or host configuration was added.
