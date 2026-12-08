# Shared UI changed-KB evaluation

The first run used a planning snapshot with the 0.1.0 CSS-only manifest and newer
working-tree KB answer keys. Its report is retained as
`planning-snapshot-invalid.json`; it is not evidence about the implementation.

The committed implementation at af2e3b9 passed six affected questions. Q10 was
graded as a regression because the author's answer key expected Banner when the
question's pronoun referred to positive status tokens. Source disproves that key:
`src/components/ui/Banner.tsx` supports warning and negative only, whereas Pill
supports positive. `committed-ambiguous-key.json` preserves this failed run.

The corrected question asks the positive remaps and each component's supported
tones separately. Its key is derived from Banner.tsx, Pill.tsx, shell.css and
src/index.ts, without changing code, token values, or lowering a grade threshold.
The corrected committed-source rerun is `changed-results.json`: seven affected
questions ran, all graded 2, no regression. Q06's judge rationale still notes an
imprecise statement about peer ranges; `package.json` remains authoritative and
declares caret ranges for peers. This changed-page evaluation does not replace
the historical sealed two-engine evaluation or establish full KB quality.
