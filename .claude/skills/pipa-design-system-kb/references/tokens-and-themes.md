# Tokens and themes

Sources: `tokens.css`, `theme-bridge.css`. See [consumption](consumption.md) for
imports and [components](components.md) for ownership.

## Two tiers

`:root` defines font stacks, Tier-1 `--pipa-*` palette primitives and Tier-2 semantic
properties. Consumers use semantics for surface, ink, border, fill, status, shadow
and control treatments. Not all properties are colors: backgrounds may be gradients
and shadows are shadow lists. Font declarations do not load font assets.

Positive, warning, negative, info and neutral status families have tint, border and
ink roles; teal/violet roles also exist. StatusChip and SentimentBadge in comments
name upstream uses, not components exported here.

## Explicit theme switching

`[data-theme="dark"]` remaps selected properties. There is no automatic system
preference media query. The host chooses the root attribute and owns preference
resolution/no-flash initialization. Removing the attribute restores root behavior.

Absent overrides retain root declarations. `--ink-on-brand` and `--page-bg-dark`
remain stable deliberately. An inherited variable alias can still change computed
value when its target remaps. Status inks brighten in dark while some status borders
inherit. Evaluate both resolved themes for every change, without inventing duplicate
dark declarations for intentionally unchanged values. README's stronger wording is
a consideration requirement; the CSS is selective, not a complete second palette.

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
extraction provenance, not runnable commands. No local components, theme manager,
contrast runner or token checker exists. This branch has no `--orb-*` declarations;
open PR #4 contains separate token implementation work.
