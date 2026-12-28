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

| Component | Enter | Leave | Reduced motion | Input |
|---|---|---|---|---|
| backdrop | Named fade | Named fade-out | No animation | Closing pointer events disabled |
| panel | Named slide; sheet on phone | Named slide-out | No animation | Consumer releases focus and keyboard input |
| rise | Named rise/fade | Named rise-out | No animation | Consumer restores focus immediately |

## Components

| Component | Kind | Motion | Input | Reduced motion |
|---|---|---|---|---|
| Button, IconButton | primitive | Static; no package transition | Native disabled/busy semantics; synchronous caller handler | Static |
| OrbButton | primitive | Hover scale uses motion-fade/ease-linear | Consumer label supplies aria-label/title; synchronous handler | No scale/transition |
| Rail, RailItem, RailToggle | primitive | Width uses motion-layout | Consumer brand/collapsed state; click calls handler; accessible count retains total beyond visual 99+ | No resize transition |
| NavLink, BottomNav/Item | primitive | No enter/leave animation | Injected router link or native anchor; active aria-current; no requests | Static |
| TopBar, GlassCard, Eyebrow | primitive | No enter/leave animation | Static composition | Static |
| Pill, Banner, EmptyState | primitive | No enter/leave animation | Pill: six tones, `fill` soft/solid, `size` sm/md (11/12px), optional decorative `dot`, icons as children, intrinsic width. Banner/EmptyState: status/alert roles; consumer actions | Static |
| SegmentedControl | primitive | Static; no package transition | Immediate onChange; consumer value determines aria-pressed | Static |
| Skeleton, LoadingSkeleton/TableRow | primitive | Named shimmer | No input; shapes and screen-reader-only status | Shimmer stopped |
| Tooltip | primitive | Named hint delay/fade in collapsed rail context | Adds data-tip to focusable child; collapsed rail CSS handles fine-pointer hover and keyboard focus | No transition in rail |
| ThemeProvider, ThemeControl/Status | primitive | No animation | Immediate selection, custom key, blocked storage fallback, OS/cross-tab updates including clear | Static |

`createThemeInitScript({theme, rail})` runs before first paint and uses the same
theme key as ThemeProvider. Defaults are `pipa-theme` and `pipa-rail`. Its returned
string escapes HTML script terminators and Unicode separators. Consumers own
nonce/hash policy and must keep keys stable. No product brand provider or logo is
shipped. The [extraction decision](../decisions/0005-shared-react-primitives-belong-in-pipa-design-system.md)
does not authorize consumer adoption or clear the pipa-web hold.

Tooltip only adds the attribute. The bundled tooltip selector is scoped to the
collapsed rail and rail toggle; a tooltip on an arbitrary child outside that
context needs consumer styling. No generic popup or focus trap is implied.
