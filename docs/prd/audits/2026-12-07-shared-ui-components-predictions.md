---
prd: docs/prd/completed/2026-12-07-shared-ui-components.md
open_questions: docs/prd/audits/2026-12-07-shared-ui-components-open-questions.md
predicted: 2026-12-07
---

# Predictions — Shared UI components

Independent read-only researcher: `/root/planning_research`. All three answers
are working assumptions folded under `/prd-chain`, not human confirmations.

## OQ001 — How should consumers configure brand text and stored preferences?
- **Prediction:** Require OrbButton label for both aria-label and title. Keep the
  Rail brand slot. Add a script factory with configurable theme/rail keys and a
  matching ThemeProvider storageKey prop. Generic defaults use pipa-theme and
  pipa-rail. Atlas explicitly supplies its existing keys in its adoption chain.
- **Confidence:** inferred
- **Evidence:** atlas-web `packages/design/src/components/OrbButton.tsx:3–11`,
  `src/theme/script.ts:1–7`, `src/theme/ThemeProvider.tsx:23–55`;
  `apps/web/src/components/features/shell/useRailCollapsed.ts:4–28`;
  owning KB decision `0004-atlas-is-the-code-name-product-name-and-logo-in-one-package.md:13–17`.
- **Refutation attempt:** No established cross-product config API found. Rail
  already accepts branding, but the orb and theme import it. A brand provider
  would work but adds unnecessary context scope.
- **Consequence if wrong:** Saved preferences or no-flash behavior could break.
  Test custom keys, labels, cross-tab updates and HTML-sensitive script keys.
- **Applied:** PRD constraints, functional requirements and test plan; inferred
  signature is disclosed, not presented as pre-existing source behavior.

## OQ002 — What visual proof belongs here before the separate adoption chain?
- **Prediction:** Compare portable original/extracted primitive galleries with
  identical token bytes, fonts, content, themes and desktop/phone widths. Preserve
  bounded prototype fixtures with source revision. Full Atlas route screenshots,
  shell integration and metadata/email rename checks remain in adoption.
- **Confidence:** inferred
- **Evidence:** dispatch ledger intent sequences adoption after merge;
  atlas-web `scripts/parity/parity.spec.ts:7–37` and `rail-polish.spec.ts`;
  `packages/design/tests/shell-css.test.ts` and `motion.test.ts` depend on an
  external prototype generator. Source manifest pins tokens `5698ee6`, while this
  target baseline `4123dde` contains the brighter palette from PR #10.
- **Refutation attempt:** No existing portable deterministic gallery equality
  test found; the current app parity suite captures pairs without pixel equality.
- **Consequence if wrong:** Gallery proof might overstate Atlas acceptance.
  The new palette can legitimately change Pill/Banner colors; the adoption chain
  must resolve this difference without silently reverting accepted tokens.
- **Applied:** PRD rollout and parity test plan; report equal-token extraction
  parity separately from real Atlas adoption.

## OQ003 — How should Git consumers obtain built ESM and declarations?
- **Prediction:** Emit tsc ESM/declarations with .js relative imports, types-first
  conditional export and default condition for require(esm); preserve CSS paths.
  Prepare builds Git installs. Include all transitive CSS and scan emitted JS for
  Tailwind utilities. Preserve localized use-client directives and pure imports.
- **Confidence:** inferred
- **Evidence:** target `package.json:8–16` has CSS only; source
  `packages/design/package.json:6–27`, `tsconfig.json`, `src/index.ts:2–25`,
  `src/styles/index.css:4–13`, and use-client directives in theme/presence.
- **Refutation attempt:** No exception authorizing raw TS exports found. Source
  uses noEmit and Bundler resolution, unsuitable unchanged for Node imports.
  Source theme-script tests import consumer infrastructure; retain that consumer
  CSP integration and port independent script behavior here.
- **Consequence if wrong:** Missing build output, declarations, utility scans,
  client boundaries or script CSP compatibility. Test pack and actual Git install,
  Node import/require, consumer types and compiled stylesheet.
- **Applied:** PRD package requirement and test plan. NavLink value must be added
  explicitly: its original barrel exports only types despite the task inventory.

## Audit summary

Verified source inventory, existing CSS exports, theme behavior and consumer-owned
branding. Corrected two claims: the source does not export NavLink's value, and
actual Atlas screenshots cannot be assumed identical across token revisions.
Three API/evidence-format questions were delegated; all three inferred defaults
are folded under chain authorization. No approval or deployment is inferred.
