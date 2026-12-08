# Connections

## Upstream: what this repo depends on

| What | Mechanism | Where in the code | Contract | If it changes or fails |
|---|---|---|---|---|
| GitHub distribution | Pinned Git dependency | `package.json` repository/exports; README install | Reachable ref and repository read access | New installs cannot resolve inaccessible refs |
| pipa-web source lineage | Static extraction, no runtime import | `tokens.css` comments, README | Shared token semantics, deferred adoption | This package does not update pipa-web's local copies |
| Host Tailwind v4 | Build-time directive | `theme-bridge.css` | Process inline aliases after tokens | Unprocessed bridge emits no utilities |
| React and React DOM host | Peer runtime | `src/components/ui/`, `src/contexts/` | React19; client boundaries and injected router | Unsupported peers can break rendering |
| Lucide | Exact npm dependency | `src/icons.ts` and icon primitives | One icon set | Removed icons break named imports |
| atlas-web primitive lineage | Static extraction, no runtime dependency | `tests/fixtures/upstream/provenance.json` | Source at f23c2f9; product branding injected | Equal-token package parity is not consumer adoption proof |

## Downstream: what depends on this repo

| Who | Mechanism | What they read or call | Contract | What breaks for them if this changes |
|---|---|---|---|---|
| atlas-web | Git pin `5698ee6` | Root and design manifests; `packages/design/src/styles/index.css` imports both CSS exports | Keep exports, token names and theme behavior | Removing tokens/exports breaks upgraded consumers |
| Non-Tailwind hosts | CSS import | `tokens.css` | Custom properties without Tailwind | Removed variables invalidate dependent declarations |
| pipa-react-mfe | Local token mirrors, no direct package dependency found | Its `app/globals.css` and package manifest | Source lineage is not package adoption | Integration requires its own verified change |
| pipa-web | Deferred per README | Local copies | S21 cutover/retirement adoption hold | Premature rewiring risks local gates |

Inspected consumer revisions: atlas-web `9d7418581300cd31cd0206f2a31176fc6691beeb`,
pipa-react-mfe `0efe36cc2220077bc498941d77b52546bbd7e6a8`. These are repository
observations, not live deployment proof. README's pipa-atlas/current and
pipa-app-official/planned list is historical; their live adoption is not established.
No HTTP endpoints, queues, databases, schedules or webhooks are served/called here.

The shared React implementation is available in this candidate; atlas-web still
owns its local `packages/design` copies until its separate adoption chain changes
the pin and imports. Its inspected source at f23c2f9 uses older tokens 5698ee6.
That palette difference must be assessed in its own route screenshots. This repo
does not modify either consumer or clear any deployment/adoption hold.
