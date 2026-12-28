# Tokens and themes

Sources: `tokens.css`, `theme-bridge.css`. See [consumption](consumption.md) for
imports and [components](components.md) for ownership.

## Two tiers

`:root` defines font stacks, Tier-1 `--pipa-*` palette primitives and Tier-2 semantic
properties. Consumers use semantics for surface, ink, border, fill, status, shadow
and control treatments. Not all properties are colors: backgrounds may be gradients
and shadows are shadow lists. Font declarations do not load font assets.

Positive, negative, warning, info, neutral and brand status families each expose
`--status-<family>-tint`, `-border`, `-ink`, `-solid` and `-on-solid`.
Pair ink with tint for soft badges; pair on-solid with solid for filled badges.
`Pill` does this for all six tones, brand included. The rail count reads `--rail-badge-bg` and
`--rail-badge-ink`, declared in `src/styles/shell.css` as the warning solid pair; a consumer may
override those two roles.
All thirty names have inline bridge aliases. Teal/violet legacy roles remain
separate. StatusChip and SentimentBadge are upstream uses, not exported components.

The candidate uses opaque colored soft fills and borders, with distinct accents
for each family. It intentionally changes the existing triplets' appearance at
an upgraded pin; labels and tone meanings stay stable. Pinned consumers keep
their prior colors until they upgrade. Generic `--ink-on-brand` and frozen brand
primitives remain CTA roles; they are not the brand badge pairing.

`python3 tests/test_status_tokens.py` checks 24 text pairs at normal-text 4.5:1,
including 11–12px labels. `--report` emits unrounded ratios from actual CSS using
WCAG sRGB luminance (0.04045 breakpoint) and alpha compositing. Opaque backgrounds
produce the same composited fill over every host surface. Do not apply opacity,
filters or substitute ink and assume the recorded ratios still apply. Evidence
and immutable candidate coordinates belong in `docs/validation/audits/`.
Contrast is numerical evidence, not Atlas design approval: Atlas must render
before/after contextual frames and obtain approval before adopting on dev.

## Explicit theme switching

`[data-theme="dark"]` remaps selected properties. There is no automatic system
preference media query. The host chooses the root attribute and owns preference
resolution/no-flash initialization. Removing the attribute restores root behavior.

Absent overrides retain root declarations. `--ink-on-brand` and `--page-bg-dark`
remain stable deliberately. An inherited variable alias can still change computed
value when its target remaps. All six status families explicitly remap every role,
including their borders. Evaluate both resolved themes for every change, without inventing duplicate
dark declarations for intentionally unchanged values. README's both-theme rule
requires correct resolved behavior; the CSS supplies selective overrides.

## Tailwind bridge

`@theme inline` maps `--color-<name>` to `var(--<name>)`, resolving at use time.
Examples: `bg-surface-card`, `text-ink-strong`, `border-border-subtle`.
The aliases cover a subset despite the opening "every" comment. Overlay, hero-ink,
dark-tier and dark-button families include unbridged properties. Use `var(--token)`
or `bg-(--token)` when no named utility exists. Shadows/fonts are not color aliases:
use their CSS property or an arbitrary utility such as `shadow-(--shadow-card)`.

Some existing surface aliases contain gradients. Use background-image semantics
where needed rather than assuming every alias is a valid background-color.

## Limits and lineage

Comments cite pipa-web paths and gates absent from this package. They preserve
extraction provenance, not runnable commands. No local components or theme manager
exists. Status checks live in `tests/test_status_tokens.py`; the browser fixture
`tests/status-theme-check.js` checks 90 computed styles across light/dark/reset.
This branch has no `--orb-*` declarations;
open PR #4 contains separate token implementation work.
