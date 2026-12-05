# Planning context — pipa-design-system KB

Intent source: this dispatch and issue [#2](https://github.com/Sapien-Technologies/pipa-design-system/issues/2). Users are agents planning dependent token changes; success is a navigable, checked repository KB without CSS changes. One target repo, no cross-repo mutation.

| Source | Grounded fact |
|---|---|
| `package.json` | Private 0.1.0 CSS package, two subpath exports, no scripts/dependencies |
| `tokens.css` | Root primitives/semantics, explicit dark remap, inherited values |
| `theme-bridge.css` | Inline color aliases, subset of semantics |
| `README.md` | Authoritative install/import contract and S21 adoption hold |
| `AGENTS.md` | Raw colors in tokens, dark review and PR workflow |
| `CLAUDE.md` | Same hard boundaries |
| `docs/PROJECT.md` | Duplicated package overview suitable for pointer replacement |
| `docs/changelog/2026-08-30.md` | Extraction provenance; historical validation only |
| `docs/reviews/2026-08-30-pr1-pipa-atlas-operations-hub.md` | Prior extraction review, not current validation |
| Skills `pipa-design-system-kb/decisions/0001-canonical-skills.md` at `e8af8a15bd838d4e012ef986b2b46cd92eac7670` | Accepted legacy location choice; conflicts with explicit repo-owned dispatch, which governs this task |
| Skills `pipa-design-system-kb/decisions/0002-repository-boundary.md` at same revision | Accepted CSS-only boundary; verified independently against package/CSS |
| PR #4 | Open orb/pointer work, outside this branch's scope; no merge or closure performed |

No local decisions exist at baseline. No new Glen ruling is inferred. Clarification: documentation only, supplied branch, no application integration or component work, evaluation results reported honestly. No technical spike needed: all package behavior is directly inspectable. Nonblocking adoption uncertainty is delegated to OQ001; source-comment ambiguity to OQ002. No product questions require a human decision.
