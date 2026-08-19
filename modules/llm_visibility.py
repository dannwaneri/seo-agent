"""
LLM Visibility Checker

Checks whether your domain gets cited across AI answer engines for your
target queries. Tells you: is your content visible in AI-generated answers?

Claude is queried directly via the Anthropic API and checked against its
training-data knowledge. ChatGPT, Gemini, Perplexity, and Bing Copilot are
queried live through SearchApi.io and checked against their cited web
sources — see modules/searchapi_client.py.

Usage:
  python main.py llm-visibility --domain dannwaneri.com --queries queries.txt [--project NAME]
  python main.py llm-visibility --domain naija-vpn.com --queries gsc-export.csv [--engines chatgpt,gemini]
"""

import os
import re
import time
from datetime import datetime, timezone
from pathlib import Path

import anthropic


_MODEL = "claude-haiku-4-5-20251001"

_SYSTEM_PROMPT = (
    "You are a knowledgeable assistant. Answer the user's question directly and "
    "helpfully. If you know of specific websites, tools, articles, or resources "
    "that are genuinely relevant and useful for the topic, mention them by name "
    "and include their URL when you know it."
)

ALL_ENGINES = ("claude", "chatgpt", "gemini", "perplexity", "bing_copilot")

_ENGINE_LABELS = {
    "claude": "Claude",
    "chatgpt": "ChatGPT",
    "gemini": "Gemini",
    "perplexity": "Perplexity",
    "bing_copilot": "Copilot",
}


def _query_claude(query: str, domain: str, client: anthropic.Anthropic) -> dict:
    result = {
        "engine": "claude",
        "query": query,
        "mentioned": False,
        "mention_context": None,
        "response_excerpt": None,
        "error": None,
    }

    try:
        message = client.messages.create(
            model=_MODEL,
            max_tokens=1024,
            system=_SYSTEM_PROMPT,
            messages=[{"role": "user", "content": query}],
        )
        try:
            from core.attestation_setup import record as _record_fingerprint
            _record_fingerprint(message, module_name="llm_visibility", model_fallback=_MODEL)
        except Exception:
            pass  # instrumentation can never break the agent
        response_text = message.content[0].text
        result["response_excerpt"] = (
            response_text[:400] + "..." if len(response_text) > 400 else response_text
        )

        domain_clean = re.sub(r"https?://", "", domain).rstrip("/")
        match = re.search(
            r".{0,120}" + re.escape(domain_clean) + r".{0,120}",
            response_text,
            re.IGNORECASE,
        )
        if match:
            result["mentioned"] = True
            result["mention_context"] = f"...{match.group(0)}..."

    except anthropic.APIError as exc:
        result["error"] = f"API error: {exc}"

    return result


def _query_searchapi_engine(engine: str, query: str, domain: str) -> dict:
    from modules.searchapi_client import query_engine, domain_cited

    result = {
        "engine": engine,
        "query": query,
        "mentioned": False,
        "mention_context": None,
        "error": None,
    }

    api_result = query_engine(engine, query)
    if api_result.get("error"):
        result["error"] = api_result["error"]
        return result

    cited, matches = domain_cited(api_result, domain)
    if cited:
        result["mentioned"] = True
        top = matches[0]
        label = top.get("title") or top.get("source") or "cited"
        link = top.get("link")
        result["mention_context"] = f"{label} — {link}" if link else label

    return result


def _load_queries(queries_input: str, max_queries: int) -> list[str]:
    p = Path(queries_input)
    if not p.exists():
        raise FileNotFoundError(f"Queries file not found: {queries_input}")

    if queries_input.endswith(".csv"):
        from modules.gsc_insights import load_gsc_csv

        rows = load_gsc_csv(queries_input, min_impressions=1)
        rows.sort(key=lambda r: r["impressions"], reverse=True)
        return [r["query"] for r in rows[:max_queries]]

    return [
        line.strip()
        for line in p.read_text(encoding="utf-8").splitlines()
        if line.strip() and not line.startswith("#")
    ][:max_queries]


def _write_report(
    results_by_engine: dict[str, list[dict]],
    queries: list[str],
    domain: str,
    report_path: Path,
) -> None:
    engines = list(results_by_engine.keys())

    lines = [
        "# LLM Visibility Report",
        "",
        f"**Domain:** {domain}  ",
        f"**Queries checked:** {len(queries)}  ",
        f"**Engines:** {', '.join(_ENGINE_LABELS.get(e, e) for e in engines)}  ",
        f"**Generated:** {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        "",
        "## Visibility By Engine",
        "",
    ]

    for engine in engines:
        results = results_by_engine[engine]
        errors = [r for r in results if r.get("error")]
        checked = [r for r in results if not r.get("error")]
        mentioned = [r for r in checked if r.get("mentioned")]
        pct = round(len(mentioned) / len(checked) * 100) if checked else 0
        suffix = f", {len(errors)} error(s)" if errors else ""
        lines.append(f"- **{_ENGINE_LABELS.get(engine, engine)}:** {len(mentioned)}/{len(checked)} ({pct}%){suffix}")

    lines += ["", "## Citation Matrix", ""]
    lines.append("| Query | " + " | ".join(_ENGINE_LABELS.get(e, e) for e in engines) + " |")
    lines.append("|-------|" + "|".join(["---"] * len(engines)) + "|")

    by_query: dict[str, dict[str, dict]] = {q: {} for q in queries}
    for engine in engines:
        for r in results_by_engine[engine]:
            by_query.setdefault(r["query"], {})[engine] = r

    for q in queries:
        cells = []
        for engine in engines:
            r = by_query.get(q, {}).get(engine, {})
            if r.get("error"):
                cells.append("⚠")
            elif r.get("mentioned"):
                cells.append("✓")
            else:
                cells.append("—")
        lines.append(f"| {q} | " + " | ".join(cells) + " |")

    lines += ["", "## Mention Details", ""]
    for engine in engines:
        mentioned_results = [r for r in results_by_engine[engine] if r.get("mentioned")]
        if not mentioned_results:
            continue
        lines.append(f"### {_ENGINE_LABELS.get(engine, engine)} ({len(mentioned_results)})")
        lines.append("")
        for r in mentioned_results:
            lines.append(f"**Query:** {r['query']}")
            if r.get("mention_context"):
                lines.append(f"**Context:** `{r['mention_context']}`")
            lines.append("")

    error_results = [
        (engine, r) for engine in engines for r in results_by_engine[engine] if r.get("error")
    ]
    if error_results:
        lines += ["## Errors", ""]
        for engine, r in error_results:
            lines.append(f"- **[{_ENGINE_LABELS.get(engine, engine)}] {r['query']}**: {r['error']}")
        lines.append("")

    lines += [
        "## What To Do",
        "",
        "**No engines mention you:** none of these engines' knowledge or index includes enough of",
        "your content yet. Publish direct-answer articles for each query, get external links, and",
        "give it time.",
        "",
        "**Some engines mention you, others don't:** each engine draws on different sources —",
        "Claude on training data, the others on live web search via SearchApi. Compare the",
        "'Mention Details' sections to see which content format each engine actually cites.",
        "",
        "**Most or all engines mention you:** strong cross-engine visibility. Protect it by keeping",
        "content up to date and expanding into adjacent queries.",
        "",
        "> Note: Claude uses Claude Haiku with a training cutoff — recently published content may",
        "> not appear yet. ChatGPT, Gemini, Perplexity, and Copilot are queried live via SearchApi",
        "> and reflect the current web. Re-run quarterly for either kind of drift.",
    ]

    report_path.write_text("\n".join(lines), encoding="utf-8")


def run(
    domain: str,
    queries_input: str,
    project_dir: str | None = None,
    max_queries: int = 20,
    engines: list[str] | None = None,
) -> dict[str, list[dict]]:
    engines = list(engines) if engines else list(ALL_ENGINES)
    unknown = [e for e in engines if e not in ALL_ENGINES]
    if unknown:
        raise ValueError(f"Unknown engine(s): {', '.join(unknown)}. Choose from: {', '.join(ALL_ENGINES)}")

    claude_client = None
    if "claude" in engines:
        api_key = os.environ.get("ANTHROPIC_API_KEY")
        if not api_key:
            raise EnvironmentError("ANTHROPIC_API_KEY is not set")
        claude_client = anthropic.Anthropic(api_key=api_key)

    searchapi_engines = [e for e in engines if e != "claude"]
    if searchapi_engines:
        from modules.searchapi_client import get_api_key
        get_api_key()  # fail fast if SEARCHAPI_KEY is missing and it's actually needed

    queries = _load_queries(queries_input, max_queries)

    print(f"[llm-vis] Checking {len(queries)} queries across {len(engines)} engine(s) for '{domain}'...")

    results_by_engine: dict[str, list[dict]] = {engine: [] for engine in engines}

    for i, query in enumerate(queries, 1):
        print(f"[llm-vis] [{i}/{len(queries)}] {query}")
        for engine in engines:
            if engine == "claude":
                result = _query_claude(query, domain, claude_client)
            else:
                result = _query_searchapi_engine(engine, query, domain)

            results_by_engine[engine].append(result)

            if result.get("error"):
                print(f"[llm-vis]   [{_ENGINE_LABELS.get(engine, engine)}] ERROR: {result['error']}")
            elif result["mentioned"]:
                print(f"[llm-vis]   [{_ENGINE_LABELS.get(engine, engine)}] MENTIONED")
            else:
                print(f"[llm-vis]   [{_ENGINE_LABELS.get(engine, engine)}] not mentioned")

            time.sleep(0.5)

    out_dir = Path(project_dir) if project_dir else Path(".")
    out_dir.mkdir(parents=True, exist_ok=True)
    report_path = out_dir / "llm-visibility.md"
    _write_report(results_by_engine, queries, domain, report_path)

    scores = {}
    for engine in engines:
        results = results_by_engine[engine]
        checked = [r for r in results if not r.get("error")]
        mentioned = [r for r in checked if r.get("mentioned")]
        scores[engine] = round(len(mentioned) / len(checked) * 100) if checked else 0

    score_summary = ", ".join(f"{_ENGINE_LABELS.get(e, e)}: {s}%" for e, s in scores.items())
    print(f"[llm-vis] Done. {score_summary}. Report: {report_path}")

    return results_by_engine
