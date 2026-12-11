# pipa-design-system

Canonical pipa tokens and shared React UI. CSS imports keep their existing paths;
React consumers use the typed ESM root and shared stylesheet.

Implementation references and decisions: [repository knowledge base](.claude/skills/pipa-design-system-kb/SKILL.md). This README remains the consumption contract.

| File | What it is |
|---|---|
| Root JavaScript export | Shared React primitives, curated Lucide icons, theme tools and presence hook, built with TypeScript. Product names, marks, router and business behavior come from consumers. |
| `styles.css` | Tailwind v4, tokens, bridge, shell, orb and motion styles; scans installed JavaScript for package utility classes. Global shell/reset styles are opt-in through this import. |
| `tokens.css` | The two-tier token system: Tier-1 raw values and Tier-2 semantic tokens: the complete light palette on `:root` plus the dark remap, which activates via `[data-theme="dark"]` on the root element — there is **no** `prefers-color-scheme` media query in this file. Consumers own theme switching: set `data-theme` from a theme controller (pipa-web's `ThemeProvider` pattern — system preference resolved in JS, no-flash init) or ship light-only. The **only** place raw color values live. |
| `theme-bridge.css` | The Tailwind v4 `@theme inline` bridge: the commonly-consumed Tier-2 **color** tokens exposed as token-named utilities (`bg-surface-card`, `text-ink-strong`, `border-border-subtle`, …) emitting `var(--…)` at use-point so utilities follow theme switching. Not every color token is bridged (e.g. the `--overlay-*`, `--hero-*`, `--dark-*`, `--btn-dark-*` families) — consume unbridged tokens as `var(--token)` or the arbitrary form `bg-(--token)`. Shadows and fonts are deliberately not bridged (their names live in Tailwind's own `--shadow-*` / `--font-*` namespaces); consume those as `var(--shadow-card)` or `shadow-(--shadow-card)`. |
| `status-previous.css` | Optional. The status tint, border and ink values from before the brighter palette, for a consumer whose approval of the brighter colours is still open. Import it after the tokens; remove it when that approval lands. |

Tokens were extracted from pipa-web; shared React source comes from atlas-web's
design package. Original prototype paths in source comments refer to that consumer.
Source provenance and package boundaries are in the repository KB.

## Install (git dependency — no registry)

```bash
npm install github:Sapien-Technologies/pipa-design-system
```

Pin a ref for reproducible installs once you depend on a specific state:

```bash
npm install github:Sapien-Technologies/pipa-design-system#<commit-or-tag>
```

## Wiring (Tailwind v4 consumer)

Import order matters — Tailwind first, tokens before the bridge:

```css
/* app/globals.css */
@import 'tailwindcss';
@import 'pipa-design-system/tokens.css';
@import 'pipa-design-system/theme-bridge.css';
```

Non-Tailwind consumers import `tokens.css` alone and reference tokens with `var(--…)`.

## React consumption

Use React 19 and React DOM 19 peers and Node 20.19 or newer (development: Node 24).
Git installation runs `prepare` to build ESM and declarations. Native `require(esm)`
is supported on the declared Node floor; no CommonJS build is shipped.

```css
@import 'pipa-design-system/styles.css';
```

This includes Tailwind and the tokens; do not repeat the three CSS imports above.
Consumers provide fonts, router links and product branding:

```tsx
'use client';

import { OrbButton, Rail, ThemeProvider } from 'pipa-design-system';

export const Shell = () => (
  <ThemeProvider storageKey="example-theme">
    <Rail brand={<span>Example</span>} collapsed={false} onToggle={() => {}}>
      <OrbButton label="Ask Example" />
    </Rail>
  </ThemeProvider>
);
```

Inline `createThemeInitScript({ theme: 'example-theme', rail: 'example-rail' })`
before first paint using the consumer's CSP nonce/hash. The provider uses that
same theme key; the consumer's rail persistence uses the same rail key. Defaults
are `pipa-theme`/`pipa-rail`. Existing consumers preserve their own storage keys.

Run `npm ci`, `npm run check`, and the package/browser checks documented in the KB.

## Rules

- **Colors come from tokens only.** Consumers never hardcode color values; a missing token is a change request here, not a local hex.
- **Changes land here first.** Edit token values or add Tier-2 tokens in this repo (a new color token needs a matching `theme-bridge.css` line to get a named utility, or consumers use the arbitrary form `bg-(--token)` which needs none). Consumers then upgrade by bumping the git ref.
- **Both themes always.** Evaluate every new token in light and dark. Add a dark remap when needed; without one the root declaration deliberately inherits, including any variable references it contains.

## pipa-web adoption is deliberately deferred

`pipa-web` remains on its local copies (`styles/tokens.css`, `app/globals.css`) until the S21 AWS cutover and legacy retirement complete — its token gates, inline-style ratchet, and check scripts point at local paths, and that repo must stay boring through the cutover QA gate. Until then, changes made here that pipa-web also needs must be mirrored into pipa-web by hand (expected to be rare). After S21, pipa-web adopts this package as a standalone chore and its local copies are deleted. Do not wire this package into pipa-web before that.

Inspected consumer: atlas-web currently uses the CSS package at an older Git pin.
Its React adoption is a separate follow-on change after this package merges.
