# Release

`package.json` distributes static CSS by Git ref. The baseline has no hosted app,
deployment scripts, publish workflow or runtime environment.

## Environments

none: this private Git-installed CSS package deploys no service.

## Promotion path

Changes reach `main` via reviewed PRs per `AGENTS.md`. Consumers adopt a merged
commit/tag in their own dependency changes and follow their own release runbooks.
A package merge does not update pinned consumers or publish to npm.

## Verification per environment

No environment probes apply. Check `npm pack --dry-run`, exports and
`git diff --check`; CSS behavior changes need both-theme consumer verification.
There is no configured npm test/build script. Run the standard-library status
and KB suites from [consumption](consumption.md); status contrast and browser
theme evidence are package checks, not consumer visual approval or deployment.

```json
{"scopes": {}, "rules": []}
```

## Rollback per environment and layer

There is no hosted environment to roll back. Revert a package change through a
reviewed PR. Consumers restore their prior Git pin via their own release runbook.
Do not rewrite/remove refs consumers may already use.

## Rollback coordinates

Record the prior package commit and each affected consumer's previous dependency
pin before adoption, from Git history and manifests. No database, platform release
ID or traffic target is owned here.

## Standing holds and prerequisites

Preserve README's pipa-web S21 cutover/legacy retirement non-adoption guard. This
reference does not clear it. Raw colors remain in `tokens.css`; evaluate both
themes and bridge aliases. A package PR grants no consumer deployment authority.

The [December 6 Codex resume decision](../decisions/0003-resume-the-kb-chain-on-codex-during-the-claude-quota-hold.md)
permits this KB chain's build and driver merge handoff during the Claude quota hold.
Incomplete Claude candidate/evaluation evidence remains incomplete; the ruling
does not establish both-engine operational acceptance or waive installed checks.

For the brighter-status-token candidate, [decision 0004](../decisions/0004-proceed-with-the-status-token-pr-on-codex-claude-evidence-is.md)
permits Codex PR creation, review, validation and driver handoff during the same
quota hold. Claude operational evidence stays incomplete and owed at release
closure after the recorded reset; a package review does not claim both-engine
acceptance or authorize consumer adoption.

PR #10's no-environment release was verified on December 7 at installed
descendant `a04b15961346e2a2103236f19b9a4696d766863c`, containing merged
`4123dde51b69f65c9a2d4bd28ec63f3df717300b`. The
[operational receipt](../../../../docs/deploy/evidence/2026-12-07-brighter-status-installed.json)
records successful Claude and Codex production-launcher operations, independent
GitHub readback and cleanup, and package regression checks. This satisfies the
scoped outstanding operational evidence at that tested revision; subsequent
revisions require their own verification when applicable. See the
[outcome](../../../../docs/deploy/evidence/2026-12-07-brighter-status-outcome.md)
for the Slack receipt and release limits. Consumer adoption, Atlas contextual
audit/design approval and README's pipa-web hold remain with their owners.
