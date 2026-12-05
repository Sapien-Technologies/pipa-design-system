# Access

## Roles

none: no runtime authentication/authorization exists. GitHub controls repository
permissions externally; `AGENTS.md` describes review policy, not enforcement code.

## Machine identities

none: this package declares no runtime credentials or deploy role. Private Git
installs use the consuming machine's GitHub access. Workspace agents use the
separately managed pipa-agent App; this repository does not configure its grants.

## Surfaces and who may reach them

none: no pages, routes or scheduled jobs are served. Manifest CSS exports are
package subpaths, not HTTP endpoints or protected application pages.
