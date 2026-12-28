# Audit: Bright status badges and the warning menu count

**PRD:** `docs/prd/completed/2026-12-28-bright-status-badges.md`
**Audited:** 2026-12-28, by the session that wrote the plan. No separate researcher ran: every claim was read
directly from code or a recorded approval, and the pull request gets an independent review.

## Claims checked

| Claim | Result | Evidence |
|---|---|---|
| The badge accepted only a tone and children | Verified | `src/components/ui/Pill.tsx` at `main` |
| The brand tone used the button purple; the count was ink and white | Verified | `src/styles/shell.css` at `main`, `.pill-brand` and `.rail-item .count` |
| All six families have solid and on-solid in both themes | Verified | `tokens.css`; `tests/test_status_tokens.py` checks 24 pairs |
| Glen approved the design | Verified | atlas-web design gate 418 and decision 0133, 2026-12-24 |
| Sizes, gap, padding and dot | Verified | atlas-web `docs/design-system/generators/web/status_colors.py` on `feat/bright-status-colors` |
| Nothing changes for a consumer until it moves its pin | Verified for atlas-web | `apps/web/package.json` pins an exact commit |

## Open questions, settled as assumptions

- **OQ001: prop names.** `fill`, `size` and `dot`. The issue leaves the spelling to this plan. If wrong: a rename before Atlas adopts it.
- **OQ002: default size.** The approved drawing shows every default badge at 12px, so the default moves from 11.5px. If wrong: one line in `shell.css`.
- **OQ003: small badge height.** The drawing changes only font size and padding, so a small badge keeps the 22px height.
