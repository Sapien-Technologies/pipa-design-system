# Explicit themes and deferred adoption

- **Status:** Accepted
- **Decided by:** existing repository rules; theme behavior verified from CSS
- **Date:** 2026-12-05
- **Scope:** token behavior and pipa-web non-adoption guard
- **Source:** `AGENTS.md`, `README.md`, `tokens.css` at `a3ef894`

## Context

[Tokens and themes](../references/tokens-and-themes.md) describes selective dark
remaps. [Release](../references/release.md) preserves the existing adoption hold.

## Decision

Raw colors stay in tokens; evaluate both resolved themes and named utility aliases.
Intentionally unchanged root definitions may inherit. Do not wire this package into
pipa-web until its S21 cutover/retirement gate clears in that owning repo.

## Alternatives and consequences

System preference handling belongs to hosts. Duplicate dark declarations are not
required. Preserving the hold is not proof of live cutover status; this record
attributes no new ruling to Glen.
