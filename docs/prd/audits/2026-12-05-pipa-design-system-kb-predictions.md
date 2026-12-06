---
prd: docs/prd/completed/2026-12-05-pipa-design-system-kb.md
open_questions: docs/prd/audits/2026-12-05-pipa-design-system-kb-open-questions.md
predicted: 2026-12-05
---

# Predictions — pipa-design-system knowledge base

PRD: [knowledge base](../completed/2026-12-05-pipa-design-system-kb.md).
Questions: [audit](2026-12-05-pipa-design-system-kb-open-questions.md).
Researcher: independent read-only `prd_research`; no file edits or external posts.

## OQ001 — Which consumers demonstrably import the package?
- **Prediction:** atlas-web pins `5698ee6` in root/design manifests and imports both CSS exports after Tailwind. The inspected MFE has no direct dependency/import; it maintains local mirrors. Live adoption remains unverified.
- **Confidence:** verified
- **Evidence:** atlas-web `package.json:85`, `packages/design/package.json:18`, `packages/design/src/styles/index.css:4`; pipa-react-mfe `app/globals.css:41` and manifest. Revisions: atlas-web `9d7418581300cd31cd0206f2a31176fc6691beeb`, MFE `0efe36cc2220077bc498941d77b52546bbd7e6a8`.
- **Refutation attempt:** Searched MFE manifests, lockfile and application sources for package/bridge imports, finding none. Historical README list is not deployment evidence.
- **Applied:** connections reference labels verified adoption versus lineage and historical plans; folded directly from inspected facts.

## OQ002 — Do comments promise components, complete bridging or full dark overrides?
- **Prediction:** no components, theme controller, build/check scripts exist. Dark remaps are selective; inherited aliases may resolve via changed targets. Bridge is a subset; comments preserve extraction lineage.
- **Confidence:** verified
- **Evidence:** `package.json:8`, `tokens.css:6`, `tokens.css:344`, `tokens.css:137`, `tokens.css:405`, overlays at `tokens.css:289`, `theme-bridge.css:3`, `README.md:8` and prior review record.
- **Refutation attempt:** Inspected full manifest, tracked file list and full dark block. README's mandatory-duplicate interpretation contradicts source and agent instructions. The bridge header overstates coverage.
- **Applied:** token/component references distinguish resolved theme coverage and actual exports; source comments remain untouched.

## Audit summary

Six claim groups checked: package shape, theme mechanism, bridge coverage, ownership constraints, consumer evidence, release boundary. Four verified, two delegated then verified/folded by research. No uncertainty remains as an unmarked implementation fact. Documentation scope matches #2 and the dispatch; evaluation savings are measured, never promised.

Additional authoritative historical evidence: Glen's [issue comment](https://github.com/Sapien-Technologies/pipa-design-system/issues/2#issuecomment-6566015372) identifies the Skills router as canonical and PR #4 as pointer work. This is acknowledged, not rewritten as an agent inference. The current dispatch specifically requests repo-owned documentation; the unilateral scope interpretation is recorded in the ledger and PR for review, not attributed to a new Glen ruling.
