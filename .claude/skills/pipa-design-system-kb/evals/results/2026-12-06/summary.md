# Bootstrap evaluation outcome

Both engines answered ten questions in sealed snapshots at `92c8bde2a302e6d2bc5f82d30feb03d571ea0508`;
the without-KB baseline is `a3ef89492a7cb1afad269ae5e202e0130741b5a3`.
The same blind Claude judge graded both sets. No answers were excluded.

| Engine | Verdict | Accuracy without / with | Median token drop | Total tokens without / with | Estimated cost without / with |
|---|---|---|---|---|---|
| Codex | FAIL (savings) | 20/20 / 20/20 | -7.8% | 403,549 / 467,201 | n/a |
| Claude | FAIL (savings) | 19/20 / 20/20 | -4.5% | 312,978 / 332,772 | $0.39 / $0.44 |

Reports, per-question tables and answers: [Codex](codex/report.md),
[Claude](claude/report.md). Rates are the evaluation tool's dated estimate,
not a new bill or paid service. Both used existing subscription authentication.
The root `results.json` combines the original per-engine data without regrading;
its Claude top-level rows preserve compatibility with the changed-KB regression
reader. Its provenance records the separately prepared runs. `changed-results.json`
records the follow-up ten-question reference check; it does not replace full results.

## Interpretation and limits

The 20% median savings target was not met. Source inspection and the with-KB tool
traces show an extra router/reference read for facts already available in this
two-file package's short README or manifest. Claude's tier answer improved because
the KB clarifies selective dark inheritance. No route/fact defect was found that
justified rewriting the KB to optimize these questions; zero tuning rounds were
performed. The bootstrap skill accepts an honest measured FAIL.

Later verification-only additions (Python contract tests, decision 0003 and its
release note) are outside these sealed snapshots. They are checked separately by
the final contract tests, source inspection and PR review. Sealed evaluation does
not prove ordinary workspace skill selection or production-launcher operations.
The December 5 operational receipt remains INCOMPLETE, unchanged.
