---
prd: docs/prd/completed/2026-12-07-shared-ui-components.md
audited: 2026-12-07
status: resolved
---

# Open Questions — Shared UI components

Predictions: [research](2026-12-07-shared-ui-components-predictions.md)

## OQ001 — How should consumers configure brand text and stored preferences?
- **Category:** integration
- **State:** folded (inferred working assumption; see predictions)
- **Spawned by:** theme and orb requirements
- **Why unverifiable:** existing components import the product's brand package;
  a cross-product API does not yet exist. Investigate compatible defaults,
  preserving Atlas storage keys without embedding its name in shared source.

## OQ002 — What visual proof belongs here before the separate adoption chain?
- **Category:** sequencing
- **State:** folded (inferred working assumption; see predictions)
- **Spawned by:** visual equivalence acceptance
- **Why unverifiable:** consumer adoption is explicitly separate; exact packaging
  of portable source fixtures needs independent research. Do not claim full
  atlas-web app screenshots passed from a primitive gallery comparison.

## OQ003 — How should Git consumers obtain built ESM and declarations?
- **Category:** feasibility
- **State:** folded (inferred working assumption; see predictions)
- **Spawned by:** package compatibility requirement
- **Why unverifiable:** current package is CSS only; assess tsc output, use-client
  directives, peers, Git prepare and CSS export compatibility against source.
