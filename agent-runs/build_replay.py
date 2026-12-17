"""Build the data file for the replay page (docs/index.html).

Usage:  python agent-runs/build_replay.py
Copies the finished v3, v4 and v5 audits from the raw run files into
docs/runs.js. Nothing is recalculated except the check at the end.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "docs", "runs.js")
FILES = {
    "v3": "20261212T024933Z.json",
    "v4": "20261212T030728Z.json",
    "v5": "20261212T032345Z.json",
}

data = {}
for version, name in FILES.items():
    with open(os.path.join(HERE, name), encoding="utf-8") as f:
        runs = json.load(f)
    rows = []
    for r in runs:
        a = r["_agent"]
        if a.get("stop") != "submitted":
            continue
        fields = {}
        for field in ("title", "description"):
            text = r[field].get("value") or ""
            true = a["truth"][f"{field}_length"]
            fields[field] = {
                "text": text,
                "said": a["reported"][f"{field}_length"],
                "true": true,
                # False if the audit's copy of the text is not the measured one.
                "countable": len(text) == true,
            }
        rows.append({
            "url": r["url"], **fields, "flags": r.get("flags", []),
            "tools": a["tool_calls"], "seconds": a["seconds"],
            "tokens_in": a["input_tokens"], "tokens_out": a["output_tokens"],
        })
    data[version] = {"file": name, "started": len(runs), "runs": rows}

with open(OUT, "w", encoding="utf-8", newline="\n") as f:
    f.write("// Made by agent-runs/build_replay.py from the raw run files.\n")
    f.write("const DATA = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\n")

for v, d in data.items():
    wrong = {k: sum(r[k]["said"] != r[k]["true"] for r in d["runs"]) for k in ("title", "description")}
    odd = [(r["url"], k) for r in d["runs"] for k in ("title", "description") if not r[k]["countable"]]
    print(v, f"{len(d['runs'])}/{d['started']} finished, wrong:", wrong, "text differs:", odd)
