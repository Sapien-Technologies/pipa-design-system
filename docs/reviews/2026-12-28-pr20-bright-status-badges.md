# Review Record: PR #20: bright status badges

**PR:** https://github.com/Sapien-Technologies/pipa-design-system/pull/20
**Reviewed:** 2026-12-28 at `4add5cb9`
**PRD:** docs/prd/completed/2026-12-28-bright-status-badges.md
**Verdict:** 1 blocker and 1 improvement at review; both fixed

## Findings and resolutions

### 1. [BLOCKER] tests/browser/badges.spec.ts:55: the dark cases measured the light page

- **Issue:** the gallery follows the browser's light or dark setting once it loads, so the theme in the URL did not hold. CI failed on it, and when the tests passed they had read light colours.
- **Verdict:** VALID
- **Resolution:** the test sets the browser's colour scheme before the page opens and checks the theme at the moment it reads the colours. The dark colours pass on the real styles; a wrong dark colour fails.

### 2. [IMPROVEMENT] tests/browser/badges.spec.ts:42: nothing checked the dot, the small badge's padding or the gap

- **Verdict:** VALID
- **Resolution:** the test measures font size, padding, gap and height for both sizes, and the dot's width, height, shape and colour. Five deliberately wrong styles (dot size, dot colour, small padding, gap, a dark colour) each fail it.

## For Atlas when it adopts this version

Its own `.pill` rule in `board-03.css` and `.kcard .pill` in `board-01.css` set 10.5px and will override the new sizes. `status-previous.css` does not hold back the new default size, the brand tone or the count colours.
