# Consumption

Sources: `package.json` and authoritative `README.md`.

## Install and exports

```bash
npm install github:Sapien-Technologies/pipa-design-system#<commit-or-tag>
```

The private `0.3.0` manifest retains both CSS subpaths and `style: tokens.css`,
adds root ESM/types and `styles.css`, and lists CSS side effects. A TypeScript
prepare build supplies `dist` for Git installs. Only built modules and public CSS
are packed; no registry publish workflow exists. Pin a Git ref for reproducibility.

## Import order

```css
@import 'tailwindcss';
@import 'pipa-design-system/tokens.css';
@import 'pipa-design-system/theme-bridge.css';
```

Tailwind v4 belongs to the host build. Non-Tailwind consumers import tokens alone
and read custom properties. React consumers instead import the single
`pipa-design-system/styles.css` entry, including Tailwind and all shared CSS. Its
source scan points to packed `dist`, including Skeleton's width utility classes.
Hosts own fonts, composition, branding, router links, bundling and CSP.

## React contract

Root exports are in `src/index.ts`; tsc emits NodeNext ESM with declarations and
.js relative paths. React/React DOM 19 are peers. Node floor is 20.19, development
baseline 24. No module-level await or browser side effects occur on import;
client boundaries stay on theme/presence modules. There is no root use-client
directive, so server layouts can read the theme initialization string.

`OrbButton` requires label; `Rail` accepts brand. `ThemeProvider` accepts storageKey;
`createThemeInitScript({theme,rail})` must use the matching key. Default keys are
pipa-theme/pipa-rail. Consumers keep their existing stored-key identifiers when
adopting and own their inline-script nonce/hash. See [components](components.md).

The consumer also owns the rail's state. The init script sets `html[data-rail=collapsed]`
from the stored rail key and the stylesheet collapses on it; the package neither clears
that attribute nor writes the key, and `RailToggle` advertises Cmd/Ctrl+B without
handling it. The consumer's own hook does all three (atlas-web's `useRailCollapsed`).
React and react-dom are optional peers: a consumer that imports only the CSS exports
is not asked to install React.

## Change checks

1. Change tokens here first; review root/dark resolution and CSS value types.
2. Add a bridge alias for a new named color utility, or consume it directly.
3. Run `git diff --check` and `npm pack --dry-run`. For CSS changes, verify computed
   styles in both themes and after switching back in a consumer fixture.
   Run `python3 tests/test_status_tokens.py` and its `--report` for semantic badge
   contrast; see [token pairings](tokens-and-themes.md). Serve the repo locally
   and run `tests/status-theme-check.js` with Playwright MCP for the cascade check.
4. Merge through a reviewed PR, then upgrade consumer Git refs independently.

`npm run check` builds, runs portable React tests and the Python suites, then
publint and attw for the JavaScript entry. attw's ESM profile excludes unsupported
Node10/16 require resolution; the actual native require contract is exercised by
`node scripts/package-smoke.mjs` on Node20 and Node24. CSS paths are exercised by
that installed-consumer smoke, rather than treated as JavaScript declarations.
The committed lockfile and engine-strict install apply. Browser tooling is
development-only. The existing standalone status fixture remains usable through
workspace Playwright. See [release](release.md) for the adoption hold and
[connections](connections.md) for verified consumers.

`node scripts/package-smoke.mjs --next` also installs a pinned Next16.5.0 into
its disposable consumer fixture and builds a server layout that reads the init
script while rendering the client theme provider/control. It verifies emitted
HTML, not just module text. Interactive consumer shells are client components.
`npm run lint` rejects module-level await, any types and product-package imports;
its probes exercise both forbidden forms and allowed nested async functions.
The `Package checks` workflow (`.github/workflows/check.yml`) runs on every
ready pull request and on a push to `main`: `npm ci`, `npm run check`, the packed
Next consumer smoke, a Git install at the commit under test and the browser suite. The repo is public, so the job runs
on a GitHub-hosted runner (free for a public repo; a fork's pull request never
runs on the org's own machines). A draft pull request runs nothing.

## Browser extraction parity

`npm run test:browser` starts `scripts/browser-server.mjs` on loopback 4317 and
compares immutable upstream markup/CSS with current built components. Both sides
use this candidate's exact tokens and the same browser/font setup. Approved differences from
that markup are listed in `tests/fixtures/approved-departures.css`, applied to the original side only;
any other difference fails. `tests/browser/badges.spec.ts` measures badge and count colours and contrast. The suite
checks light/dark, desktop/phone and expanded/collapsed rail plus immediate theme
and rail response, tooltip focus and reduced-motion skeleton behavior. It makes
no claim about real Atlas route adoption or its old-token palette difference.
`scripts/capture-upstream.mjs` regenerates baseline markup only from files that
match `tests/fixtures/upstream/provenance.json`'s pinned source revision; run it
with tsx and that source repo's tsconfig. Tests do not require the source checkout.

## Keeping the earlier status colours

`pipa-design-system/status-previous.css` is optional. It restores the fifteen
status tint, border and ink values to what the package shipped at `5698ee6`,
in both themes, and leaves the `solid`, `on-solid` and `brand` roles alone.
Import it after `styles.css` (or after `tokens.css`):

```css
@import 'pipa-design-system/styles.css';
@import 'pipa-design-system/status-previous.css';
```

Use it only while a consumer's own design approval for the brighter palette is
open, and remove the import when that approval lands. No default stylesheet
imports it. `tests/test_status_previous.py` pins every value. Import it
unlayered. With the theme on the root element every value matches `5698ee6`;
in a dark scope nested inside a light page the three neutral values follow the
dark fill, border and ink, where the earlier file inherited the light ones. When no consumer
imports it, the file and its export are deleted here.
