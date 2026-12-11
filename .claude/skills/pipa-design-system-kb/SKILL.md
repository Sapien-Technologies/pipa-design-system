---
name: pipa-design-system-kb
description: >-
  pipa-design-system shared React primitives, themes, motion, typed ESM, CSS exports,
  consumers and release contract. Read before changing this repository or opening
  its PRs; update the owning references with the same change.
---

# pipa-design-system knowledge base

This private Git dependency ships tokens, a Tailwind v4 bridge and shared React
primitives, styles, motion and theme tools. Consumers own product composition,
branding, bundling and CSP. `README.md` remains
the authoritative consumption contract. This repo-owned KB follows the explicit
bootstrap dispatch; the older Skills KB and PR #4 remain separate, unmodified work.

Load this file by its exact checkout path, `.claude/skills/pipa-design-system-kb/SKILL.md`.
The installed global skill has the same short name; invoking that alias alone may
load the older Skills router. Sealed evaluations do not establish workspace selection.

## Route by topic

| Question | Read |
|---|---|
| Tiers, statuses, dark inheritance and bridge coverage | [Tokens and themes](references/tokens-and-themes.md) |
| Installation, exports, import order and checks | [Consumption](references/consumption.md) |
| Libraries and absent toolchain | [Dependencies](references/dependencies.md) |
| Source lineage and inspected consumers | [Connections](references/connections.md) |
| Roles, identities and surfaces | [Access](references/access.md) |
| Component and motion ownership | [Components](references/components.md) |
| Release, rollback and adoption holds | [Release](references/release.md) |
| Existing package constraints | [Decisions](decisions/README.md) |

## Standing rules

1. Raw color definitions belong in `tokens.css`; consumers use semantic properties.
2. Evaluate both themes. A missing dark override inherits the root declaration;
   evaluate variable aliases too rather than requiring duplicate declarations.
3. Named Tailwind color utilities need bridge aliases. Direct variables and
   arbitrary utilities need none. Fonts and shadows are not color aliases.
4. Preserve README's pipa-web S21 non-adoption hold until the owning repo clears it.
   This KB does not establish the live cutover status.
5. Changes land here first; consumers upgrade pinned refs separately. Shared
   primitives belong here; product-specific composites and marks stay in consumers.
6. Use reviewed PRs and push every commit. Policy is not proof of automated checks.

## Key identifiers

- Manifest: `package.json`, private version `0.2.0`, license `UNLICENSED`.
- Exports: root React ESM/types, `styles.css`, `tokens.css`, `theme-bridge.css`, and the optional `status-previous.css` (the status colours before the brighter palette; see [consumption](references/consumption.md)).
- Dark selector: `[data-theme="dark"]`; no system preference media query.
- Checks: `npm run check`, `npm pack --dry-run`, `git diff --check`.
- KB contract checks: `python3 tests/test_kb_contract.py` (standard library only).
- Status contract/contrast: `python3 tests/test_status_tokens.py`; `--report` emits 24 pair measurements. Browser theme fixture: `tests/status-theme-check.js`.
- Plans: `docs/prd/INDEX.md`; history: `docs/changelog/` and `docs/reviews/`.
- Runtime HTTP services, ports, credentials, databases and scheduled jobs: none.
- Browser fixtures and packed-consumer smoke test are development tools, not hosted services.

## Keeping this KB current

Before a PR run `/kb update` against the real diff. Check removals as well as
additions; land references with code and distinguish plans from observed behavior.
Run KB lint and the endpoint/dependency inventories. Source paths are relative to
this checkout. Consumer observations are source inspections, not deployment proof.
