# Shared React components

Sources: `src/index.ts`, `src/components/ui/`, `src/contexts/`,
`src/lib/hooks/usePresence.ts` and `src/styles/`. Primitives were extracted from
atlas-web `f23c2f9b6f5af796cd038e64bfbf4cfbcce94297`. Source comments name
the consumer's original prototype paths; bounded fixtures live under `tests/fixtures/`.

## Motion values

`src/styles/motion.css` owns named durations and easing; `--motion-leave` and
`MOTION_LEAVE_MS` are 160ms, with a test holding them together. `shell.css` and
`orb.css` consume these names. No raw colors are defined outside `tokens.css`.

## Overlays

`usePresence` retains the closing value for the named leave time, handles reopening
and removes it immediately under reduced motion. Consumers set `data-motion` to
backdrop, panel or rise and `data-state="closing"` for leave. CSS removes pointer
input while closing. Consumers own inertness, keyboard/focus release and restoring
focus at leave start; the hook does not implement an overlay or focus trap.

## Components

| Kind | Motion and input response | Reduced motion |
|---|---|---|
| Button, IconButton | Native button semantics, disabled and busy attributes; synchronous caller handler; named feedback transitions | No transition |
| OrbButton | Required consumer label supplies aria-label/title; hover scale uses motion-fade/ease-linear; synchronous handler | No scale/transition |
| Rail, RailItem, RailToggle | Consumer brand slot and collapsed state; handler runs at click; width uses motion-layout; count caps visually at 99+ while preserving total in accessible name | No resize transition |
| NavLink, BottomNav/Item | Injected router link or native anchor, active aria-current, no package network calls | No enter/leave animation |
| TopBar, GlassCard, Eyebrow | Semantic/static composition, no enter/leave animation | Static |
| Pill, Banner, EmptyState | Token-based states, intrinsic badge width, status/alert roles; consumer supplies actions | Static |
| SegmentedControl | Immediate onChange; consumer supplies selected value; aria-pressed follows it | No transition |
| Skeleton, LoadingSkeleton/TableRow | Shape classes, status text for screen readers, named shimmer; no input | Shimmer stopped |
| Tooltip | data-tip on one focusable child; named hint delay/fade, fine-pointer hover and keyboard focus, no touch-hover rule | No transition |
| ThemeProvider, ThemeControl/Status | System/light/dark, custom storageKey, blocked-storage fallback, OS and cross-tab updates including clear; selection changes immediately | No animation |

`createThemeInitScript({theme, rail})` runs before first paint and uses the same
theme key as ThemeProvider. Defaults are `pipa-theme` and `pipa-rail`. Its returned
string escapes HTML script terminators and Unicode separators. Consumers own
nonce/hash policy and must keep keys stable. No product brand provider or logo is
shipped. The [extraction decision](../decisions/0005-shared-react-primitives-belong-in-pipa-design-system.md)
does not authorize consumer adoption or clear the pipa-web hold.
