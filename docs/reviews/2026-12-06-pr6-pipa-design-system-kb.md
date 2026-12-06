# Review Record: PR #6 — repository-owned design-system KB

**PR:** https://github.com/Sapien-Technologies/pipa-design-system/pull/6
**Reviewed:** 2026-12-06
**PRD:** docs/prd/completed/2026-12-05-pipa-design-system-kb.md
**Verdict:** ✅ — initial 2 BLOCKER, 0 IMPROVEMENT, 0 NIT; both fixed; clean re-review with 0 findings
**Resolution commits:** 4a4aedb834b4398d89232fdf836bc06f2f10dfcf
**Merged:** 2026-12-06T22:43:51Z — `791ca836d388ff7f6cf118fec3fbf05d38029c95` (merged outside the driver by glenturner)
**Validation debt:** none; the head audit lists 0 human checks and 0 gaps.

## Findings and resolutions

### 1. [BLOCKER] tests/test_kb_contract.py:58 — permanent baseline freeze

- **Issue:** The reusable test compared current CSS/manifest bytes to `a3ef894`, rejecting legitimate future token edits and requiring old Git history.
- **Verdict:** VALID. The fixed comparison was in the documented standard check.
- **Resolution:** Fixed in `4a4aedb`. Check current CSS exports/files without history; retain actual one-time bootstrap parity as dated KB4 inspection evidence. Three tests pass in a history-free fixture with a valid radius token edit. Replied on the thread with the commit and resolved it.

### 2. [BLOCKER] evals/results/2026-12-06/claude/results.json:50 — grades hidden from regression reader

- **Issue:** Separately prepared reports were below per-engine directories, but the canonical regression reader only loads date-root `results.json` top-level rows. It returned no prior grades.
- **Verdict:** VALID. Direct invocation of the existing reader reproduced the empty baseline.
- **Resolution:** Fixed in `4a4aedb`. Preserve original reports and expose root Claude rows plus both engines with explicit provenance. The actual reader now discovers ten grade-2 results and classifies `lower(1, 2)` as regression. Contract tests validate root grade discovery shape. Replied with the fixing commit and resolved the thread.

## Review evidence

- [Initial posted review](https://github.com/Sapien-Technologies/pipa-design-system/pull/6#pullrequestreview-6213623420), head `b81b71f`.
- [Clean posted re-review](https://github.com/Sapien-Technologies/pipa-design-system/pull/6#pullrequestreview-6213646785), head `4a4aedb`.
- Independent reviewer checked all changed artifacts, source claims, three tests, no-history/token-change fixture, canonical grade discovery, unchanged original engine data, six-scenario coverage, inventories and whitespace.
- Live PR description corrected to KB1–KB3/KB5 test citations and KB4/KB6 recorded inspection.
- Both savings evaluations remain FAIL with no accuracy loss; no test or accuracy rule was loosened to claim savings. Prior operational receipt remains INCOMPLETE, separate from sealed evaluations.

No findings were rebutted or deferred. No merge, deployment or consumer upgrade
was performed. Driver eligibility and post-merge release closure remain separate.

## Post-merge reconciliation

PR #6 is merged and story #2 is closed. This stamp records the observed merge;
this dispatch merges nothing. No consumer adoption or service deployment is
claimed. Incomplete engine receipts remain incomplete.
