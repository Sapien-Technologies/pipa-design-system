# [COMPLETE] PRD: pipa-design-system knowledge base

**Status:** Complete
**Active phase:** — (shipped)
**Shipped:** 2026-12-06
**Review record:** docs/reviews/2026-12-06-pr6-pipa-design-system-kb.md
**Last transition:** 2026-12-06 (Completed and archived)
**Ticket:** Sapien-Technologies/pipa-design-system#2
**Audit:** [Open questions](../audits/2026-12-05-pipa-design-system-kb-open-questions.md)

## Problem
The supplied checkout has no repo-owned KB. Issue #2 requests discovery before dependent token work; the dispatch explicitly requests a repo-owned bootstrap. An older Skills KB and open PR #4 overlap this work but do not land repository-owned references here.

## Root cause
`package.json` exports two static CSS files; README is the only consumption contract. There is no routed local reference set, release description or evaluation evidence.

## Fix
Create `.claude/skills/pipa-design-system-kb/` with a router, token/theming and consumption references, standing pages, release reference, indexed decisions and ten code-grounded evaluation questions. Keep README authoritative for consumption; add KB links to README/agent instructions and replace PROJECT's topic duplication with a pointer. Preserve all CSS and package metadata. No consumer edits, orb tokens, component implementation, deployment or merge. One documentation phase, followed by review and validation.

## Acceptance
| ID | Check | Status |
|---|---|---|
| FR001 | Local router and references explain token tiers, explicit theme switching, inheritance and bridge subset against current CSS | ✅ |
| FR002 | Dependencies, connections, access, component boundary and no-environment release/rollback are documented; adoption claims cite inspected sources | ✅ |
| FR003 | Indexed decisions preserve README consumption authority and S21 guard; entry docs route to the KB without changing runtime files | ✅ |
| FR004 | KB lint/inventories pass; ten-question evaluation runs and its honest result is preserved; review and validation evidence accompany the PR | ✅ |

## Test
Run KB lint, endpoint/dependency inventories, link/whitespace checks and package dry-run. Run the KB's sealed evaluation with Claude and Codex; an honest measured FAIL is acceptable for bootstrap, an unavailable run is recorded as incomplete. Compare CSS/package files to baseline `a3ef894`.

The merge audit requires runnable proof for new P1 scenarios. Run `python3 tests/test_kb_contract.py`: standard-library tests verify theme claims, entry links, measured evaluation artifacts and package exports. Bootstrap runtime-file parity is a separate dated audit observation. Both sealed evaluations at `92c8bde` completed on December 6: accuracy Codex 20/20 in each arm, Claude 19/20 without and 20/20 with; savings FAIL for both. Reports are under the owning KB's `evals/results/2026-12-06/`. Review and final gate are lifecycle steps after PR opening.

## Rollback
Revert documentation through a reviewed PR; pinned CSS consumers are unchanged. No hosted environment is released by this work.

**Release approval:** none needed, nothing deploys.

## Constraints & assumptions
Explicit dispatch overrides the legacy Skills KB location choice for this task; leave Skills and PR #4 unchanged. Consumer adoption beyond inspected manifests remains unverified (OQ001). Source comments are lineage, not proof that components or checks exist here (OQ002). No secrets or new runtime dependencies. Supplied checkout is expressly authorized; preserve unrelated worktrees. Auto-chain authorizes planning and execution; the session never merges.
