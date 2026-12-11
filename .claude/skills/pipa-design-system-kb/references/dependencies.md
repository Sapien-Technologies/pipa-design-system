# Dependencies

## Libraries

| Library | Manifest | What it does here | Why this one | Used by | Version rule |
|---|---|---|---|---|---|
| lucide-react | package.json | Icon set | Matches source, one icon library | src/icons.ts and primitives | Exact 1.37.0 |
| react | package.json | Host component runtime | Existing React19 source | Components and hooks | Peer ^19.0.0; dev 19.3.1 |
| react-dom | package.json | Host renderer | Same host runtime | React consumers | Peer ^19.0.0; dev 19.3.1 |
| tailwindcss | package.json | Host CSS build | Existing v4 bridge | Optional styles.css consumer | Optional peer ^4.0.0; dev 4.3.5 |

## Development only

| Library | Purpose | Pin |
|---|---|---|
| typescript | tsc project build and declarations | 5.9.3 |
| @types/react, @types/react-dom, @types/node | Build and consumer type checks | 19.3.3 / 19.3.0 / 24.19.4 |
| vitest | Portable component/theme/presence tests; Node20-compatible fixed release | 4.1.12 |
| jsdom | DOM fixture for React tests; supports Git prepare installation floor | 26.1.0 |
| @testing-library/react | Render and user-event assertions | 16.3.3 |
| @playwright/test | Development-only browser parity | 1.65.2 |
| @tailwindcss/cli | Compile installed consumer CSS | 4.3.5 |
| publint, @arethetypeswrong/cli | Built archive and type-resolution checks | 0.3.25 / 0.18.5 |
| tsx | Source fixture generation tooling | 4.23.15 |
| esbuild | Bundle browser test fixture only; published library still uses tsc, no bundler | 0.28.2 |

`package-lock.json` pins the graph. `.npmrc` enforces Node >=20.19; `.nvmrc`
selects Node24 for development. `prepare` builds Git installs. The Python suites
use only the standard library. Workspace KB/operational helpers are external
tools, not runtime dependencies. No service client, telemetry SDK or framework
router is added.

The optional Next consumer smoke installs exact Next16.5.0 only inside its
disposable test project. It is not a manifest/runtime dependency; it proves server
layout/client-theme interoperability. Fixture directories are removed after runs.
