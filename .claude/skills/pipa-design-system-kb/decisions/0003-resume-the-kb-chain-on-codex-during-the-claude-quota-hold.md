# 0003: Resume the KB chain on Codex during the Claude quota hold

- **Status:** Accepted
- **Date:** 2026-12-06
- **Decided by:** Glen

```decision
id: "0003"
status: "Accepted"
date: "2026-12-06"
repo: "Sapien-Technologies/pipa-design-system"
scope: "pipa-design-system-kb build and merge handoff on December 6 and 7; no both-engine acceptance claimed"
source: "conversation 2026-12-06; chain ledger answer 2026-12-06T21:55:17Z"
quote: "Run now on Codex; do not wait for the Claude reset"
decided_by: "Glen"
issue: null
story: null
proposal_revision: "48d48fe52e99c5273d99a3d8d53a9e6619cbd68419b310ec46a99f62266accab"
opened_at: null
deadline_at: null
accepted_at: null
acceptance_basis: null
policy_source: null
supersedes: null
superseded_by: null
```

## Context
The previous session stopped at unavailable Claude admission. The driver recorded
Glen's answer on this chain at the timestamp below. This record applies that answer
to build and merge handoff only; it does not generalize the Skills KB's separately
scoped test-presence decision 0102. See [release](../references/release.md).

> Run now on Codex; do not wait for the Claude reset

(Glen, conversation 2026-12-06; chain ledger answer 2026-12-06T21:55:17Z)

## Decision
Continue the KB build, review, validation and driver handoff on Codex now. Preserve incomplete Claude operational and evaluation evidence; do not claim a both-engine pass or waive installed release verification.

## Alternatives and why
Waiting for the same reset repeats the stop Glen answered. Clearing quota markers,
changing production launchers, or labeling Codex output as a Claude pass would
misrepresent the evidence and is not authorized.

## Consequences and reversal
Report actual Codex results and preserve unavailable Claude/blind-judge evidence
as incomplete. The driver owns the eventual merge; this session never merges.
Reversal is a new record that supersedes this one.
