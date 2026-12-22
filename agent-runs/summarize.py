"""Recompute the main tables in the Sentry Agent Tracing post from the raw run files.

Usage:  python agent-runs/summarize.py
Each JSON file is one batch of `main.py agent-audit` runs. "truth" is what
Python measured on the page; "reported" is the value in the final audit
(written by Claude in v3, by code from v4). Costs and span times are in Sentry.
"""
import glob
import json
import os
import statistics
import sys

sys.stdout.reconfigure(encoding="utf-8")
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(HERE))

from core.flag_rules import robots_size_flags  # noqa: E402

# Which batch file is which version (one Sentry environment per version).
VERSIONS = {
    "20261212T014435Z.json": "pre-sentry",  # before SENTRY_DSN was set
    "20261212T020155Z.json": "v1",
    "20261212T022606Z.json": "v2",
    "20261212T023318Z.json": "v3-test",
    "20261212T024933Z.json": "v3",
    "20261212T025333Z.json": "v4-test",
    "20261212T030728Z.json": "v4",
    "20261212T032345Z.json": "v5",
    "20261214T040211Z.json": "demo",
    "20261221T051015Z.json": "v6",
    "20261222T034722Z.json": "v7-test",
    "20261222T041525Z.json": "v7",
}


def load(version):
    for name, v in VERSIONS.items():
        if v == version:
            return json.load(open(os.path.join(HERE, name), encoding="utf-8"))
    raise KeyError(version)


def ok(r):
    return r["_agent"].get("stop") == "submitted"


def wrong(r, field):
    a = r["_agent"]
    t, rep = a.get("truth", {}).get(field), a.get("reported", {}).get(field)
    return t is not None and rep is not None and t != rep


def has_future(r):
    return any("future" in f.lower() for f in r.get("flags", []))


def pct(a, b):
    return f"{(b - a) / a * 100:+.0f}%"


print("== Runs per batch file ==")
total = 0
for name, v in VERSIONS.items():
    n = len(json.load(open(os.path.join(HERE, name), encoding="utf-8")))
    total += n
    print(f"  {v:<11} {n:>3}  {name}")
print(f"  total       {total}")

print("\n== 1. Performance (successful runs) ==")
print(f"  {'ver':<4} {'ok':>6} {'median in':>10} {'median out':>11} {'median s':>9} {'total in':>9} {'total out':>10}")
med = {}
for v in ("v3", "v4", "v5", "v6", "v7"):
    runs = load(v)
    good = [r["_agent"] for r in runs if ok(r)]
    mi = statistics.median(a["input_tokens"] for a in good)
    mo = statistics.median(a["output_tokens"] for a in good)
    ms = statistics.median(a["seconds"] for a in good)
    med[v] = (mi, mo)
    ti = sum(a["input_tokens"] for a in good)
    to = sum(a["output_tokens"] for a in good)
    print(f"  {v:<4} {len(good):>3}/{len(runs):<2} {mi:>10,.0f} {mo:>11,.0f} {ms:>9.1f} {ti:>9,} {to:>10,}")
lost_in = sum(r["_agent"]["input_tokens"] for r in load("v3") if not ok(r))
lost_out = sum(r["_agent"]["output_tokens"] for r in load("v3") if not ok(r))
print(f"  v3 tokens spent by the 14 lost runs: {lost_in:,} in / {lost_out:,} out")
print(f"  v3 -> v4 median tokens: in {pct(med['v3'][0], med['v4'][0])}, out {pct(med['v3'][1], med['v4'][1])}")

v2 = load("v2")[0]["_agent"]
print(f"  v2 -> v3 median input tokens: {pct(v2['input_tokens'], med['v3'][0])}  (v2 is 1 run)")

print("\n== v3 runs lost (network) ==")
lost = [r for r in load("v3") if not ok(r)]
timeouts = sum("timed out" in " ".join(r["flags"]).lower() for r in lost)
print(f"  lost {len(lost)}: {timeouts} timeouts, {len(lost) - timeouts} connection errors")

print("\n== 3. Claude counting characters (v3) ==")
v3 = [r for r in load("v3") if ok(r)]
for field in ("title_length", "description_length"):
    bad = [r for r in v3 if wrong(r, field)]
    diffs = sorted({r["_agent"]["reported"][field] - r["_agent"]["truth"][field] for r in bad})
    print(f"  {field:<19} wrong in {len(bad)}/{len(v3)}   reported minus true: {diffs}")

print("\n== v3 vs v4 on the URLs that finished in both ==")
v3_by = {r["url"]: r for r in v3}
v4_by = {r["url"]: r for r in load("v4") if ok(r)}
both = sorted(set(v3_by) & set(v4_by))
for name, by in (("v3", v3_by), ("v4", v4_by)):
    n = sum(wrong(by[u], "title_length") or wrong(by[u], "description_length") for u in both)
    print(f"  {name}: runs with a wrong title or description length: {n}/{len(both)}")

print("\n== 4. 'Future' date flags ==")
for v in ("v4", "v5"):
    runs = [r for r in load(v) if ok(r)]
    audits = sum(has_future(r) for r in runs)
    flags = sum(sum("future" in f.lower() for f in r["flags"]) for r in runs)
    print(f"  {v}: {audits}/{len(runs)} audits with a 'future' flag, {flags} such flags")
print("  (Which v5 'future' flags are still false was checked by hand against each date.)")

print("\n== 5. robots.txt size flags ==")
for v in ("v3", "v4", "v5", "v6", "v7"):
    runs = [r for r in load(v) if ok(r)]
    hits = sum(bool(robots_size_flags(r["flags"])) for r in runs)
    print(f"  {v}: {hits}/{len(runs)} audits")
print("  (Matches the word rule in core/flag_rules.py. What each match says: agent-runs/v6-result.md)")

print("\n== wrong_field_count per run, by version ==")
for v in ("v3", "v4", "v5", "demo", "v6", "v7"):
    runs = [r for r in load(v) if ok(r)]
    wf = [len(r["_agent"].get("wrong_fields") or []) for r in runs]
    print(f"  {v:<5} average {statistics.mean(wf):.2f} over {len(runs)} runs")

print("\n== What finished audits contain, Claude v6 and Gemma v7 ==")
for v in ("v6", "v7"):
    rs = [r for r in load(v) if ok(r)]
    # The prompt: human_review is true if status_code >= 400 or a tool failed.
    due = [(r["status_code"] or 999) >= 400 or r["_agent"]["tool_errors"] > 0 for r in rs]
    said = [bool(r["human_review"]) for r in rs]
    print(f"  {v}: {sum(len(r['flags']) for r in rs)} flags, {sum(not r['flags'] for r in rs)} audits with none; "
          f"human_review true in {sum(said)}, due in {sum(due)}, right in {sum(a == b for a, b in zip(said, due))}/{len(rs)}")
skipped = [r for r in load("v7") if "check_ai_crawlability" not in r["_agent"]["tools_called"]]
print(f"  v7: {len(skipped)} audits never called check_ai_crawlability")
