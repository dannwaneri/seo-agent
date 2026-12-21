# v6 plan, written before the run

## The bug
`check_ai_crawlability` returned the status, content type and size of robots.txt,
but not its text. Checked on 2026-12-21 in Sentry, environment `v5-today-date`:
38 `check_ai_crawlability` spans, and the results that were opened show
`"size": 67` or `"size": 70` and no text.

Claude then asked the reader to check that the small file does not block crawlers.
The naija-vpn.com file is 67 bytes: allow all, plus the sitemap line.

## The change
The tool now also returns the robots.txt text, up to 2,000 characters, and says if
the text was cut. The prompt and the tool descriptions are the same as in v5.

## The count
A flag is a candidate if it matches `robots` and `\d+[ -]bytes|small|minimal`,
ignoring case (`core/flag_rules.py`). An audit counts once.

| Version | Audits with a candidate flag |
|---|---|
| v3 | 9 of 24 |
| v4 | 14 of 38 |
| v5 | 18 of 38 |

v4 to v5 moved by 4 with no change to this tool. On the same page, the flag came
or went in 12 of 38 pairs. So a small drop proves nothing.

## Reading by hand
Every v6 flag that names robots.txt is read, also those the word rule misses.
- **Baseless:** it asks the reader to check something the returned text already
  shows, calls the file suspicious only because it is small, or is false.
- **Supported:** the returned text supports it.
- A plain note that the file is fine is neither.

## Pass rule
Audits with at least one baseless robots.txt flag, out of 38 finished audits:

| Result | Verdict |
|---|---|
| 0 to 4 | The fix worked |
| 5 to 8 | Partial: report as not proven |
| 9 or more | The fix failed |

Why 4: against the lower of the two earlier counts (v4, 14 of 38), 4 of 38 has a
one-sided Fisher exact p of 0.007. 8 of 38 has p of 0.10.

If fewer than 34 of the 38 audits finish, there is no verdict.
The word-rule count is reported too, whatever the verdict is.

## Known differences from v5, other than this fix
- The link checker fix (`cf093ea`) was made after v5, so v6 also has it. The demo run
  already had that fix and still showed the robots.txt flag (1 run).
- The date in the prompt is the day of the run.
- Three naija-vpn.com pages got structured data after v5.
- The robots.txt sizes for naija-vpn.com (67) and dannwaneri.com (70) are the same as in v5.
