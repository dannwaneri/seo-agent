"""Recount title and description lengths without the agent's code path.

Since v4, seo.wrong_field_count compares len() with len() on the same browser
snapshot, so 0 is expected. This script is a separate check:
- raw HTML over HTTP, no browser
- characters counted from UTF-8 bytes, no len()

It downloads the live pages, so a page that changed after the run can differ.
Result on 2026-12-26 against the v6 run: 38/38 titles, 38/38 descriptions match.

Usage: python agent-runs/independent_recount.py [run file]
"""
import html
import json
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

V6_RUN = Path(__file__).with_name("20261221T051015Z.json")
HEADERS = {"User-Agent": "Mozilla/5.0 Chrome/131", "Accept": "text/html"}


def count_chars(text: str) -> int:
    """Count every UTF-8 byte that starts a character."""
    return sum((b & 0xC0) != 0x80 for b in text.encode("utf-8"))


def download(url: str) -> str | None:
    for _ in range(2):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=12) as resp:
                return resp.read().decode("utf-8", "replace")
        except OSError:
            time.sleep(1)
    return None


def raw_title(page: str) -> str | None:
    m = re.search(r"<title[^>]*>(.*?)</title>", page, re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(m[1])).strip() if m else None


def raw_description(page: str) -> str | None:
    for tag in re.findall(r"<meta\b[^>]*>", page, re.I):
        if re.search(r"""name\s*=\s*["']?description["'\s>]""", tag, re.I):
            m = re.search(r"""content\s*=\s*(["'])(.*?)\1""", tag, re.S | re.I)
            return html.unescape(m[2]) if m else None
    return None


def main() -> int:
    sys.stdout.reconfigure(encoding="utf-8")
    run = Path(sys.argv[1]) if len(sys.argv) > 1 else V6_RUN
    audits = json.loads(run.read_text(encoding="utf-8"))
    with ThreadPoolExecutor(6) as pool:
        pages = list(pool.map(download, [a["url"] for a in audits]))

    all_match = True
    for field, extract in (("title", raw_title), ("description", raw_description)):
        match = 0
        for audit, page in zip(audits, pages):
            text = extract(page) if page else None
            count = count_chars(text) if text is not None else None
            saved = audit[field]["length"]
            if count == saved:
                match += 1
            else:
                print(f"  {field} differs: {audit['url']} recount={count} saved={saved}")
        print(f"{field}: {match}/{len(audits)} match")
        all_match &= match == len(audits)
    return 0 if all_match else 1


if __name__ == "__main__":
    sys.exit(main())
