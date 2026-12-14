"""Print the newest agent-audit result: measured fields, then the agent's flags.
agent-runs/ is gitignored, so this helper stays local (made for the demo video)."""
import glob
import json
import sys

sys.stdout.reconfigure(encoding="utf-8")
path = sorted(glob.glob("agent-runs/*.json"))[-1]
r = json.load(open(path, encoding="utf-8"))[0]
print(r["url"])
print("  measured in code:")
for k in ("title", "description"):
    print(f"    {k:<12} {r[k]['length']:>4} chars  {r[k]['status']}")
print(f"    {'h1':<12} {r['h1']['count']:>4} found  {r['h1']['status']}")
print(f"    {'canonical':<12}            {r['canonical']['status']}")
print(f"  flags from the agent ({len(r['flags'])}):")
for f in r["flags"]:
    print("    -", f.split(":")[0])
