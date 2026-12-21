# v6 result, judged by v6-plan.md

Run file: `20261221T051015Z.json`. 38 of 38 audits finished, 0 tool errors, same URLs
and order as v5. Sentry environment: `v6-robots-text`. Code: `9ab3169`.

**Verdict: the fix worked.** 1 of 38 audits has a baseless robots.txt flag (rule: 0 to 4).

| Version | Word rule | Baseless, read by hand |
|---|---|---|
| v3 | 9 of 24 | 8 of 24 |
| v4 | 14 of 38 | 14 of 38 |
| v5 | 18 of 38 | 19 of 38 |
| v6 | 7 of 38 | 1 of 38 |

- v3: the word rule also matched "robots.txt present and valid (70 bytes)", which is a plain note.
- v5 and v6: the word rule missed one hashnode.com flag each, because it gives no size.

## The word rule alone does not prove the fix
7 of 38 against v4's 14 of 38 has a one-sided Fisher exact p of 0.06.
The proof is what the flags say, so all of them are here.

## The 7 word-rule matches in v6
Every one describes the file correctly, so they are not baseless. They are still weak
advice: an allow-all robots.txt is fine for these sites.

1. dannwaneri.com/ai-agents/: "Very minimal — only 'Allow: /' with no Disallow rules or crawl-delay; consider adding explicit Disallow for any private/admin paths."
2. dannwaneri.com/mcp-servers/: "robots.txt is very minimal (Allow: / only) — consider adding explicit Disallow rules for any private paths or staging areas if applicable"
3. naija-vpn.com/cleva-vs-geegpay: "robots.txt is minimal (only 67 bytes, universal Allow) with no crawl-delay or bot-specific rules — not an error but worth reviewing for future bot management."
4. naija-vpn.com/fiverr-upwork-payment-nigeria: "robots.txt 'Allow: /' directive is redundant (it is the default) and the file is very minimal (67 bytes) — no crawl-rate or disallow rules are defined"
5. naija-vpn.com/vpn-for-mtn-nigeria: "THIN robots.txt: robots.txt is only 67 bytes with a blanket Allow and no Disallow rules — no crawl-budget management or protection of admin/staging paths is in place."
6. naija-vpn.com/nordvpn-nigeria-review: "robots.txt is minimal (Allow: / only) with no fine-grained crawl controls — consider disallowing admin/low-value paths if they exist"
7. naija-vpn.com/privacy: "robots.txt is very minimal (67 bytes) with no disallow rules — acceptable, but no crawl budget protection is in place for any thin/duplicate pages"

Numbers 3 and 5 are the closest calls. If both count as baseless, the result is 3 of 38,
and the verdict does not change.

## The 1 baseless flag
hashnode.com/@dannwaneri: "robots.txt explicitly sets 'ai-train=no', meaning AI training
crawlers are blocked". The file has a `Content-Signal` line with `ai-train=no`. That
states a wish. It does not block a crawler, and the file has `Allow: /`.
This is a new kind of mistake: Claude now has the text and misread one line.

## Other robots.txt mentions
- One freecodecamp.org flag says robots.txt could not be loaded because of a DNS error. The
  tool did return that error, so the flag is correct.
- The others use the text correctly, for example to find the real sitemap address.
