# [COMPLETE] PRD: Optional stylesheet with the previous status colours

**Status:** Complete
**Active phase:** — (shipped)
**Shipped:** 2026-12-11
**Last transition:** 2026-12-11 (Completed and archived)
**Review record:** docs/reviews/2026-12-11-pr18-status-previous-export.md
**Release approval:** feature-chain pre-flight 2026-12-11; nothing deploys from this package

Short form (bug fix or one-off change).

## Problem

A consumer cannot take the shared React components without also taking the brighter status colours. `src/styles/index.css` imports this package's own `tokens.css`, so one pin carries both. atlas-web is ready to adopt the components (its structure cleanup, requirement "shared UI primitives come from pipa-design-system"), but its approval for the brighter colours is still open (atlas-web issue 418, a design gate). Adopting today would change every status pill, chip, banner and notice on six of its screens without that approval.

## Evidence

- `git diff 5698ee6 8641556 -- tokens.css`: fifteen light values and eight dark values changed, and seven dark values are newly declared (the four borders and the neutral tone used to resolve to the light declarations).
- `src/styles/index.css` imports `../../tokens.css`; the package has no export of the shell styles without the tokens.
- `docs/prd/completed/2026-12-07-shared-ui-components.md` says the brighter palette "can change the actual app on adoption; the follow-on chain must resolve that separately".
- atlas-web issue 418 is open with no answer (read 2026-12-11).

## Fix

Add `status-previous.css` and export it as `pipa-design-system/status-previous.css`. It redeclares the fifteen tint, border and ink values exactly as the package shipped them at `5698ee6`, in both themes. A consumer imports it after `styles.css` (or `tokens.css`) and removes the import when its own approval for the brighter palette lands. Nothing imports it by default, so every other consumer is unaffected. The newer `solid`, `on-solid` and `brand` roles are untouched. The version becomes 0.2.1.

Non-goals: changing the brighter palette, changing `tokens.css` or `theme-bridge.css`, editing any consumer.

Trigger for removal: when no consumer imports the file, delete it and its export in a pull request here.

## Acceptance

| ID | Requirement | Status |
|---|---|---|
| FR001 | `pipa-design-system/status-previous.css` is exported and packed | Built (tests) |
| FR002 | Imported after the tokens, it restores the fifteen values to what `5698ee6` resolved to in light and in dark | Built (tests) |
| FR003 | No default stylesheet imports it; `tokens.css` and `theme-bridge.css` are byte-identical to `main` | Built (tests) |
| FR004 | The KB and README say what the file is for, the import order and when to remove it | Built (tests) |

## Test plan

- `tests/test_status_previous.py`: the two blocks, every value, the same fifteen names in both blocks (so a light value never wins in dark), no newer role, no default import, the export and the packed file.
- `tests/exports.test.ts`: the export list.
- `tests/contract.test.ts`: the file is in the shipped set the product-name check reads.
- `scripts/package-smoke.mjs`: the packed package contains the file (CI).
- The consumer's own proof is in its adoption chain: the same screens on its base and on its adoption branch resolve to the same computed status colours.

## Structure impact

One new root file and one new `exports` key. No new folder, workspace or dependency. This repo has no structure contract.

## Rollback

Revert the pull request. A consumer that already imports the file must drop the import in the same pin bump.
