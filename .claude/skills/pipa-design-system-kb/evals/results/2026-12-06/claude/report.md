# KB token eval: pipa-design-system-kb (2026-12-06)

**Verdict:** FAIL

Arms: `claude-sonnet-5-5` via `claude -p`, same prompt and tools, repo at `92c8bde2a` (without-KB arm at `a3ef89492`); judge `claude-opus-5-5`, blind. Rules: (a) median per-question token drop at least 20%, (b) with-KB correctness at least the without-KB total, (c) no question from 2 to 0.

| Rule | Result |
|---|---|
| (a) median token drop -4.5% | FAIL |
| (b) correctness: without KB 19 / with KB 20 (max 20) | pass |
| (c) no 2-to-0 collapse (none) | pass |

Median tool-call drop: -75.0%. Tokens: without KB 312,978, with KB 332,772. Cost at first-party rates (claude-api cache 2026-10-06): without $0.39, with $0.44.

Excluded: none

| Q | Use case | Grade without / with | Tokens without / with | Drop | Tool calls without / with | Judge note |
|---|---|---|---|---|---|---|
| Q01 | onboarding | 2 / 2 | 24,861 / 25,920 | -4.3% | 1 / 2 | Both answers name the tokens.css and theme-bridge.css subpath exports and state there is no JavaScript and there are no scripts, citing package.json and README. |
| Q02 | job | 2 / 2 | 39,928 / 41,619 | -4.2% | 2 / 4 | Both answers state the four reference facts (`:root` light default, the `[data-theme="dark"]` selector, unremapped properties keeping their `:root` value, and n |
| Q03 | prd | 1 / 2 | 38,138 / 39,931 | -4.7% | 2 / 3 | Both cover Tier 1 primitives, Tier 2 semantics, raw values only in tokens.css and components consuming semantics, with citations; but A also says every new toke |
| Q04 | onboarding | 2 / 2 | 35,139 / 26,404 | 24.9% | 2 / 2 | Both give the reference order (Tailwind, tokens, bridge) and say a non-Tailwind consumer imports only tokens.css, with README citations; their extra notes don't |
| Q05 | job | 2 / 2 | 42,655 / 40,315 | 5.5% | 3 / 3 | Both answers cover all four reference points with file citations: the bridge holds only a subset of color tokens, unbridged tokens are used via direct var() or  |
| Q06 | prd | 2 / 2 | 23,100 / 25,106 | -8.7% | 1 / 2 | Both answers cite `package.json` and correctly report no runtime or dev dependencies, no scripts, and a CSS-only package with no build step, matching the refere |
| Q07 | job | 2 / 2 | 25,142 / 43,889 | -74.6% | 2 / 5 | Both answers state there are no runtime roles, no credentials and no HTTP service, say the package exports only the static CSS files, and cite file paths (A cit |
| Q08 | prd | 2 / 2 | 24,380 / 26,420 | -8.4% | 1 / 2 | Both answers cover all four reference facts (consumers bump the Git ref, no automatic upgrade, and pipa-web adoption gated on S21 cutover and legacy retirement) |
| Q09 | onboarding | 2 / 2 | 22,852 / 23,220 | -1.6% | 1 / 1 | Both answers match all four reference facts (0.1.0, UNLICENSED, private true, style tokens.css) and cite package.json with line numbers. |
| Q10 | job | 2 / 2 | 36,783 / 39,948 | -8.6% | 3 / 4 | Both answers cite tokens.css and theme-bridge.css and state that ink and tint are remapped in dark, that the border inherits its root value, and that no status  |

## Where the KB didn't help

- Q01: grade 2 -> 2, tokens 24,861 -> 25,920
- Q02: grade 2 -> 2, tokens 39,928 -> 41,619
- Q03: grade 1 -> 2, tokens 38,138 -> 39,931
- Q06: grade 2 -> 2, tokens 23,100 -> 25,106
- Q07: grade 2 -> 2, tokens 25,142 -> 43,889
- Q08: grade 2 -> 2, tokens 24,380 -> 26,420
- Q09: grade 2 -> 2, tokens 22,852 -> 23,220
- Q10: grade 2 -> 2, tokens 36,783 -> 39,948

