# [COMPLETE] PRD: Brighter semantic status tokens

**Status:** Complete
**Review record:** docs/reviews/2026-12-06-pr10-brighter-status-tokens.md
**Review record:** docs/reviews/2026-12-07-pr13-brighter-status-release.md (release record)
**Active phase:** — (shipped)
**Shipped:** 2026-12-06
**Last transition:** 2026-12-06 (Completed and archived)
**Ticket:** [pipa-design-system #9](https://github.com/Sapien-Technologies/pipa-design-system/issues/9)
**Audit:** [Open questions](../audits/2026-12-06-brighter-status-tokens-open-questions.md)

## Overview

Provide an independently consumable brighter badge palette candidate for Atlas. Users need to scan status clearly at 11–12px in both themes. Package maintainers deliver reusable semantic colors and measured contrast; Atlas owns contextual frames, shared primitives and Glen's design sign-off.

## Context Pack

1. Issue #9: six families, soft and solid treatments, 4.5:1 text contrast and immutable candidate.
2. [Atlas brief](https://github.com/Sapien-Technologies/atlas-web/blob/feat/bright-status-colors/docs/screens/audits/2026-12-05-status-colors-brief.md): no replacement palette approved; owner package precedes frames.
3. `README.md`: static CSS exports, explicit theme control and deferred pipa-web adoption.
4. `AGENTS.md`: raw colors only in tokens and bridge aliases for named utilities.
5. `.claude/skills/pipa-design-system-kb/SKILL.md`: package owns colors, hosts own UI.
6. `.claude/skills/pipa-design-system-kb/decisions/0001-css-package-boundary.md`: Accepted at `9452279`, CSS-only boundary; existing contract, no expansion authority.
7. `.claude/skills/pipa-design-system-kb/decisions/0002-theme-and-adoption-contract.md`: Accepted at `9452279`, explicit dark remap and pipa-web hold, no supersession found.
8. `tokens.css`: existing positive, warning, negative, info and neutral tint/border/ink; no six-family solid contract.
9. `theme-bridge.css`: existing status triplets use inline variable aliases.
10. `package.json`: two CSS exports; no runtime dependencies or build/test scripts.
11. `.claude/skills/pipa-design-system-kb/references/release.md`: no environments, consumers pin separately.
12. `docs/validation/matrix.json`: inherited KB regression coverage; its byte-parity expectation applies to the original KB bootstrap, not an approved token change.

## Goals and Non-Goals

Ship six hue-consistent families with solid accent, visible soft tint, crisp border, soft ink and solid ink. Preserve names, meanings, exports and unrelated primitives. No components, consumer changes, automatic adoption, production deployment or design approval. Do not darken the frozen brand primitive or change CTA ink to accommodate badges.

## Assumptions and Constraints

- Candidate naming: `--status-<positive|negative|warning|info|neutral|brand>-<tint|border|ink|solid|on-solid>` (OQ001). Existing triplet names retain roles.
- Use opaque soft fills and borders to make compositing independent of arbitrary host surfaces; every theme is explicit for all six families (OQ002).
- Hue brightness is a candidate judgment, not measured design acceptance. Use saturated accents and stronger colored fills; Atlas compares before/after.
- Other pinned consumers retain their old palette until they upgrade; existing triplet adopters see changed colors at an upgraded pin, never new required names.

## Functional Requirements

| ID | Description | Status | User story | Expected outcome |
|---|---|---|---|---|
| FR001 | Complete six semantic families | ✅ | As an Atlas maintainer I reuse status roles | Thirty names resolve in light and dark; existing semantic roles preserved |
| FR002 | Readable soft and solid badges | ✅ | As a user I read small badge labels | Soft ink/tint and on-solid/solid each meet unrounded 4.5:1 in both themes; compositing and method recorded |
| FR003 | Preserve package and theme contract | ✅ | As a consumer I upgrade deliberately | Bridge aliases resolve at use time, exports and adoption hold remain, unrelated declarations unchanged |
| FR004 | Publish reviewable candidate evidence | ✅ | As an Atlas designer I build contextual frames | Immutable pushed SHA, token inventory, contrast results and owning KB explain usage and consumer impact; no sign-off claimed |

## Edge Cases and Failure Scenarios

Dark attribute removal restores light. Bright accent text requires its paired solid ink, never generic white. Opaque fills avoid unknown-alpha stacking; alias cycles, missing tokens, malformed colors and rounded contrast passes must fail verification. No runtime network, auth, user input or motion exists in this package.

## Test plan

`tests/test_status_tokens.py`: `test_complete_families_and_bridge`, `test_soft_and_solid_contrast`, `test_unrelated_contract_preserved`, `test_color_parser_rejects_invalid_input`. Parse actual CSS, resolve aliases, composite alpha, calculate WCAG relative luminance with the 0.04045 sRGB breakpoint; assert unrounded ratio. Generate a deterministic per-theme evidence table and fail on any pair below 4.5.

`tests/test_kb_contract.py` remains the regression suite. Run `npm pack --dry-run`, `git diff --check`, KB lint and inventories. No HTTP services or screens are changed, so service/browser tests do not apply; Atlas must render contextual frames before adoption.

## Delivery phases

1. Implement palette, aliases and meaningful contrast/contract tests; run local checks and update KB/changelog.
2. Publish deterministic evidence and candidate SHA, update matrix, complete review and validation; hand off without merging.

## Rollout and Rollback

No hosted environments. Publish a pushed Git candidate; consumers upgrade separately after their gates. Revert through a reviewed PR or restore prior consumer pin. Never rewrite consumed refs. **Release approval:** none needed, nothing deploys.

## Open Questions

OQ001 and OQ002 are implementation assumptions delegated to independent audit predictions, applied under the joined planning policy. No unknown product scope blocks this package candidate. The exact replacement palette remains unapproved until Atlas's design gate.

## Implementation plan and review focus

Small CSS/docs scope, two phases, self-confirmed by the outer auto chain. Implement directly; independent reviewers cover planning, validation gaps and the final PR. No implementation agents.

- [x] Write failing family and contrast tests; baseline lacked solid roles and explicit borders.
- [x] Update only six status families in `tokens.css`; add fifteen inline bridge aliases.
- [x] Run Python suites, computed-style light/dark/reset, package dry-run and KB checks.
- [x] Address gap review: preserve distinct tones/borders; exercise real CSS cascade rather than claim parsed declarations prove it.
- [x] Bind immutable pushed candidate to measured CSS hashes; independently read it back.
- [x] Record 24 unrounded ratios and candidate usage, update matrix.
- [x] Complete independent PR review; one audit metadata nit fixed in `4a62e29`. Final validation is the chain's next step.

Review focus: wrong solid ink, opaque fill assumptions, dark attribute removal, existing consumer triplets and frozen brand primitives. Tests cover each; subjective visual approval remains Atlas-owned.

## Completion Checklist

- [x] Context and clarification grounded in issue and KB
- [x] Scope, edge cases, rollback and test plan defined
- [x] Audit predictions applied as inferred working assumptions; see sibling predictions
- [x] All requirements complete
- [x] KB and contrast evidence updated
