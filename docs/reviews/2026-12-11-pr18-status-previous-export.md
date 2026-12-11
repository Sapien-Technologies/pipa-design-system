# Review Record: PR #18 — feat: ship the earlier status colours as an optional stylesheet

**PR:** https://github.com/Sapien-Technologies/pipa-design-system/pull/18
**Reviewed:** 2026-12-11
**PRD:** docs/prd/completed/2026-12-11-status-previous-export.md
**Verdict:** ⚠️ at review (0 blockers, 2 improvements, 2 nits); all four fixed
**Resolution commits:** `6fc34b2`
**Merged:** —

## Findings and resolutions

### 1. [IMPROVEMENT] status-previous.css:39 — the neutral tone differs in a nested dark scope

- **Issue:** with the theme on the root element all fifteen values match `5698ee6`. In a dark scope nested inside a light page the three neutral values now follow the dark fill, border and ink, where the earlier file inherited the light ones. The redeclaration cannot be dropped.
- **Verdict:** VALID
- **Resolution:** fixed in `6fc34b2`. The file's header, the KB's consumption page and the matrix scenario state the exception and that the file is imported unlayered.

### 2. [IMPROVEMENT] .claude/skills/pipa-design-system-kb/SKILL.md:49 — the KB still said version 0.2.0

- **Verdict:** VALID
- **Resolution:** fixed in `6fc34b2` in `SKILL.md` and the eval question that expected 0.2.0.

### 3. [NIT] tests/test_status_previous.py:46 — a test that cannot fail by itself

- **Verdict:** VALID
- **Resolution:** fixed in `6fc34b2`. The test is removed; the two exact-equality tests already hold the same thing.

### 4. [NIT] docs/validation/matrix.json:815 — the scenario's tests did not cover all it expects

- **Verdict:** VALID
- **Resolution:** fixed in `6fc34b2`. The scenario cites the newer-roles test and the two-blocks test.
