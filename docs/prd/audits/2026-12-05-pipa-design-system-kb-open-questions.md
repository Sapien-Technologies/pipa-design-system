---
prd: docs/prd/completed/2026-12-05-pipa-design-system-kb.md
audited: 2026-12-05
status: resolved
---

# Open Questions — pipa-design-system knowledge base

PRD: [knowledge base](../completed/2026-12-05-pipa-design-system-kb.md). Predictions: [research](2026-12-05-pipa-design-system-kb-predictions.md).

## OQ001 — Which consumers demonstrably import the package?
- **Category:** integration
- **State:** folded
- **Spawned by:** consumer inventory acceptance.
- **Why unverifiable:** README's historical consumer list differs from the dispatch's examples. Inspect atlas-web and pipa-react-mfe manifests/imports; do not extrapolate live deployment.

## OQ002 — Do CSS comments promise components, complete bridging or per-token dark overrides here?
- **Category:** scope
- **State:** folded
- **Spawned by:** token/component documentation acceptance.
- **Why unverifiable:** comments name upstream components and scripts; README says both themes always while CSS selectively remaps. Verify what the package actually exports and inherits.
