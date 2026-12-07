# 0004: Proceed with the status-token PR on Codex; Claude evidence is owed at release closure

- **Status:** Accepted
- **Date:** 2026-12-06
- **Decided by:** Glen

```decision
id: "0004"
status: "Accepted"
date: "2026-12-06"
repo: "Sapien-Technologies/pipa-design-system"
scope: "brighter-status-tokens PR, review, validation and driver merge handoff during December 6–7 Claude quota hold"
source: "conversation 2026-12-06; brighter-status-tokens ledger answer 2026-12-07T01:10:18Z"
quote: "chains run on Codex today and tomorrow"
decided_by: "Glen"
issue: null
story: null
proposal_revision: "ba0eb81b4e864bd54debf331433c42c79fea1f39ecb4315a2b59779720124c6f"
opened_at: null
deadline_at: null
accepted_at: null
acceptance_basis: null
policy_source: null
supersedes: null
superseded_by: null
```

## Context
The status-token chain's saved answer explicitly directs PR creation, review and
validation now, with Claude evidence owed at release closure. The cited wording
is preserved in its ledger answer, not inferred from the KB-chain-only decision
0003. See [release](../references/release.md).

> chains run on Codex today and tomorrow

(Glen, conversation 2026-12-06; brighter-status-tokens ledger answer 2026-12-07T01:10:18Z)

## Decision
Proceed on Codex through PR creation, review, validation and driver handoff. Keep Claude operational verification incomplete and owed for release closure after 2026-12-07T17:00:00Z; this is not both-engine acceptance.

## Alternatives and why
Waiting before opening the PR repeats the answered stop. Claiming a Claude pass
from Codex checks would misstate evidence. Neither is the recorded instruction.

## Consequences and reversal
Codex results can support the PR and driver handoff. Claude candidate and installed
operations remain incomplete until actually run; this ruling does not change
credentials, quota admission, production launchers or Atlas design approval.
Reversal is a new record that supersedes this one.
