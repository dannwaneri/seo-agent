"""
SearchApi.io AI Engine Client

Shared client for querying AI answer engines (ChatGPT, Gemini, Perplexity,
Bing Copilot) through SearchApi.io's unified /api/v1/search endpoint.

This is a different company from SerpApi (used by serp_features.py for
classic Google SERP feature detection) — keep the two clients and their
API keys separate.

Requires a SearchApi key (credits provided via the Developer Ambassador
program): https://www.searchapi.io/
  export SEARCHAPI_KEY="your-key-here"
"""

import os

import httpx


_ENDPOINT = "https://www.searchapi.io/api/v1/search"

ENGINES = ("chatgpt", "gemini", "perplexity", "bing_copilot")


def get_api_key() -> str:
    key = os.environ.get("SEARCHAPI_KEY") or os.environ.get("SEARCHAPI_API_KEY")
    if not key:
        raise EnvironmentError(
            "SEARCHAPI_KEY is not set.\n"
            "Export it before running:\n"
            "  export SEARCHAPI_KEY=your-key-here\n"
            "Or add it to your .env file."
        )
    return key


def query_engine(engine: str, query: str, api_key: str | None = None, timeout: float = 30) -> dict:
    """
    Query one AI answer engine through SearchApi.io.

    Returns a normalized dict:
      {
        "engine": engine,
        "query": query,
        "answer_text": str | None,      # markdown-formatted answer
        "reference_links": list[dict],  # raw reference_links from the API
        "error": str | None,
      }

    Each reference_links entry carries at least "link"; most engines also
    include "title", "source", and "snippet" — field names vary slightly
    by engine, so treat them as best-effort rather than a fixed schema.
    """
    if engine not in ENGINES:
        raise ValueError(f"Unknown engine '{engine}'. Choose from: {', '.join(ENGINES)}")

    api_key = api_key or get_api_key()
    result = {
        "engine": engine,
        "query": query,
        "answer_text": None,
        "reference_links": [],
        "error": None,
    }

    params = {
        "engine": engine,
        "q": query,
        "api_key": api_key,
    }
    if engine == "chatgpt":
        # ChatGPT only cites live web sources when web_search is explicitly enabled.
        params["web_search"] = "true"

    try:
        response = httpx.get(_ENDPOINT, params=params, timeout=timeout)
        response.raise_for_status()
        data = response.json()

        status = data.get("search_metadata", {}).get("status")
        if status and status != "Success":
            result["error"] = f"SearchApi error: {data.get('error', status)}"
            return result

        result["answer_text"] = data.get("markdown")
        result["reference_links"] = data.get("reference_links", [])

    except httpx.HTTPStatusError as exc:
        result["error"] = f"HTTP {exc.response.status_code}: {exc.response.text[:200]}"
    except httpx.RequestError as exc:
        result["error"] = f"Request error: {exc}"
    except Exception as exc:
        result["error"] = str(exc)

    return result


def query_google_domains(query: str, api_key: str | None = None, max_results: int = 10, timeout: float = 30) -> dict:
    """
    Query SearchApi's Google engine and return the organic-result domains for a query.

    Unlike query_engine(), this hits engine=google (classic search, not an AI
    answer engine), so it isn't in ENGINES. Used for domain discovery, not
    citation checking.

    Returns:
      {"query": query, "domains": [str, ...], "error": str | None}

    domains are deduplicated, lowercased, host-only (no scheme/path), in
    ranking order, capped at max_results.
    """
    api_key = api_key or get_api_key()
    result = {"query": query, "domains": [], "error": None}

    params = {"engine": "google", "q": query, "api_key": api_key}

    try:
        response = httpx.get(_ENDPOINT, params=params, timeout=timeout)
        response.raise_for_status()
        data = response.json()

        status = data.get("search_metadata", {}).get("status")
        if status and status != "Success":
            result["error"] = f"SearchApi error: {data.get('error', status)}"
            return result

        seen = set()
        domains = []
        for item in data.get("organic_results", []):
            link = item.get("link") or ""
            host = link.split("//")[-1].split("/")[0].lower()
            host = host[4:] if host.startswith("www.") else host
            if host and host not in seen:
                seen.add(host)
                domains.append(host)
            if len(domains) >= max_results:
                break
        result["domains"] = domains

    except httpx.HTTPStatusError as exc:
        result["error"] = f"HTTP {exc.response.status_code}: {exc.response.text[:200]}"
    except httpx.RequestError as exc:
        result["error"] = f"Request error: {exc}"
    except Exception as exc:
        result["error"] = str(exc)

    return result


def domain_cited(result: dict, domain: str) -> tuple[bool, list[dict]]:
    """
    Check whether `domain` appears among a query_engine() result's reference_links.
    Returns (cited: bool, matching reference_link dicts).
    """
    domain_clean = domain.replace("https://", "").replace("http://", "").rstrip("/").lower()
    matches = [
        link
        for link in result.get("reference_links", [])
        if domain_clean in (link.get("link") or "").lower()
        or domain_clean in (link.get("source") or "").lower()
    ]
    return bool(matches), matches
