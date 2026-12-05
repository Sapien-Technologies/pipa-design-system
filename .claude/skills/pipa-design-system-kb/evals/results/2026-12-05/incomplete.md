# KB evaluation — incomplete

Candidate evaluated: `84b5f9d`; baseline without KB: `a3ef894`. Ten source-grounded
questions, isolated arms, Claude and Codex, one worker. Twenty Claude arm answers
and eight Codex arm answers completed and were valid before interruption. Their
answers/token counts are in `partial-answers.json`; no blind grades ran, so there
is no accuracy comparison, token-saving verdict or cost total to claim.

The separate production ChainAdapter operational probe tested `957022c`.
Codex read/fetch/push/readback/lease cleanup succeeded. Claude admission refused
because recorded usage is 95%, resetting at `2026-12-07T17:00:00Z`. No engine was
substituted, no quota observation was altered, and no both-engine PASS was issued.
The sealed evaluation was terminated before judge launches after that refusal.

Resume after the driver's timed stop clears. Re-run the full evaluation at the
then-current pushed candidate, preserving the answer keys; run both production
engine probes. Sealed answer execution does not replace those operational checks
or prove normal workspace skill selection. Candidate receipt is committed at
`docs/deploy/evidence/2026-12-05-kb-candidate-incomplete.json`. Installed verification
belongs after installation/merge, outside this session's no-merge authority.
