# [IN PROGRESS] PRD: Bright status badges and the warning menu count

**Status:** In progress
**Active phase:** Phase 1
**Last transition:** 2026-12-28 (Execution started under the feature-chain pre-flight)
**Direction:** toward. The shared package owns every badge Atlas draws.
**Issue:** https://github.com/Sapien-Technologies/pipa-design-system/issues/19
**Approval:** feature-chain pre-flight 2026-12-28. The design was approved by Glen on 2026-12-24 (atlas-web decision 0133, design gate atlas-web#418).
**Release approval:** feature-chain pre-flight 2026-12-28; nothing deploys from this package

Short form (one-off change).

## Problem

Atlas cannot ship its approved brighter status badges. The shared badge takes only a tone, so it cannot draw the approved solid fill, small size or dot. The brand tone still uses the button purple instead of the brand status colours, and the count on the menu is black and white instead of the approved warning pair.

## Evidence

- `src/components/ui/Pill.tsx` accepts `tone` and `children` only.
- `src/styles/shell.css`: `.pill-brand` reads `--ink-action`, `--fill-purple-badge` and `--fill-purple-border`; `.rail-item .count` reads `--surface-white` on `--ink-strong`.
- `tokens.css` already has all six families with tint, border, ink, solid and on-solid in both themes, so no colour is added.
- Approved drawing: atlas-web `docs/design-system/generators/web/status_colors.py` on `feat/bright-status-colors`. Badges are 12px with a 5px gap; small is 11px with 3px by 7px padding; the dot is 5px.

## Fix

1. `Pill` gains `fill` (`soft`, `solid`; default `soft`), `size` (`sm`, `md`; default `md`) and `dot` (default off, hidden from screen readers). Icons stay children. A call with no new prop keeps its markup.
2. The default badge becomes the approved 12px with a 5px gap (it was 11.5px and 6px).
3. The brand tone reads the brand status family.
4. The menu count reads two named roles, `--rail-badge-bg` and `--rail-badge-ink`, set to the warning solid pair. Position, layout, the 99+ cap and the spoken total do not change.
5. The browser comparison with the original drawing gets one file listing these approved changes. Anything else that differs still fails.

Non-goals: new colours, removing `status-previous.css` (Atlas still imports it), any change in Atlas. Atlas adopts this in its own chain, `bright-status-colors`.

## Acceptance

| ID | Requirement | Status |
|---|---|---|
| FR001 | Six tones, two fills, two sizes, the dot and icons render; a call with no new prop renders the same markup as before | Built (tests) |
| FR002 | In both themes every soft and solid badge resolves to its own status family with text contrast of 4.5:1 or more | Built (tests) |
| FR003 | The menu count resolves to the warning solid pair, expanded and collapsed, in both themes; layout, cap and spoken total are unchanged | Built (tests) |
| FR004 | Apart from the listed approved changes, the browser comparison with the original drawing is still pixel-equal | Built (tests) |
| FR005 | The KB's component and token pages describe the new props and roles | Built (tests) |

## Test plan

- `tests/primitives.test.tsx`: classes for each prop, the hidden dot, unchanged default markup.
- `tests/shell-css.test.ts`: each solid rule reads its own family; the brand tone and count read the named roles; no raw colour.
- `tests/browser/badges.spec.ts`: computed colours, sizes and measured contrast in Chromium, both themes.
- `tests/browser/parity.spec.ts`: unchanged assertions over the original drawing plus the listed changes.

## Structure impact

New files: `tests/browser/badges.spec.ts` and `tests/fixtures/approved-departures.css`. No new folder, package or dependency. This repo has no structure contract.

## Assumptions

- The prop names `fill`, `size` and `dot` are an agent's choice from the issue's wording; the drawing fixes only how they look.
- The default changes size for every consumer on its next pin. atlas-web is the only consumer found (its `apps/web/package.json`); its pin is exact, so nothing moves until it adopts.

## Rollback

Revert the pull request. A consumer goes back to its previous pin.
