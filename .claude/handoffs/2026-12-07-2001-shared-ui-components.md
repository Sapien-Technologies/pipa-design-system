---
title: "codex-dispatch feature: shared UI components"
date: 2026-12-07 20:01
project: pipa-design-system
branch: feat/shared-ui-components
status: blocked
---

# Handoff — codex-dispatch feature: shared UI components

## Context

The headless dispatch requests the shared UI extraction from atlas-web into
pipa-design-system. The separate atlas-web shared-ui-adoption chain upgrades its
pin and removes its copies after this package merges. This session never merges.

## Current State

- Branch: `feat/shared-ui-components` targeting `main`; supplied checkout retained,
  no branch switch or new worktree. All work is committed and pushed in this handoff's
  logical step. Pushed implementation commit:
  `af2e3b9b0277df5eb5d9c937d0dc0bf54feaa697`; subsequent pushed evidence baseline:
  `e77fde207`. This handoff and its final evidence are in a subsequent docs commit;
  read `git rev-parse HEAD` for that metadata commit.
- PR: none. Fresh GitHub PR list for this branch was empty. No merge or deployment.
- Chain: stopped at `prd-execute`, external access blocker
  [issue #14](https://github.com/Sapien-Technologies/pipa-design-system/issues/14).
  The driver can recheck its closed state via `pr-state:Sapien-Technologies/pipa-design-system#14`.
- GitHub rejected activation of `.github/workflows/check.yml` twice, including
  a freshly minted App token: the App lacks Workflows write. Ordinary source
  pushes work. The App helper requests the installation's default permissions;
  this is not a narrowed token request or a login failure.
- Exact workflow candidate is pushed at
  `docs/prd/context/shared-ui-components/check.yml`. It is inactive. No CI or PR
  review pass is claimed. Our two rejected unpublished workflow commits were
  rewritten safely into that artifact; no unique source work remains local-only.

## What's Done

- Audited PRD and independent researcher predictions; all three inferred working
  defaults are folded explicitly. Validation-plan gap review added server/client
  consumption, installed utility scanning and cross-tab storage-clear coverage.
- Package 0.2.0: typed tsc ESM/declarations, Git prepare, React19 peers, Lucide,
  all requested primitives/icons, shared styles, theme controls and presence hook.
- Product branding is injected: required OrbButton label and Rail brand slot.
  ThemeProvider storageKey and createThemeInitScript keys are configurable;
  defaults are pipa-theme/pipa-rail. Cross-tab clear restores System.
- Both existing CSS exports and source bytes are preserved. No consumer edited.
- Checks passed: 52 React tests, 10 Python tests, three source-lint probes, nine
  browser tests. Eight original/extracted screenshot pairs are byte-equal in
  light/dark at widths 1440/390 and expanded/collapsed rail states.
- Node24.22.3 and Node20.20.2 tarball consumers passed import, native require,
  declarations and package-only Tailwind width generation. Actual Git prepare
  installation at e835b3d passed. Pinned Next16.5.0 production build passed with
  a server layout reading the script while rendering client theme exports.
- npm audit reported zero vulnerabilities after fixing the initially selected
  Vitest patch. publint and attw ESM/bundler checks pass. Unsupported Node10/16
  CommonJS resolution and CSS-as-JavaScript are outside attw's scope; actual
  supported require and CSS behavior are covered by consumer smoke tests.
- Both Claude and Codex performed real production ChainAdapter GitHub operations
  on implementation SHA af2e3b9, with independent readback and exact-SHA lease
  cleanup. Representative package/browser/Next commands passed at that revision.
  Receipts bind host, launcher, configuration and candidate revision; they do not
  establish installed-state acceptance or cover later metadata commits.
- Local coverage audit PASS at e77fde207: zero blockers; inherited KB6 manual
  evidence remains unrecorded. Final PR-head audit/status has not run.
- Changed-KB evaluation: seven affected questions, no regression. Historical
  sealed evaluation remains historical. Both failed earlier reports are retained:
  one used the old planning manifest; one had an ambiguous answer key. Q10 now
  distinguishes positive Pill tokens from Banner's warning/negative-only tones.
- KB lint: zero errors, four documented path checks (consumer import paths and
  planned workflow target). Endpoint/dependency inventories pass. Doc-integrity
  component/dependency rewrites were inspected against source and confirmed.

## What's Next

1. Glen grants pipa-agent Workflows write and approves the installation permission
   update. Preserve App authentication; never run gh auth login/logout/refresh.
   Once verified, resolve issue #14 through the escalation writer with evidence.
2. Resume `/feature-chain resume shared-ui-components`. Run `npm ci` on Node24:
   task-owned dependencies/build output were cleaned.
3. Move the exact inactive candidate into `.github/workflows/check.yml`; update
   KB references to active automation, commit and push. Retry with the normal
   App helper; do not bypass permissions.
4. Recheck source/workflow/Git prepare and candidate operations on the new revision.
   Finish execution, full validation-audit including its independent gap reviewer,
   then /pr-creation, local session CI, /pr-review-cycle, final head validation,
   checkpoint and handoff. Leave merge to the driver.
5. After merge, the driver owns release closure. Atlas adoption and its full route
   screenshots remain in its separate chain; this package does not clear pipa-web's
   S21 adoption hold.

## Open Questions

- Grant the mini's GitHub App Workflows write access? Recommended: grant that
  permission and approve the installation update, then retry the saved workflow.
  Card and answer owner: issue #14 / feature-chain driver. No Slack or SMS notice
  was sent by this dispatch.

## Constraints & Decisions

- Explicit dispatch scope authorizes expansion beyond inferred local decision
  0001. Local decision 0005 records the supplied ruling and quote; its cited Skills
  PR #603 was observed OPEN at 5ce949f, not merged policy. Mechanical decision
  verification reports the conversation source unverifiable until reviewed and
  published. No new API default is represented as Glen's personal confirmation.
- Local decision 0002 at 4123dde remains Accepted: raw colors belong in tokens.css,
  dark inheritance and bridge rules remain, and pipa-web's adoption hold remains.
  Earlier quota exceptions 0003/0004 were not generalized to this chain: both real
  engines ran.
- Atlas owning decision 0004 at f23c2f9 keeps visible brand in packages/brand and
  preserves internal storage identifiers. Its adoption must supply its existing
  atlas-theme/atlas-rail keys and product label.
- Source revision: atlas-web f23c2f9b6f5af796cd038e64bfbf4cfbcce94297. Atlas pins old
  tokens 5698ee6; equal-token extraction parity here does not prove unchanged real
  Atlas appearance when it adopts the newer status palette.
- Inferred defaults: explicit orb label rather than brand context; configurable
  provider/script keys; built ESM rather than source TS; 0.2.0 additive version;
  portable gallery here and real app acceptance in adoption. All are disclosed
  in the ledger and PRD.
- Development Vitest4.1.12/jsdom26 support Git preparation on Node20; React/Lucide
  remain source-compatible. Next and esbuild are test tooling only; published
  modules are built by tsc.
- Tooltip adds data-tip; bundled popup CSS is scoped to collapsed rail/toggle.
  Button and SegmentedControl are static, not newly animated components. No
  generic tooltip popup or overlay focus trap is claimed.
- Host observed: Glens-Mac-mini.local, openclaw, launchctl domain Aqua. Protected
  auth/config was unchanged. Credential references: existing github-auth App
  helper / SSM private-key reference and headless Claude environment contract.
  No secret value copied. No jobs/launchers changed.
- Baseline rollback: keep 4123dde (or the consumer's previous pin). No production
  was changed, no consumers upgraded, no refs rewritten on origin.
- Humanizer pass for the card/stop: draft asked for workflow access; editorial
  audit removed implementation paths from the question; final question is the
  plain single question above. Its choices explain what proceeds or stays
  incomplete; citations stay in context.

## KB

Changed KB files:

- `.claude/skills/pipa-design-system-kb/SKILL.md`
- `.claude/skills/pipa-design-system-kb/decisions/0001-css-package-boundary.md`
- `.claude/skills/pipa-design-system-kb/decisions/0005-shared-react-primitives-belong-in-pipa-design-system.md`
- `.claude/skills/pipa-design-system-kb/decisions/README.md`
- `.claude/skills/pipa-design-system-kb/evals/questions.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/changed-results.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/committed-ambiguous-key.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/planning-snapshot-invalid.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/report.md`
- `.claude/skills/pipa-design-system-kb/references/access.md`
- `.claude/skills/pipa-design-system-kb/references/components.md`
- `.claude/skills/pipa-design-system-kb/references/connections.md`
- `.claude/skills/pipa-design-system-kb/references/consumption.md`
- `.claude/skills/pipa-design-system-kb/references/dependencies.md`
- `.claude/skills/pipa-design-system-kb/references/release.md`

Decision 0005 changes the shared component boundary; its linked components
reference was updated in the same change. Decision 0001 is superseded only for
CSS-only scope; decision 0002's adoption constraints remain. No other repo KB or
the live Skills checkout was edited. The final doc-only component clarification
was checked against shell.css; it does not claim additional runtime behavior.

## Cleanup and Retained State

Removed this task's dependencies, dist, browser outputs, Python cache, completed
evaluation copies and four verified operation-job transcript directories after
checking no process held them. Measured directory allocation removed:
235,253,760 bytes; observed free-space increase: 245,018,624 bytes (other machine
activity can affect that delta). Temporary helper scripts and duplicate reports
were also removed. Receipts and useful reports are committed.

Retained state: `.claude/feature-chain/shared-ui-components.json` (about 16 KiB),
owned by the driver for this blocked chain; cleanup trigger is chain archival.
`.claude/compact-instructions/2026-12-07.md` (about 4 KiB) is ignored recovery
state for this session, removable after the chain completes. Dispatcher-owned
.codex-dispatch logs and other agents' worktrees were not touched. No task-owned
worktree or scratch clone remains.

## Files to Read First

- `docs/prd/2026-12-07-shared-ui-components.md`
- `.claude/feature-chain/shared-ui-components.json`
- `.claude/skills/pipa-design-system-kb/SKILL.md`
- `docs/prd/context/shared-ui-components/check.yml`
- `docs/deploy/evidence/2026-12-07-shared-ui-implementation-candidate.json`
- `docs/validation/audits/2026-12-07-shared-ui-components-coverage.md`

## Every Repository File Created or Changed

- `.claude/handoffs/2026-12-07-2001-shared-ui-components.md`
- `.claude/handoffs/INDEX.md`
- `.claude/skills/pipa-design-system-kb/SKILL.md`
- `.claude/skills/pipa-design-system-kb/decisions/0001-css-package-boundary.md`
- `.claude/skills/pipa-design-system-kb/decisions/0005-shared-react-primitives-belong-in-pipa-design-system.md`
- `.claude/skills/pipa-design-system-kb/decisions/README.md`
- `.claude/skills/pipa-design-system-kb/evals/questions.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/changed-results.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/committed-ambiguous-key.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/planning-snapshot-invalid.json`
- `.claude/skills/pipa-design-system-kb/evals/results/2026-12-07/shared-ui/report.md`
- `.claude/skills/pipa-design-system-kb/references/access.md`
- `.claude/skills/pipa-design-system-kb/references/components.md`
- `.claude/skills/pipa-design-system-kb/references/connections.md`
- `.claude/skills/pipa-design-system-kb/references/consumption.md`
- `.claude/skills/pipa-design-system-kb/references/dependencies.md`
- `.claude/skills/pipa-design-system-kb/references/release.md`
- `.gitignore`
- `.npmrc`
- `.nvmrc`
- `README.md`
- `docs/changelog/2026-12-07.md`
- `docs/deploy/evidence/2026-12-07-shared-ui-implementation-candidate.json`
- `docs/deploy/evidence/2026-12-07-shared-ui-planning-candidate.json`
- `docs/prd/2026-12-07-shared-ui-components.md`
- `docs/prd/INDEX.md`
- `docs/prd/audits/2026-12-07-shared-ui-components-open-questions.md`
- `docs/prd/audits/2026-12-07-shared-ui-components-predictions.md`
- `docs/prd/context/shared-ui-components/check.yml`
- `docs/validation/audits/2026-12-07-shared-ui-components-coverage.md`
- `docs/validation/matrix.json`
- `package-lock.json`
- `package.json`
- `playwright.config.ts`
- `scripts/browser-server.mjs`
- `scripts/capture-upstream.mjs`
- `scripts/check-source.mjs`
- `scripts/package-smoke.mjs`
- `src/components/ui/Banner.tsx`
- `src/components/ui/BottomNav.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/EmptyState.tsx`
- `src/components/ui/Eyebrow.tsx`
- `src/components/ui/GlassCard.tsx`
- `src/components/ui/IconButton.tsx`
- `src/components/ui/LoadingSkeleton.tsx`
- `src/components/ui/NavLink.tsx`
- `src/components/ui/OrbButton.tsx`
- `src/components/ui/Pill.tsx`
- `src/components/ui/Rail.tsx`
- `src/components/ui/RailItem.tsx`
- `src/components/ui/RailToggle.tsx`
- `src/components/ui/SegmentedControl.tsx`
- `src/components/ui/Skeleton.tsx`
- `src/components/ui/Tooltip.tsx`
- `src/components/ui/TopBar.tsx`
- `src/contexts/ThemeControl.tsx`
- `src/contexts/ThemeProvider.tsx`
- `src/icons.ts`
- `src/index.ts`
- `src/lib/hooks/usePresence.ts`
- `src/shared/constants/motion.ts`
- `src/shared/utils/theme-script.ts`
- `src/styles/index.css`
- `src/styles/motion.css`
- `src/styles/orb.css`
- `src/styles/shell.css`
- `styles.css`
- `tests/brand.test.tsx`
- `tests/browser/app.tsx`
- `tests/browser/gallery.mjs`
- `tests/browser/parity.spec.ts`
- `tests/exports.test.ts`
- `tests/fixtures/prototype-css.txt`
- `tests/fixtures/upstream/gallery.json`
- `tests/fixtures/upstream/motion.css`
- `tests/fixtures/upstream/orb.css`
- `tests/fixtures/upstream/provenance.json`
- `tests/fixtures/upstream/shell.css`
- `tests/motion.test.ts`
- `tests/presence.test.tsx`
- `tests/primitives.test.tsx`
- `tests/shell-css.test.ts`
- `tests/source-guard.test.mjs`
- `tests/test_kb_contract.py`
- `tests/test_status_tokens.py`
- `tests/theme-script.test.ts`
- `tests/theme.test.tsx`
- `tsconfig.json`
- `vitest.config.ts`

Local-only recovery artifacts are the ledger and compact instructions named
above, plus the local Git exclude entry for compact instructions. Disposable
temporary files were removed and are not source artifacts.

## Suggested First Action

After the App permission is granted:
`/feature-chain resume shared-ui-components`.

