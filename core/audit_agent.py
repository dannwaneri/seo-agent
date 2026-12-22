"""Tool-using audit agent.

The classic pipeline (main.py run_audit) runs every step in a fixed order and
asks Claude one question at the end. This agent gives Claude the steps as
tools and lets it decide which ones to call for a URL.

Tools come from code that already exists in this repo:
    fetch_page            core/browser.py
    check_links           core/linkchecker.py
    check_ai_crawlability modules/ai_crawlability.py
    check_structured_data premium/structured_data.py  (only if premium/ exists)
    check_pagespeed       premium/pagespeed.py        (only if premium/ and PAGESPEED_API_KEY)

The loop is bounded: at most MAX_TURNS model calls per URL, no retries.
It never writes state.json and never records attestation fingerprints, so
agent runs stay out of the attestation experiment's data.

AGENT_PROVIDER=ollama runs the same loop with a local model (core/local_model.py).
Without it, the agent uses Claude.

Usage:
    python main.py agent-audit https://example.com/page [more URLs...]
"""
import json
import os
import re
import statistics
import sys
import time
from datetime import datetime, timezone
from urllib.parse import urlparse

import anthropic

from core.extractor import MODEL
from core.flag_rules import robots_size_flags

AGENT_NAME = "seo-audit-agent"
MAX_TURNS = 8
MAX_TOKENS = 2048
_RESULT_PREVIEW_CHARS = 4000  # how much of a tool result Sentry keeps

_SYSTEM = """\
You are an SEO auditor. You get one URL. Use the tools to inspect it, then \
give your verdict. Call fetch_page first; the other page tools need it.

When you are done, hand in the audit by calling the submit_audit tool. \
That call is the only output that counts: text replies are ignored.

The code measures title, description, H1 and canonical from fetch_page and \
applies the PASS/FAIL rules itself. Do not report lengths or statuses.

- flags: one entry per issue you found with any tool
- human_review: true if status_code >= 400 or a tool failed\
"""

# v4: PASS/FAIL rules live in code. v3 had the model count characters and it
# got the title length wrong in 23 of 24 audits (always by +1 to +2).
TITLE_MAX = 60
DESCRIPTION_MAX = 160


# ---------------------------------------------------------------------------
# Tools
# ---------------------------------------------------------------------------

# v3: the final answer is a tool call, so there is no room for a sentence
# before the JSON (v1/v2 lost every run to "Here is the full audit result:").
# v4: the model only submits its judgment; measured fields come from code.
SUBMIT_TOOL = {
    "name": "submit_audit",
    "description": "Hand in the finished audit. Call this exactly once, as your last step.",
    "input_schema": {
        "type": "object",
        "properties": {
            "flags": {"type": "array", "items": {"type": "string"},
                      "description": "One entry per issue found with any tool"},
            "checks_run": {"type": "array", "items": {"type": "string"},
                           "description": "Names of the tools you used"},
            "human_review": {"type": "boolean"},
        },
        "required": ["flags", "checks_run", "human_review"],
    },
}


def _agent_error(url: str, reason: str) -> dict:
    """Failed run: no measured fields, one flag naming the agent (not the old extractor)."""
    return {**measured_fields(url, None), "flags": [f"Agent error: {reason}"],
            "checks_run": [], "human_review": True}


def measured_fields(url: str, snap: dict | None) -> dict:
    """Title/description/H1/canonical with lengths and PASS/FAIL, from the browser snapshot."""
    if not snap:
        err = {"value": None, "status": "ERROR"}
        return {"url": url, "final_url": None, "status_code": None,
                "title": {**err, "length": 0}, "description": {**err, "length": 0},
                "h1": {"count": 0, "value": None, "status": "ERROR"}, "canonical": err}
    title = snap.get("title") or None
    desc = snap.get("meta_description") or None
    h1s = snap.get("h1s") or []
    canonical = snap.get("canonical") or None
    tl, dl = len(title or ""), len(desc or "")
    return {
        "url": url,
        "final_url": snap.get("final_url"),
        "status_code": snap.get("status_code"),
        "title": {"value": title, "length": tl,
                  "status": "FAIL" if tl == 0 or tl > TITLE_MAX else "PASS"},
        "description": {"value": desc, "length": dl,
                        "status": "FAIL" if dl == 0 or dl > DESCRIPTION_MAX else "PASS"},
        "h1": {"count": len(h1s), "value": h1s[0] if h1s else None,
               "status": "PASS" if len(h1s) == 1 else "FAIL"},
        "canonical": {"value": canonical, "status": "PASS" if canonical else "FAIL"},
    }

class _Tools:
    """Tool implementations for one URL. Holds the fetched snapshots."""

    def __init__(self):
        self.snapshots: dict[str, dict] = {}
        self.premium_sd = None
        self.premium_ps = None
        self.pagespeed_key = os.environ.get("PAGESPEED_API_KEY") or None
        try:
            from premium.structured_data import extract_json_ld
            self.premium_sd = extract_json_ld
        except ImportError:
            pass
        if self.pagespeed_key:
            try:
                from premium.pagespeed import check_pagespeed
                self.premium_ps = check_pagespeed
            except ImportError:
                pass

    def definitions(self) -> list[dict]:
        url_param = {
            "type": "object",
            "properties": {"url": {"type": "string", "description": "Absolute page URL"}},
            "required": ["url"],
        }
        defs = [
            {
                "name": "fetch_page",
                "description": "Load the page in a real browser. Returns status code, "
                               "final URL, title, meta description, H1s, canonical, and "
                               "counts of links and JSON-LD blocks.",
                "input_schema": url_param,
            },
            {
                "name": "check_links",
                "description": "Check same-domain links on a fetched page for broken "
                               "status (4xx/5xx). Call fetch_page on the URL first.",
                "input_schema": url_param,
            },
            {
                "name": "check_ai_crawlability",
                "description": "Check if robots.txt, llms.txt and sitemap.xml on a domain "
                               "serve real files or fall back to an HTML page.",
                "input_schema": {
                    "type": "object",
                    "properties": {"domain": {"type": "string", "description": "Bare domain, e.g. example.com"}},
                    "required": ["domain"],
                },
            },
        ]
        if self.premium_sd:
            defs.append({
                "name": "check_structured_data",
                "description": "Validate the JSON-LD blocks on a fetched page. "
                               "Call fetch_page on the URL first.",
                "input_schema": url_param,
            })
        if self.premium_ps:
            defs.append({
                "name": "check_pagespeed",
                "description": "Run Google PageSpeed Insights (mobile and desktop) on a URL.",
                "input_schema": url_param,
            })
        defs.append(SUBMIT_TOOL)
        return defs

    def _need_snapshot(self, url: str) -> dict:
        if url not in self.snapshots:
            raise ValueError(f"No snapshot for {url}. Call fetch_page with this exact URL first.")
        return self.snapshots[url]

    def run(self, name: str, args: dict):
        if name == "fetch_page":
            from core.browser import fetch_page
            url = args["url"]
            snap = fetch_page(url)
            self.snapshots[url] = snap
            return {
                "final_url": snap.get("final_url"),
                "status_code": snap.get("status_code"),
                "title": snap.get("title"),
                "meta_description": snap.get("meta_description"),
                "h1s": snap.get("h1s"),
                "canonical": snap.get("canonical"),
                "link_count": len(snap.get("raw_links") or []),
                "json_ld_count": len(snap.get("json_ld_blocks") or []),
            }
        if name == "check_links":
            from core.linkchecker import check_links
            snap = self._need_snapshot(args["url"])
            return check_links(snap.get("raw_links") or [], snap.get("final_url") or args["url"])
        if name == "check_ai_crawlability":
            from modules.ai_crawlability import check_domain
            return check_domain(args["domain"])
        if name == "check_structured_data" and self.premium_sd:
            snap = self._need_snapshot(args["url"])
            return self.premium_sd(snap.get("json_ld_blocks") or [])
        if name == "check_pagespeed" and self.premium_ps:
            return self.premium_ps(args["url"], self.pagespeed_key)
        raise ValueError(f"Unknown tool: {name}")


# ---------------------------------------------------------------------------
# Agent loop
# ---------------------------------------------------------------------------

def _slug(url: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", url.lower()).strip("-")[:60]


def _length(result: dict, field: str, key: str):
    """A reported number, or None if the model replaced the field with something else."""
    value = result.get(field)
    return value.get(key) if isinstance(value, dict) else None


def _local() -> bool:
    return os.environ.get("AGENT_PROVIDER", "").lower() == "ollama"


def _model_name() -> str:
    if _local():
        from core.local_model import LOCAL_MODEL
        return LOCAL_MODEL
    return MODEL


def _make_client():
    """Returns (client, the exception its calls raise)."""
    if _local():
        import openai
        from core.local_model import LocalClient
        return LocalClient(), openai.APIError
    api_key = os.environ.get("ANTHROPIC_API_KEY")
    if not api_key:
        raise EnvironmentError("ANTHROPIC_API_KEY is not set.")
    return anthropic.Anthropic(api_key=api_key), anthropic.APIError


def _run_tool(tools: _Tools, block, sentry_sdk) -> tuple[str, bool]:
    """Run one tool_use block inside an execute_tool span. Returns (content, is_error)."""
    args_json = json.dumps(block.input, ensure_ascii=False)
    with sentry_sdk.start_span(
        name=f"execute_tool {block.name}",
        attributes={
            "sentry.op": "gen_ai.execute_tool",
            "gen_ai.operation.name": "execute_tool",
            "gen_ai.agent.name": AGENT_NAME,
            "gen_ai.tool.name": block.name,
            "gen_ai.tool.call.arguments": args_json,
        },
    ) as span:
        try:
            result = tools.run(block.name, block.input)
            content = json.dumps(result, ensure_ascii=False, default=str)
            span.set_attribute("gen_ai.tool.call.result", content[:_RESULT_PREVIEW_CHARS])
            return content, False
        except Exception as exc:
            span.status = "error"
            span.set_attribute("sentry.status.message", repr(exc))
            span.set_attribute("error.type", type(exc).__name__)
            return f"Tool error: {exc}", True


def audit_url(url: str) -> dict:
    """Audit one URL with the tool loop. Returns the result dict plus an _agent stats block."""
    import sentry_sdk
    import sentry_sdk.ai

    client, api_error = _make_client()
    model = _model_name()
    tools = _Tools()
    tool_defs = tools.definitions()

    sentry_sdk.ai.set_conversation_id(f"audit_{_slug(url)}_{int(time.time())}")

    # v5: the model has no clock. Without this line it called 2025 and 2026
    # dates "future" in 13 of 38 v4 audits.
    today = datetime.now(timezone.utc).date().isoformat()
    system_prompt = f"Today's date is {today} (UTC).\n\n{_SYSTEM}"

    messages = [{"role": "user", "content": f"Audit this URL: {url}"}]
    stats = {"turns": 0, "tool_calls": 0, "tool_errors": 0,
             "input_tokens": 0, "output_tokens": 0, "stop": None, "tools_called": []}
    started = time.monotonic()

    with sentry_sdk.start_span(
        name=f"invoke_agent {AGENT_NAME}",
        attributes={
            "sentry.op": "gen_ai.invoke_agent",
            "gen_ai.operation.name": "invoke_agent",
            "gen_ai.agent.name": AGENT_NAME,
            "gen_ai.request.model": model,
            "seo.url": url,
            "seo.today": today,
            "gen_ai.input.messages": json.dumps(
                [{"role": "user", "parts": [{"type": "text", "content": messages[0]["content"]}]}]
            ),
        },
    ) as agent_span:
        final_text = None
        while stats["turns"] < MAX_TURNS:
            stats["turns"] += 1
            try:
                msg = client.messages.create(
                    model=model,
                    max_tokens=MAX_TOKENS,
                    system=system_prompt,
                    tools=tool_defs,
                    messages=messages,
                )
            except api_error as exc:
                stats["stop"] = "api_error"
                agent_span.status = "error"
                agent_span.set_attribute("error.type", type(exc).__name__)
                result = _agent_error(url, str(exc))
                break

            stats["input_tokens"] += msg.usage.input_tokens
            stats["output_tokens"] += msg.usage.output_tokens
            messages.append({"role": "assistant", "content": msg.content})

            tool_uses = [b for b in msg.content if b.type == "tool_use"]
            submit = next((b for b in tool_uses if b.name == "submit_audit"), None)
            if submit is not None:
                with sentry_sdk.start_span(
                    name="execute_tool submit_audit",
                    attributes={
                        "sentry.op": "gen_ai.execute_tool",
                        "gen_ai.operation.name": "execute_tool",
                        "gen_ai.agent.name": AGENT_NAME,
                        "gen_ai.tool.name": "submit_audit",
                        "gen_ai.tool.call.arguments": json.dumps(submit.input, ensure_ascii=False)[:_RESULT_PREVIEW_CHARS],
                    },
                ):
                    snap = next(iter(tools.snapshots.values()), None)
                    result = {**measured_fields(url, snap), **dict(submit.input)}
                stats["tool_calls"] += 1
                stats["stop"] = "submitted"
                stats["ignored_tools_with_submit"] = len(tool_uses) - 1
                break

            if msg.stop_reason == "tool_use" and tool_uses:
                results = []
                for block in tool_uses:
                    stats["tools_called"].append(block.name)
                    content, is_error = _run_tool(tools, block, sentry_sdk)
                    stats["tool_calls"] += 1
                    stats["tool_errors"] += int(is_error)
                    results.append({"type": "tool_result", "tool_use_id": block.id,
                                    "content": content, "is_error": is_error})
                messages.append({"role": "user", "content": results})
                continue

            stats["stop"] = msg.stop_reason
            final_text = "".join(b.text for b in msg.content if b.type == "text")
            break
        else:
            stats["stop"] = "turn_limit"

        if final_text is not None:
            # v3: a text reply means the model never called submit_audit.
            # Do not try to rescue JSON from the prose; count it as a failure.
            stats["stop"] = "no_submit"
            agent_span.set_attribute("seo.final_text", final_text[:_RESULT_PREVIEW_CHARS])
            result = _agent_error(url, "Agent replied with text instead of calling submit_audit")
        elif stats["stop"] == "turn_limit":
            result = _agent_error(url, f"Agent hit the {MAX_TURNS}-turn limit")

        if stats["stop"] != "submitted":
            agent_span.status = "error"
            agent_span.set_attribute("error.type", stats["stop"] or "unknown")

        stats["seconds"] = round(time.monotonic() - started, 2)

        # Measurement only: compare what the model reported with what the
        # browser actually saw, so length errors are countable in Sentry.
        snap = next(iter(tools.snapshots.values()), None)
        if snap and stats["stop"] == "submitted":
            truth = {
                "title_length": len(snap.get("title") or ""),
                "description_length": len(snap.get("meta_description") or ""),
                "h1_count": len(snap.get("h1s") or []),
            }
            reported = {
                "title_length": _length(result, "title", "length"),
                "description_length": _length(result, "description", "length"),
                "h1_count": _length(result, "h1", "count"),
            }
            wrong = [k for k in truth if reported[k] != truth[k]]
            stats["truth"], stats["reported"], stats["wrong_fields"] = truth, reported, wrong
            for k in truth:
                agent_span.set_attribute(f"seo.true.{k}", truth[k])
                if reported[k] is not None:
                    agent_span.set_attribute(f"seo.reported.{k}", reported[k])
            agent_span.set_attribute("seo.wrong_field_count", len(wrong))
            flags = result.get("flags")
            stats["bad_input"] = not (isinstance(flags, list) and all(isinstance(f, str) for f in flags))
            text_flags = [f for f in flags if isinstance(f, str)] if isinstance(flags, list) else []
            agent_span.set_attribute("seo.flag_count", len(flags) if isinstance(flags, list) else 0)
            stats["robots_size_flag_count"] = len(robots_size_flags(text_flags))
            agent_span.set_attribute("seo.robots_size_flag_count", stats["robots_size_flag_count"])

        for k in ("turns", "tool_calls", "tool_errors"):
            agent_span.set_attribute(f"seo.{k}", stats[k])
        agent_span.set_attribute("seo.stop", stats["stop"] or "unknown")
        agent_span.set_attribute("gen_ai.output.messages", json.dumps(
            [{"role": "assistant", "parts": [{"type": "text", "content": json.dumps(result)[:_RESULT_PREVIEW_CHARS]}]}]
        ))

    result["audited_at"] = datetime.now(timezone.utc).isoformat()
    result["_agent"] = stats
    return result


def run(urls: list[str]) -> list[dict]:
    from core.tracing import init_sentry, flush

    tracing_on = init_sentry()
    print(f"[agent-audit] model={_model_name()} tracing={'on' if tracing_on else 'off'}")
    if _local():
        from core.local_model import load_model
        load_model()

    out_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "agent-runs")
    os.makedirs(out_dir, exist_ok=True)

    results = []
    for url in urls:
        res = audit_url(url)
        s = res["_agent"]
        print(f"{url} -> stop={s['stop']} turns={s['turns']} tools={s['tool_calls']} "
              f"tool_errors={s['tool_errors']} in={s['input_tokens']} out={s['output_tokens']} "
              f"{s['seconds']}s", flush=True)
        results.append(res)
        if _local():
            # A local batch takes over an hour: keep what is done so far.
            with open(os.path.join(out_dir, "partial.json"), "w", encoding="utf-8") as f:
                json.dump(results, f, indent=2, ensure_ascii=False)
            if len(results) == 5 and statistics.median(r["_agent"]["seconds"] for r in results) > 300:
                print("[agent-audit] stop rule: median of the first 5 audits is over 300 s")
                break

    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    path = os.path.join(out_dir, f"{stamp}.json")
    with open(path, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2, ensure_ascii=False)
    print(f"[agent-audit] saved {path}")
    flush()
    return results


if __name__ == "__main__":
    run(sys.argv[1:] or ["https://dev.to/dannwaneri"])
