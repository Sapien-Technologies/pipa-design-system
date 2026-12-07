---
prd: docs/prd/completed/2026-12-06-brighter-status-tokens.md
open_questions: docs/prd/audits/2026-12-06-brighter-status-tokens-open-questions.md
predicted: 2026-12-06
---

# Predictions — Brighter semantic status tokens

Independent read-only researcher: `/root/planning_research`. Both predictions applied as assumptions under `/prd-chain`, never human confirmation.

## OQ001 — Which additive names complete existing triplets?
- **Prediction:** Add solid and on-solid roles plus a complete brand family. Keep generic CTA ink unchanged.
- **Confidence:** inferred
- **Evidence:** `tokens.css:133` status triplets; `tokens.css:94` frozen CTA and generic brand ink; `theme-bridge.css:56` aliases; issue #9 specifies roles rather than names.
- **Refutation attempt:** Searched CSS, KB, prior PRDs, reviews, changelog and history; no conflicting solid naming contract found.
- **Application:** PRD Assumptions and FR001. If a consumer needs different naming, add aliases rather than remove established names.

## OQ002 — Can opaque fills meet the candidate contract?
- **Prediction:** Explicit opaque fills and borders are a defensible candidate. Alpha compositing then yields the fill itself on every host background. Test 24 pairs against unrounded 4.5:1.
- **Confidence:** inferred
- **Evidence:** issue #9 does not mandate translucency; `tokens.css:253` uses an opaque tint; README allows semantic palette changes; Accepted decisions 0001 and 0002 retain host ownership and theme/adoption holds.
- **Refutation attempt:** Existing glass styling favors translucency but no immutable alpha contract was found. Numerical contrast proves neither brightness preference nor contextual acceptance.
- **Application:** PRD Assumptions, FR002 and Atlas-owned visual gate. If rejected in context, adjust fills here and rerun contrast before adoption.

## Dependent corrections

Update the positive-border inheritance assertion and current Q10 evaluation expectation, preserving dated evaluation results. Replace the old current blanket CSS-byte-parity scenario with contract checks for this intentional token change. Update KB references that claim no contrast runner exists.
