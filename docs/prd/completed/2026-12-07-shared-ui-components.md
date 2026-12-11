# [COMPLETE] PRD: Shared UI components

**Status:** Complete
**Active phase:** — (shipped)
**Shipped:** 2026-12-11
**Last transition:** 2026-12-11 (Completed and archived)
**Review record:** docs/reviews/2026-12-11-pr16-shared-ui-components.md
**Audit:** [Open questions](../audits/2026-12-07-shared-ui-components-open-questions.md)

## Overview

Make this package the shared React UI source alongside its existing tokens and
Tailwind bridge. Extract atlas-web's tested primitives without changing their
appearance. Product branding stays in the consumer. This PR builds the package;
the separate atlas-web `shared-ui-adoption` chain adopts the merged ref.

## Context Pack

The dispatch supplies explicit product intent and the exact component inventory.
The users are Sapien product developers and their users; the driver owns merge.

| Source | Observed constraint or fact |
|---|---|
| `README.md` at `4123dde` | Two CSS paths and pipa-web S21 hold must survive. |
| `package.json` at `4123dde` | Private Git-installed package, version 0.1.0, no JS toolchain. |
| Owning KB `decisions/0001-css-package-boundary.md` at `4123dde` | Inferred CSS-only boundary; superseded for this explicitly requested expansion. |
| Owning KB `decisions/0002-theme-and-adoption-contract.md` at `4123dde` | Accepted raw-color, dark inheritance and adoption constraints remain. |
| Owning KB `decisions/0005-shared-react-primitives-belong-in-pipa-design-system.md` | Dispatch ruling recorded here; Skills PR #603 remains open, not merged policy. |
| atlas-web `packages/design/package.json` at `f23c2f9` | React peers, Lucide, CSS side effects, source exports. |
| atlas-web `packages/design/src/index.ts` at `f23c2f9` | Components, theme, motion and curated icon exports. |
| atlas-web `packages/design/src/components/Rail.tsx` at `f23c2f9` | Brand is already a consumer slot. |
| atlas-web `packages/design/src/components/OrbButton.tsx` at `f23c2f9` | Orb label imports product name; must become a prop. |
| atlas-web `packages/design/src/theme/script.ts` at `f23c2f9` | Storage prefix imports brand; consumer configuration must preserve stored preferences. |
| atlas-web owning KB `decisions/0004-atlas-is-the-code-name-product-name-and-logo-in-one-package.md` at `f23c2f9` | Accepted: visible branding belongs to `packages/brand`; internal storage identifiers remain stable. |
| atlas-web owning KB `references/web/design-package.md` at `f23c2f9` | Import order, no-flash theme and prototype departures. |
| atlas-web `packages/design/tests/` at `f23c2f9` | Render, theme, presence, CSS and CSP tests; CSP is consumer-owned. |

## Goals and Non-Goals

Provide all requested primitives, styles, icons and theme facilities with typed
ESM exports. Preserve CSS-only consumption without React imports. Test functional
and visual equivalence in light/dark, desktop/phone and reduced motion.

Non-goals: changing either consumer, redesigning primitives, a registry publish,
hosting, billing, identity, production operations, adding native components, or
clearing the pipa-web adoption hold. Atlas CSP integration tests remain there;
portable theme-script behavior tests move here. No UI design change is proposed,
so the existing source UI is the design baseline.

## Assumptions and Constraints

- Use the supplied `feat/shared-ui-components` checkout; never switch or merge.
- Preserve `tokens.css` and `theme-bridge.css` byte-for-byte in this extraction.
- Use tsc ESM output/declarations and a prepare build for Git installation.
- React/React DOM remain peers; Lucide is the sole icon library.
- Source baseline is atlas-web `f23c2f9b6f5af796cd038e64bfbf4cfbcce94297`.
- No spike needed: source, dependencies and tests are locally inspectable; this
  is an extraction, with consumer integration deferred explicitly by the task.
- OQ001–OQ003 are disclosed inferred defaults from the independent audit, folded
  under chain authorization. They are not human confirmations.
- Atlas currently pins older tokens `5698ee6`; extraction parity uses identical
  target token bytes on both sides. Its brighter status palette can change the
  actual app on adoption; the follow-on chain must resolve that separately.

## Functional Requirements

| ID | Description | Status | User story | Expected outcome |
|---|---|---|---|---|
| FR001 | Add typed React ESM entry and styles export; preserve both CSS exports. | ✅ | Developer installs a pinned ref. | Packed Git package builds and imports through ESM and require without top-level await; CSS users need no JS import. |
| FR002 | Extract Button, IconButton, TopBar, Rail, RailItem, RailToggle, BottomNav/Item, NavLink, GlassCard, Pill, Banner, EmptyState, Eyebrow, OrbButton, SegmentedControl, Skeleton, LoadingSkeleton/TableRow, Tooltip and icons. | ✅ | Products reuse one UI implementation. | All exports render with original classes, semantics and behavior; brand arrives as props. |
| FR003 | Extract shell, orb and motion CSS, usePresence and named values. | ✅ | Users retain appearance and motion. | Equivalent declarations; enter/leave, immediate interactions and reduced-motion behavior persist. |
| FR004 | Extract configurable theme provider, controls and no-flash script. | ✅ | Consumers retain stored theme preferences. | System/light/dark, blocked storage, cross-tab changes and custom storage keys work; no product imports. |
| FR005 | Move portable tests and prove visual compatibility. | ✅ | Maintainers can detect extraction regressions. | Render/theme/presence suites and screenshot comparisons pass in both themes at desktop/phone widths; source provenance recorded. |
| FR006 | Update contract, KB and validation for the PR handoff. | ✅ | Next consumer can adopt safely. | Docs and local checks are complete and the `Package checks` workflow is active on a GitHub-hosted runner (the repo is public). No consumer modified. |

## User Stories and Edge Cases

An existing CSS consumer keeps importing the same paths. A React consumer supplies
its brand slot and orb label, selects storage keys and loads the shared stylesheet.
Collapsed navigation counts remain accessible, unavailable storage falls back to
system theme, reopening during a leave keeps the new overlay, and reduced motion
removes the leave delay. Framework router links remain injected. Server imports
must not touch document, window or storage. Changing a consumer brand must leave
no old product text in component output.

## Security and Monitoring

No HTTP or telemetry added. The consumer retains CSP nonce/hash enforcement and
font loading. Script configuration must JSON-encode storage keys and safely escape
HTML script termination characters. No credentials or user data enter the package.

## Test Plan

| Requirement | Unit / integration | Service | Functional |
|---|---|---|---|
| FR001 | `tests/exports.test.ts`; packed-package smoke; publint/attw | none: library | browser fixture imports built entry |
| FR002 | `tests/primitives.test.tsx`; `tests/brand.test.tsx` | none | visual parity gallery at 1440 and 390 widths |
| FR003 | `tests/shell-css.test.ts`; `tests/motion.test.ts`; `tests/presence.test.tsx` | none | reduced-motion browser check |
| FR004 | `tests/theme.test.tsx`; `tests/theme-script.test.ts` | none | theme switch / no-flash browser check |
| FR005 | port source tests with vendored bounded prototype fixtures | none | original/extracted screenshot comparison |
| FR006 | Python KB/status tests, KB lint, inventories, diff check | none | not applicable: docs |

## Phases

1. Package and extract primitives/styles with portable tests and brand parameters.
2. Validate packed consumption, browser parity and contract; update KB and matrix,
   then one PR, review, validation gate and checkpoint.

Each phase runs relevant local checks, changelog and doc-enforce, commits and pushes.
CI runs once the PRD is complete. Estimated CI: one GitHub-hosted Linux job (free: the repo is public), under
five minutes; no paid service or budget change.
The chain's separate PR creation/review steps verify the handoff after execution;
they are delivery gates rather than component implementation requirements.

## Gap review (2026-12-11)

A read-only gap review of the built package returned about forty findings. Folded:

- The workflow also installs the package from Git at the commit under test, so the
  `prepare` build a consumer depends on runs in CI. It installs the browser with its
  system libraries, reads the Node version from `.nvmrc` and has 15 minutes.
- React and react-dom are optional peers, so a CSS-only consumer is not asked for React.
- `tests/contract.test.ts` pins the default storage keys, refuses a product name in any
  shipped source or stylesheet, and holds that every module calling a hook is a client module.
- The KB says the consumer owns the rail's state, its stored key and the Cmd/Ctrl+B handler.

Answered without a test here:

- Stored theme and rail keys, the rail's collapsed state on load, the script's CSP hash,
  the keyboard shortcut and every real screen belong to the atlas-web adoption chain,
  which passes its own keys and keeps `useRailCollapsed`. Its PRD lists them as acceptance.
- Stylesheet parity is held by `tests/shell-css.test.ts` (equivalent declarations) and the
  screenshot pairs; the vendored fixtures are the pinned originals and differ from `src/styles`
  only where the extraction intended.
- A Git install needs Node 20.19 or later and runs the build: that is the shipping format
  the audit chose (OQ003). The minimum Node line was checked by hand on 2026-12-07, not in CI.
- Bundlers other than the Tailwind CLI and Next with webpack, Turbopack included, are first
  exercised by the adoption chain's own build.
- Per-prop pass-through, count and column boundaries, and tooltip hover states are unchanged
  code from the originals, whose tests moved with them; no new test is added for them.
- A documentation-only pull request runs the whole job. It is under five minutes on free
  minutes, so no changed-paths step is added.

## Rollout and Rollback

**Release approval:** none needed, nothing deploys from this package. Consumers
upgrade separately under their own chain and release runbook. Revert the package
PR or keep the previous dependency pin. No ref rewriting. Atlas adoption acceptance
includes every real screen and the product rename check in its own repo; this
package's gallery parity does not claim live app adoption or deployment.

## Open Questions

- OQ001: consumer storage configuration and orb label API; default: explicit
  orb label and provider/script configuration sharing identical keys.
- OQ002: visual evidence boundary; default: portable baseline gallery here,
  real atlas-web route parity in the follow-on adoption chain.
- OQ003: shipping format; default: built ESM/declarations, Git prepare build,
  CSS untouched and import-time browser effects absent.

## Completion Checklist

- [x] Context collection and clarification self-answered from dispatch and source
- [x] Independent audit applied (three inferred working defaults, no human confirmation)
- [x] Requirements and edge cases validated with tests
- [x] Delivery complete: the CI workflow is active; the pull request runs it
- [x] KB, release contract and validation current
