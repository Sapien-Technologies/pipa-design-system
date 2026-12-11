# 0005: Shared React primitives belong in pipa-design-system

- **Status:** Accepted
- **Date:** 2026-12-07
- **Decided by:** Glen

```decision
id: "0005"
status: "Accepted"
date: "2026-12-07"
repo: "Sapien-Technologies/pipa-design-system"
scope: "Shared UI extraction alongside the existing CSS exports; consumer adoption remains separate"
source: "conversation 2026-12-07 codex-dispatch shared-ui-components; Skills PR 603 at 5ce949f87cdf32932c168eba2d279f8226122abf"
quote: "Yeah the entire point was to not have to build another design system again and it seems like we are doing that instead of having one source of truth"
decided_by: "Glen"
issue: null
story: null
proposal_revision: "fbcda04e9e872f4e639471092089339dbf4e401355f1d1b0af97344822fd5459"
opened_at: null
deadline_at: null
accepted_at: null
acceptance_basis: null
policy_source: null
supersedes: "0001"
superseded_by: null
```

## Context
The dispatch explicitly requests extraction. The quoted ruling was read from
Skills PR [603](https://github.com/Sapien-Technologies/Skills/pull/603), head
`5ce949f87cdf32932c168eba2d279f8226122abf`; that PR is open, not merged policy.
This repo-owned record preserves the supplied authority without depending on a
global KB alias. [Components](../references/components.md) distinguishes the
CSS exports from the React exports (planned when this record was written; built by the
pull request that carries it, #16).
> Yeah the entire point was to not have to build another design system again and it seems like we are doing that instead of having one source of truth

(Glen, conversation 2026-12-07 codex-dispatch shared-ui-components; Skills PR 603 at 5ce949f87cdf32932c168eba2d279f8226122abf)

## Decision
Extract the atlas-web shared primitives, shell, motion, theme and icons here with tests. Keep product names and marks in consumers and preserve both CSS exports and the pipa-web adoption hold.

## Alternatives and why
Keeping separate product primitives duplicates the shared system. A registry
publish or automatic consumer upgrade is unnecessary: the existing Git-ref
consumption contract is sufficient.

## Consequences and reversal
This supersedes only the CSS-only boundary in local record 0001. Existing token
paths and record 0002's pipa-web adoption hold remain. The atlas-web follow-on
adopts and deletes its copies after this package merges; this record does not
claim any extracted code is already built.
Reversal is a new record that supersedes this one.
