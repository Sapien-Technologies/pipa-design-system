# KB token eval: pipa-design-system-kb (2026-12-06)

**Verdict:** FAIL  (failing on codex (FAIL))

Arms: `codex default` via `codex exec --json`, same prompt and tools, repo at `92c8bde2a` (without-KB arm at `a3ef89492`); judge `claude-opus-5-5`, blind. Rules: (a) median per-question token drop at least 20%, (b) with-KB correctness at least the without-KB total, (c) no question from 2 to 0.

| Rule | Result |
|---|---|
| (a) median token drop -7.8% | FAIL |
| (b) correctness: without KB 20 / with KB 20 (max 20) | pass |
| (c) no 2-to-0 collapse (none) | pass |

Median tool-call drop: 0.0%. Tokens: without KB 403,549, with KB 467,201. Cost at first-party rates (claude-api cache 2026-10-06): without n/a, with n/a.

Excluded: none

| Q | Use case | Grade without / with | Tokens without / with | Drop | Tool calls without / with | Judge note |
|---|---|---|---|---|---|---|
| Q01 | onboarding | 2 / 2 | 27,127 / 44,785 | -65.1% | 1 / 2 | Both answers name the tokens.css and theme-bridge.css subpath exports and state there is no JavaScript and no build scripts, citing package.json and README.md. |
| Q02 | job | 2 / 2 | 48,273 / 47,436 | 1.7% | 2 / 2 | Both answers cover all four reference facts (light default on `:root`, the `data-theme="dark"` selector, inheritance when there is no override, no `prefers-colo |
| Q03 | prd | 2 / 2 | 48,486 / 52,950 | -9.2% | 2 / 2 | Both answers state that Tier 1 is primitives and Tier 2 is semantics, that raw colors live only in tokens.css, and that components consume semantic tokens, all  |
| Q04 | onboarding | 2 / 2 | 28,570 / 47,455 | -66.1% | 1 / 2 | Both give the correct Tailwind → tokens → bridge order and tokens-only for non-Tailwind consumers, with README.md citations. |
| Q05 | job | 2 / 2 | 48,212 / 51,319 | -6.4% | 2 / 2 | Both say the bridge covers only a subset of colors, give direct var() and arbitrary-utility consumption for unbridged colors, explain why shadows and fonts are  |
| Q06 | prd | 2 / 2 | 29,041 / 47,432 | -63.3% | 1 / 2 | Both answers state no runtime dependencies, no dev dependencies, no scripts, and a CSS-only package with no build step, and both cite package.json. |
| Q07 | job | 2 / 2 | 67,060 / 48,404 | 27.8% | 3 / 2 | Both state no runtime roles, credentials, HTTP services or protected surfaces, identify the package as static CSS exports, and cite file paths such as package.j |
| Q08 | prd | 2 / 2 | 28,533 / 47,268 | -65.7% | 1 / 2 | Both state consumers must explicitly bump the Git ref (no automatic upgrade) and that pipa-web adoption waits on the S21 cutover and legacy retirement, with REA |
| Q09 | onboarding | 2 / 2 | 29,034 / 30,242 | -4.2% | 1 / 1 | Both answers match all four reference facts (0.1.0, UNLICENSED, private true, tokens.css) and cite package.json line numbers. |
| Q10 | job | 2 / 2 | 49,213 / 49,910 | -1.4% | 2 / 2 | Both answers cite file paths and correctly state that positive ink remaps in dark, positive border inherits the root value, and no status components are exporte |

## Where the KB didn't help

- Q01: grade 2 -> 2, tokens 27,127 -> 44,785
- Q03: grade 2 -> 2, tokens 48,486 -> 52,950
- Q04: grade 2 -> 2, tokens 28,570 -> 47,455
- Q05: grade 2 -> 2, tokens 48,212 -> 51,319
- Q06: grade 2 -> 2, tokens 29,041 -> 47,432
- Q08: grade 2 -> 2, tokens 28,533 -> 47,268
- Q09: grade 2 -> 2, tokens 29,034 -> 30,242
- Q10: grade 2 -> 2, tokens 49,213 -> 49,910

