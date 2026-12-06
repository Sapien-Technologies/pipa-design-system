# CLAUDE.md — pipa-design-system

`README.md` is the single source of truth for this repo (consumption contract, change process, the pipa-web non-adoption guard). Read it before any change.

Read the [owning KB](.claude/skills/pipa-design-system-kb/SKILL.md) by this exact checkout path for implementation references and decisions; the installed global skill of the same name is older. Update the owning KB with changes.

Hard rules:
- `tokens.css` is the only home of raw color values. Every new token must be considered for the dark remap — an unremapped token deliberately renders identically in both themes (the production semantics).
- A new Tier-2 color token needs a matching `theme-bridge.css` line (or consumers use `bg-(--token)`).
- Do NOT wire this package into pipa-web before the S21 cutover completes — its gates point at local copies.
- Changes merge via PR (`/pr-creation` + `/pr-review-cycle`); push-on-commit applies.
