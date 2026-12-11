# Review Record: PR #16 — feat: make this package the shared React UI source

**PR:** https://github.com/Sapien-Technologies/pipa-design-system/pull/16
**Reviewed:** 2026-12-11
**PRD:** docs/prd/completed/2026-12-07-shared-ui-components.md
**Verdict:** ❌ at review (1 blocker, 4 improvements, 5 nits); the blocker and seven others are fixed, two are deferred to issue 17
**Resolution commits:** `6e6c6b6`
**Merged:** —

## Findings and resolutions

### 1. [BLOCKER] tests/browser/parity.spec.ts:16 — the four 1440-wide screenshot pairs fail on the hosted runner

- **Issue:** the required `check` job was red on head `3ae9f23`: the wide light and dark pairs, rail expanded and collapsed, were not byte-equal on Linux, and the comparison kept neither picture. The pairs passed on macOS.
- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. The pointer starts over the rail, whose handle shows on hover; the test now parks it on the page's far edge and waits for fonts and one frame before each picture, and attaches both pictures on a mismatch. The hosted run on `6e6c6b6` passes (run 48800631159). The cause is inferred from the fix working, since the failing run kept no picture.

### 2. [IMPROVEMENT] .github/workflows/check.yml:29 — no artifact on failure

- **Issue:** `test-results/` was lost with the runner.
- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. On failure the job uploads `test-results` and keeps it 3 days.

### 3. [IMPROVEMENT] .github/workflows/check.yml:11 — no `permissions` block

- **Issue:** the job ran third-party install scripts with the repo's default write token on same-repo pull requests and pushes.
- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. The workflow's token has read-only contents.

### 4. [IMPROVEMENT] .claude/skills/pipa-design-system-kb/references/release.md:26 — the KB names a ten-minute limit and omits the Git install step

- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6` on the release and consumption pages.

### 5. [IMPROVEMENT] src/contexts/ThemeControl.tsx:15 — `themeStatus` is a pure function in a client module

- **Issue:** a Server Component cannot call it. Inherited from the original, now public.
- **Verdict:** OUT-OF-SCOPE
- **Resolution:** deferred to issue 17. This pull request moves the code without changing its module boundaries; the first consumer calls it from a client component.

### 6. [NIT] src/components/ui/SegmentedControl.tsx:26 — an event handler with no client directive

- **Issue:** it cannot render directly from a Server Component.
- **Verdict:** OUT-OF-SCOPE
- **Resolution:** deferred to issue 17, with finding 5. Unchanged from the original.

### 7. [NIT] src/components/ui/OrbButton.tsx:10 — decision numbers that belong to another repo's KB

- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. The four comments say the number is the first consumer's KB decision.

### 8. [NIT] tests/exports.test.ts:14 — the title claims more than the test checks

- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. The title no longer says "and nothing else".

### 9. [NIT] tsconfig.json:9 — the build info file ships inside `dist`

- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. It is written under `node_modules/.cache`.

### 10. [NIT] .claude/skills/pipa-design-system-kb/decisions/0005 line 34 — still calls the React exports planned

- **Verdict:** VALID
- **Resolution:** fixed in `6e6c6b6`. The sentence says they were planned when the record was written and are built by this pull request.

## Deferred follow-ups

- Issue 17: let a Server Component use `themeStatus` and `SegmentedControl` (findings 5 and 6).
