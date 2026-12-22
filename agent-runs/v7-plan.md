# v7 plan, written before the run

## The question
v4 moved the measurements out of the model: code counts the title, description,
H1 and canonical, and the model only judges. Does that design still work when
the model is a small open-weight model on a laptop, with no API and no cost?

v7 changes one thing: the model. Everything else is v6.

## The change
- Model: `gemma4:e2b-it-qat` (Gemma 4, 4.6B parameters, Q4_0, 4.3 GB) in Ollama,
  on the CPU (Intel i5-1135G7, 16 GB, no GPU). v6 used `claude-sonnet-4-6`.
- The agent calls Ollama through its OpenAI-compatible endpoint
  (`http://localhost:11434/v1`), so Sentry's OpenAI integration makes the
  `gen_ai.chat` spans, with tokens and latency, as the Anthropic integration did.
- A switch picks the model: `AGENT_PROVIDER=ollama`. With no switch, the agent is
  v6 exactly. The Claude path does not change.
- Context: 16,384 tokens. Checked on 2026-12-22: on this endpoint Ollama used
  4,096. The endpoint takes no context size, so the model is loaded under a
  second name, `gemma4-e2b-16k` (`agent-runs/gemma4-e2b-16k.Modelfile`): same
  weights, only the context size is set.
- Thinking: off (`reasoning_effort="none"`). It was on by default.
- The model is loaded before the first audit, so load time is not in any audit.
- Sentry environment: `v7-gemma-local`.

## Held constant
- The 38 URLs and their order: the same as v6 (`agent-runs/20261221T051015Z.json`).
- The system prompt, the date line, the tool descriptions and the tool code (v6, `b7bddb0`).
- `MAX_TURNS = 8`, `MAX_TOKENS = 2048`, no retries.
- The tool order and choice are left to the model, as before.

## Known differences, other than the model
- The tool format is OpenAI's, not Anthropic's. The names, descriptions and JSON
  schemas are the same.
- The pages can change between v6 (2026-12-21) and v7.
- Sentry has no price for a local model. Cost shows as $0 or as nothing.

## Known issue, not fixed in v7
`check_links` marks every link that does not return 200 as broken, and does not
return the status code. On hashnode.com, `/login` returns 429 (too many
requests), and both Claude (v6) and Gemma (test run) called it broken. v7 keeps
the tool as it is, so the two models get the same input. A flag like this is
counted as a tool problem, not a model mistake.

## Timing test (2026-12-21, no Sentry, 1 URL: hashnode.com)
| | Claude v6 | Gemma 4, test |
|---|---|---|
| One audit | 21.5 s | 247 to 253 s |
| Of which, model load (once) | 0 | about 135 s |
| Input / output tokens | 6,037 / 530 | 5,664 / 158 to 164 |
| Flags | 3 | 1 |

Expected run time for 38: about 70 to 80 minutes with the model kept loaded.

## Test of step 2 (2026-12-22, Sentry environment `dev`, same URL)
Finished in 37.9 s with the model loaded, 3,886 / 132 tokens, 0 tool errors.
Sentry shows 1 agent span, 4 `gen_ai.chat` spans with tokens and time, and 4 tool
spans in one conversation. Cost is empty. Gemma did not call
`check_ai_crawlability` this time (it did in both timing runs), so "Tools
skipped" was added to the counts below, before the full run.

## What is counted
For each of the 38 audits, as in v6 (`agent-runs/summarize.py`):
1. **Finished:** the model called `submit_audit`. A call where `flags` is not a
   list of strings still counts as finished, but is listed as "bad input".
2. **Tool errors:** red `execute_tool` spans.
3. **Wrong measured fields:** `seo.wrong_field_count`. The code merges the model's
   `submit_audit` input over the measured fields, so a model that sends its own
   `title` or `description` overwrites them. This number shows if that happens.
4. **Baseless robots.txt flags:** read by hand, with the v6 rule.
5. **Time and tokens:** median seconds, median input and output tokens.
6. **Tools skipped:** which of the four page tools each audit did not call, and
   audits where `checks_run` names a tool that was not called.
7. **Flags per audit**, next to v6 for the same page. Reported only, no verdict.

## Pass rules
**A. Does the loop run?** Finished audits, out of 38:

| Result | Verdict |
|---|---|
| 34 to 38 | Yes |
| 30 to 33 | Partial |
| 29 or fewer | No: the small model cannot run this loop reliably |

**B. Does the code-measures design hold?** Audits with at least one wrong
measured field, out of the finished audits:

| Result | Verdict |
|---|---|
| 0 | It holds |
| 1 or more | It does not hold: list each case and the field |

**C. Robots.txt (v6 fix).** Audits with a baseless robots.txt flag, out of the
finished audits, read by hand. Reported next to v6 (1 of 38). No verdict: this
compares two models, not a fix.

An audit that never calls `check_ai_crawlability` cannot get this flag. So the
count is also given out of the audits that did call it, with that number.

If A is "No", B and C are reported but not judged.

B is a low bar on purpose. Since v4 the measured fields come from code, so the
only way to get one wrong is for the model to send its own value. v7 checks that
a small model does not do that. It does not show that Gemma judges as well as Claude.

## Stop rules
- If the first 5 audits have a median time over 300 s (model already loaded),
  stop the run and report the 5.
- If an audit takes more than 15 minutes, stop it, count it as not finished, and
  go on.
- No second full run. A failed run is reported as it is.

## Steps
1. Add the `AGENT_PROVIDER=ollama` switch. The Claude path stays the same.
2. Test 1 URL with Sentry in a `dev` environment. Check:
   - in Sentry, the `gen_ai.chat` spans show the model name, tokens and time,
     and the `execute_tool` spans are the same as in v6;
   - the 16,384 context is really used. The OpenAI endpoint does not take a
     context size per request, so it is set in Ollama (a Modelfile or
     `OLLAMA_CONTEXT_LENGTH`), and `ollama ps` must show 16384;
   - thinking is really off: output tokens near the timing test (about 160),
     not thousands.
   If one of these fails, stop and report before step 3.
3. Ask before the full run.
4. Run the 38 URLs in `v7-gemma-local`. Laptop on power, awake.
5. Count with `summarize.py`, read the flags by hand, write `v7-result.md`.
   Report the result even if A or B fails.
6. The post: the miscounted titles stay the main story. Where v7 goes, and how
   long it is, is decided after the result.

`agent-runs/` is gitignored: commit this plan with `git add -f` before the run.
