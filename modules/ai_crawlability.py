"""
AI Crawlability Checker

Checks whether a domain's robots.txt, llms.txt, and sitemap.xml actually
serve as real text files, or silently fall through to an HTML page (a SPA
catch-all swallowing the request and returning the homepage shell instead).

This is the bug class a DEV.to commenter (RileyCraig14) caught on
dannwaneri.com and naija-vpn.com in August 2026: both robots.txt and
llms.txt on dannwaneri.com were returning the full ~35KB homepage HTML,
and naija-vpn.com/llms.txt did the same. Fixed in both repos; this module
generalizes the check so it can run against any domain, not just those two.

Two modes:
  - Direct: check specific domains you give it
  - Discovery: pull a real sample of domains from SearchApi's Google engine
    for a set of queries, then check all of them — this is what makes the
    prevalence numbers mean something beyond "it happened to me once"

A missing file (404) is not counted as broken — most sites don't have an
llms.txt yet, and that's a different problem from this one. The bug this
module catches is specifically: HTTP 200, but the body is an HTML page
instead of the plain-text file that was requested.

Requires a SearchApi key for discovery mode only (direct mode is plain
HTTP, no SearchApi needed):
  export SEARCHAPI_KEY="your-key-here"

Usage:
  python main.py ai-crawlability --domains dannwaneri.com,naija-vpn.com
  python main.py ai-crawlability --discover "best serp api,ai agent framework" --max-domains 20 [--project NAME]
"""

import time
from datetime import datetime, timezone
from pathlib import Path

import httpx


_FILES = ("robots.txt", "llms.txt", "sitemap.xml")
_TIMEOUT = 15
_ROBOTS_TEXT_CAP = 2000  # characters of robots.txt returned to the caller
_INTER_DOMAIN_DELAY = 0.5  # seconds, be polite to the domains being checked


def _looks_like_html(body: str) -> bool:
    head = body[:500].strip().lower()
    return head.startswith("<!doctype html") or "<html" in head[:200]


def _check_file(domain: str, filename: str) -> dict:
    url = f"https://{domain}/{filename}"
    result = {
        "file": filename,
        "url": url,
        "status": "error",  # "ok" | "missing" | "html_fallback" | "error"
        "status_code": None,
        "content_type": None,
        "size": None,
        "error": None,
    }

    try:
        response = httpx.get(url, timeout=_TIMEOUT, follow_redirects=True)
        result["status_code"] = response.status_code
        result["content_type"] = response.headers.get("content-type", "")
        result["size"] = len(response.content)

        if response.status_code == 404:
            result["status"] = "missing"
        elif response.status_code != 200:
            result["status"] = "error"
            result["error"] = f"HTTP {response.status_code}"
        elif _looks_like_html(response.text):
            result["status"] = "html_fallback"
        else:
            result["status"] = "ok"
            # v6: return the robots.txt text, not only its size. With the size
            # alone, the audit agent flagged a correct 67-byte file as suspicious.
            if filename == "robots.txt":
                result["text"] = response.text[:_ROBOTS_TEXT_CAP]
                result["text_truncated"] = len(response.text) > _ROBOTS_TEXT_CAP

    except httpx.RequestError as exc:
        result["error"] = f"Request error: {exc}"
    except Exception as exc:
        result["error"] = str(exc)

    return result


def check_domain(domain: str) -> dict:
    """Check robots.txt, llms.txt, and sitemap.xml for one domain."""
    files = {f: _check_file(domain, f) for f in _FILES}
    broken = [f for f, r in files.items() if r["status"] == "html_fallback"]
    return {
        "domain": domain,
        "files": files,
        "broken": broken,
        "any_broken": bool(broken),
    }


def discover_domains(queries: list[str], max_domains: int) -> list[str]:
    from modules.searchapi_client import query_google_domains

    seen = set()
    domains = []
    for q in queries:
        print(f"[crawl] Discovering domains for: {q}")
        result = query_google_domains(q, max_results=max_domains)
        if result.get("error"):
            print(f"[crawl]   ERROR: {result['error']}")
            continue
        for d in result["domains"]:
            if d not in seen:
                seen.add(d)
                domains.append(d)
        if len(domains) >= max_domains:
            break
        time.sleep(_INTER_DOMAIN_DELAY)

    return domains[:max_domains]


def _write_report(results: list[dict], report_path: Path, source_note: str) -> None:
    total = len(results)
    broken = [r for r in results if r["any_broken"]]
    pct = round(len(broken) / total * 100) if total else 0

    lines = [
        "# AI Crawlability Report",
        "",
        f"**Generated:** {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC')}",
        f"**Domains checked:** {total}",
        f"**Domain source:** {source_note}",
        f"**Broken (HTML fallback on robots.txt/llms.txt/sitemap.xml):** {len(broken)}/{total} ({pct}%)",
        "",
        "## Per-Domain Results",
        "",
        "| Domain | robots.txt | llms.txt | sitemap.xml |",
        "|--------|------------|----------|-------------|",
    ]

    _SYMBOLS = {"ok": "✓", "missing": "—", "html_fallback": "⚠ HTML", "error": "✗"}
    for r in results:
        cells = [_SYMBOLS.get(r["files"][f]["status"], "?") for f in _FILES]
        lines.append(f"| {r['domain']} | " + " | ".join(cells) + " |")

    if broken:
        lines += ["", "## Broken Domains — Detail", ""]
        for r in broken:
            lines.append(f"**{r['domain']}**")
            for f in r["broken"]:
                info = r["files"][f]
                lines.append(
                    f"- `{f}`: HTTP {info['status_code']}, "
                    f"{info['content_type']}, {info['size']} bytes of HTML instead of the real file"
                )
            lines.append("")

    lines += [
        "## Legend",
        "",
        "- ✓ — real file, correct content",
        "- — — missing (404), not counted as broken — most sites don't have llms.txt yet",
        "- ⚠ HTML — HTTP 200 but the body is an HTML page, not the requested text file (the bug)",
        "- ✗ — request failed for another reason",
    ]

    report_path.write_text("\n".join(lines), encoding="utf-8")


def run(
    domains: list[str] | None = None,
    discover_queries: list[str] | None = None,
    max_domains: int = 20,
    project_dir: str | None = None,
) -> list[dict]:
    if domains:
        target_domains = domains
        source_note = f"{len(domains)} domain(s) given directly"
    elif discover_queries:
        target_domains = discover_domains(discover_queries, max_domains)
        source_note = f"Google organic results via SearchApi for: {', '.join(discover_queries)}"
    else:
        raise ValueError("Provide --domains or --discover")

    print(f"[crawl] Checking {len(target_domains)} domain(s)...")

    results = []
    for i, domain in enumerate(target_domains, 1):
        print(f"[crawl] [{i}/{len(target_domains)}] {domain}")
        result = check_domain(domain)
        results.append(result)

        if result["any_broken"]:
            print(f"[crawl]   BROKEN: {', '.join(result['broken'])}")
        else:
            print(f"[crawl]   clean")

        if i < len(target_domains):
            time.sleep(_INTER_DOMAIN_DELAY)

    out_dir = Path(project_dir) if project_dir else Path(".")
    out_dir.mkdir(parents=True, exist_ok=True)
    report_path = out_dir / "ai-crawlability.md"
    _write_report(results, report_path, source_note)

    broken_count = len([r for r in results if r["any_broken"]])
    print(f"[crawl] Done. {broken_count}/{len(results)} broken. Report: {report_path}")

    return results
