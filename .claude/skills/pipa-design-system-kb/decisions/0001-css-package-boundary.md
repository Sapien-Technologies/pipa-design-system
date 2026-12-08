# CSS package boundary

- **Status:** Superseded by [0005](0005-shared-react-primitives-belong-in-pipa-design-system.md) for the CSS-only boundary; existing CSS paths remain supported.
- **Decided by:** inferred from code and existing README contract
- **Date:** 2026-12-05
- **Scope:** package exports and consumer ownership
- **Source:** `package.json`, `README.md` at `a3ef894`

## Context

[Consumption](../references/consumption.md) describes two CSS exports without
scripts, framework dependencies or a JavaScript component entry point.

## Decision

Preserve the CSS-only boundary. Hosts implement components, load fonts, process the
bridge and manage theme state. Change tokens here, then upgrade consumer Git refs.

## Alternatives and consequences

A bundled framework/component library is outside this inspected contract. No
registry publish or automatic consumer upgrade follows from version text. This
record infers the existing boundary; it does not approve future expansion.
