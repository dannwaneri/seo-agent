# v7 result, judged by v7-plan.md

Run file: `20261222T041525Z.json`. Gemma 4 (`gemma4:e2b-it-qat`, 16K context, thinking
off) in Ollama on a laptop CPU. Same 38 URLs, order, prompt and tools as v6. Sentry
environment: `v7-gemma-local` (38 agent runs, 187 model calls, 187 tool calls). Code: `6c16b28`.

**Verdict by the pass rules: A and B pass. But the audits are poor, and these two rules
do not show it.** The loop runs and the measured fields are right. The judgment is not usable.

| Test | Rule | Result |
|---|---|---|
| A. Finished audits | 34 to 38 | 38 of 38: pass |
| B. Audits with a wrong measured field | 0 | 0 of 38: pass |
| C. Baseless robots.txt flags | no verdict | 0 of 38. Of the 28 audits that called the tool: 0 (v6: 1 of 38) |

C is not a win for Gemma: it wrote no robots.txt flag of any kind.

## Next to v6
| | v6, Claude Sonnet 4.6 | v7, Gemma 4 on the laptop |
|---|---|---|
| Median time per audit | 21.6 s | 34.2 s (slowest 121 s) |
| Median tokens, input / output | 5,514 / 597 | 4,990 / 166 |
| API cost, 38 audits | $1.03 | $0 (Sentry shows no cost) |
| Tool errors | 0 | 6, in 2 audits |
| Audits that skipped a page tool | 0 | 10, always `check_ai_crawlability` |
| Entries in `flags` | 101 | 19 |
| Audits with an empty `flags` list | 11 | 22 |
| `human_review: true` | 1 | 36 |

## What the rules did not catch
These checks were added after the run, so they are observations, not tests.

**1. Human review.** The prompt says: true if the status code is 400 or more, or if a tool
failed. That was the case in 2 of 38 audits. Gemma said true in 36. With this rule,
Claude is right in 37 of 38 audits and Gemma in 4 of 38.

**2. It audited a page nobody asked for.** In the audit of a dev.to post, Gemma called
`fetch_page` on `https://www.example.com`, then three more tools on it. It then reported
"Missing meta description", "Missing H1 tag", "Missing canonical tag" and "No structured
data found". All four are true for example.com and false for the dev.to post. The
measured fields for the post stayed right, because code keeps the first page. The final
audit gives no sign of the mix-up. The trace does: the tool arguments show the wrong URL.
[Screenshot](../docs/sentry-challenge/13-v7-gemma-wrong-website.jpg).

**3. The 19 entries in `flags`, read one by one**

| Kind | Count | Audits |
|---|---|---|
| The tool did report it | 4 | hashnode.com (`/login`), 2 freecodecamp.org posts (a link that returns 404), `twitch-sub-to-naira` (its own link check failed) |
| False or baseless | 7 | the 4 above; "status code >= 400" on a page with 200; "missing proper title format" on a title that passes; "low quality / potential spam" with no page text read |
| Not an issue: "None", "No issues found", "All checks passed", an empty text and similar | 8 | 8 audits |

Of the 4, `/login` returns 429, not a dead link: the known tool problem in the plan.

**4. What it did well.** `check_links` reported a broken link in 3 audits, and Gemma flagged
all 3. In v6 the tool did not report the freecodecamp.org link, so Claude had no chance to flag it.

**5. The 6 tool errors** are "No snapshot" errors: 2 on example.com, and 4 on the address
that `twitch-sub-to-naira` redirects to. Claude audited the same page with 0 errors.

## What this shows
- Counting in code works with a second, much smaller model: 0 wrong fields in 38 audits.
- It protects only what code measures. Flags and `human_review` still depend on the model.
- "Finished, with 0 wrong fields" does not mean a good audit.

## Limits
- One run, one small model, one laptop. This says nothing about larger Gemma models.
- 34.2 s is with the model loaded before the first audit. Loading took about 135 s in the timing test.
- One of the 38 pages (a dev.to post) changed in its measured fields between v6 and v7.
- Flags were read by one reader who knew which model wrote them.
- 101 against 19 entries is not a score: v6 also has weak flags, and they were not all judged.
