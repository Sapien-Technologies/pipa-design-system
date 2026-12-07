# Consumption

Sources: `package.json` and authoritative `README.md`.

## Install and exports

```bash
npm install github:Sapien-Technologies/pipa-design-system#<commit-or-tag>
```

The private `0.1.0` manifest lists `tokens.css` and `theme-bridge.css`, exposes each
CSS subpath and sets `style` to `tokens.css`. No JavaScript root export or registry
publish workflow exists. npm also includes standard package metadata; the CSS
allowlist is not the complete archive listing. Pin a Git ref for reproducibility.

## Import order

```css
@import 'tailwindcss';
@import 'pipa-design-system/tokens.css';
@import 'pipa-design-system/theme-bridge.css';
```

Tailwind v4 belongs to the host build. Non-Tailwind consumers import tokens alone
and read custom properties. Hosts own fonts, components, bundling and theme control.

## Change checks

1. Change tokens here first; review root/dark resolution and CSS value types.
2. Add a bridge alias for a new named color utility, or consume it directly.
3. Run `git diff --check` and `npm pack --dry-run`. For CSS changes, verify computed
   styles in both themes and after switching back in a consumer fixture.
   Run `python3 tests/test_status_tokens.py` and its `--report` for semantic badge
   contrast; see [token pairings](tokens-and-themes.md). Serve the repo locally
   and run `tests/status-theme-check.js` with Playwright MCP for the cascade check.
4. Merge through a reviewed PR, then upgrade consumer Git refs independently.

No local npm test/build scripts, lockfile or CI workflows exist in the baseline.
The KB bootstrap adds `python3 tests/test_kb_contract.py` to check theme claims,
entry links, measured evaluation artifacts and the package export contract.
Both Python suites use only the standard library. No browser dependency is
published; the theme fixture runs through the workspace Playwright tool.
Policy requirements do not prove checks are automated. See [release](release.md)
for the adoption hold and [connections](connections.md) for verified consumers.
