// Made by agent-runs/build_replay.py from the raw run files.
const DATA = {
 "v3": {
  "file": "20261212T024933Z.json",
  "started": 38,
  "runs": [
   {
    "url": "https://hashnode.com/@dannwaneri",
    "title": {
     "text": "Daniel Nwaneri (@dannwaneri) | Hashnode",
     "said": 40,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Python AI Agent Developer | MCP • RAG • Federated Systems | Building NaijaVPN. Read the latest articles by Daniel Nwaneri on Hashnode.",
     "said": 136,
     "true": 134,
     "countable": true
    },
    "flags": [
     "STRUCTURED DATA — 'dateCreated' on the ProfilePage schema contains a future date (2026-01-23), which may confuse search engines and AI crawlers",
     "STRUCTURED DATA — BreadcrumbList second item (@dannwaneri) is missing the 'item' (URL) property, making it an incomplete breadcrumb",
     "STRUCTURED DATA — WebSite and Organization JSON-LD blocks describe the Hashnode platform, not the user profile; no page-level Person schema is surfaced directly at the top level (only nested inside ProfilePage)",
     "AI CRAWLABILITY — llms.txt is present and valid, which is good for AI discoverability, but confirm it references individual user profile pages for broader AI indexing coverage"
    ],
    "tools": 5,
    "seconds": 24.75,
    "tokens_in": 6327,
    "tokens_out": 834
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-build-your-own-claude-code-skill",
    "title": {
     "text": "How to Build Your Own Claude Code Skill",
     "said": 41,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Every developer eventually has a workflow they repeat. A way they write commit messages. A checklist they run before opening a pull request. A structure they follow when reviewing code. They do it man",
     "said": 199,
     "true": 200,
     "countable": true
    },
    "flags": [
     "Meta description exceeds 160 characters (199 chars) — it will be truncated in SERPs",
     "Canonical URL has a trailing slash (/news/how-to-build-your-own-claude-code-skill/) but the requested URL does not — potential duplicate-URL signal if both versions are accessible",
     "sitemap.xml returns 404 — search engines cannot discover the full site map programmatically",
     "llms.txt is missing (404) — AI crawlers have no structured guidance for this domain"
    ],
    "tools": 5,
    "seconds": 29.13,
    "tokens_in": 6737,
    "tokens_out": 1190
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-stop-letting-ai-agents-guess-your-requirements",
    "title": {
     "text": "How to Stop Letting AI Agents Guess Your Requirements",
     "said": 54,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "I spent 64% of my weekly Claude budget before Wednesday building a tool designed to reduce Claude usage. That's the kind of irony that deserves its own specification. The tool is spec-writer: a Claude",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "Meta description is 200 characters, exceeding the 160-character limit — truncated mid-sentence in SERPs",
     "sitemap.xml returns 404 at freecodecamp.org/sitemap.xml — may hinder search engine crawl coverage",
     "llms.txt missing (404) — no AI crawler guidance file present on the domain",
     "Canonical URL has a trailing slash (/requirements/) but the page URL does not (/requirements) — minor URL inconsistency",
     "Structured Data: mainEntityOfPage @id points to the news homepage (https://www.freecodecamp.org/news/) instead of the article's own URL"
    ],
    "tools": 5,
    "seconds": 38.53,
    "tokens_in": 6770,
    "tokens_out": 1605
   },
   {
    "url": "https://www.freecodecamp.org/news/build-a-production-rag-system-with-cloudflare-workers-handbook",
    "title": {
     "text": "How to Build a Production RAG System with Cloudflare Workers – a Handbook for Devs",
     "said": 84,
     "true": 82,
     "countable": true
    },
    "description": {
     "text": "Most RAG tutorials show you a working demo and call it done. You copy the code, it runs locally, and then you try to put it in production and everything falls apart. This tutorial is different. I run ",
     "said": 199,
     "true": 200,
     "countable": true
    },
    "flags": [
     "TITLE_TOO_LONG: Title is 84 characters, exceeds the 60-character limit",
     "DESCRIPTION_TOO_LONG: Meta description is 199 characters, exceeds the 160-character limit and appears truncated",
     "CANONICAL_TRAILING_SLASH_MISMATCH: Canonical URL has a trailing slash but the fetched URL does not",
     "NO_LLMS_TXT: freecodecamp.org does not serve an llms.txt file (404)",
     "NO_SITEMAP_XML: freecodecamp.org does not serve a sitemap.xml at the root (404)",
     "STRUCTURED_DATA_DATE: datePublished/dateModified is set to 2026-03-18, a future date — may indicate a data error"
    ],
    "tools": 5,
    "seconds": 26.13,
    "tokens_in": 6429,
    "tokens_out": 1016
   },
   {
    "url": "https://naija-vpn.com/tiktok-payments-nigeria",
    "title": {
     "text": "Does TikTok Pay Nigerians? Creativity Program 2026",
     "said": 51,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "TikTok pays Nigerians through the Creativity Program. Nigerian creators use virtual dollar accounts (Cleva or Geegpay) to receive payments. Full setup guide.",
     "said": 159,
     "true": 157,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 24.44,
    "tokens_in": 6373,
    "tokens_out": 1113
   },
   {
    "url": "https://naija-vpn.com/twitch-payout-problems-nigeria",
    "title": {
     "text": "Twitch Payout Problems Nigeria 2026 — How to Fix",
     "said": 50,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Domiciliary accounts failing, ACH delays, PayPal workarounds — the 7 Twitch payout problems Nigerian streamers face in 2026 and how to fix each one.",
     "said": 151,
     "true": 148,
     "countable": true
    },
    "flags": [
     "robots.txt is present but very small (67 bytes) — verify it isn't blocking important crawl paths",
     "llms.txt is present and served correctly — good for AI crawlability",
     "HowTo schema uses only 3 steps; consider expanding to cover all 7 problems mentioned in the meta description for richer rich-result eligibility",
     "No broken links detected on the page",
     "Title and H1 diverge slightly in wording — consider aligning them more closely for consistency"
    ],
    "tools": 5,
    "seconds": 21.26,
    "tokens_in": 6319,
    "tokens_out": 862
   },
   {
    "url": "https://naija-vpn.com/how-carter-efe-gets-paid",
    "title": {
     "text": "How Much Does Carter Efe Make on Twitch? ~₦70M/Month (2026)",
     "said": 60,
     "true": 59,
     "countable": true
    },
    "description": {
     "text": "Carter Efe earns ~₦70–84M/month (20,000+ subs). Income breakdown — subscriptions, bits, donations — and how Nigerian streamers receive Twitch payments.",
     "said": 152,
     "true": 151,
     "countable": true
    },
    "flags": [
     "Article schema: 'author' is typed as Organization, not Person — may reduce author E-E-A-T signals",
     "Article schema: 'datePublished' is set to 2026-01-19, which is a future/unusual date and may confuse crawlers",
     "robots.txt is very small (67 bytes) — verify it doesn't unintentionally restrict important crawl paths"
    ],
    "tools": 5,
    "seconds": 21.87,
    "tokens_in": 6741,
    "tokens_out": 842
   },
   {
    "url": "https://naija-vpn.com/cleva-vs-geegpay",
    "title": {
     "text": "Cleva vs Geegpay 2026: Which Dollar Account Wins?",
     "said": 50,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "Cleva vs Geegpay (now Raenest) — tested for Nigerian creators. Cleva wins for Twitch ACH; Raenest for Upwork, Fiverr & multi-currency. Full fee breakdown.",
     "said": 153,
     "true": 154,
     "countable": true
    },
    "flags": [
     "Title contains a future year (2026) which may appear misleading or stale as time passes",
     "Article schema datePublished is set to 2026-01-19, a future/unusual date that may confuse crawlers or readers",
     "robots.txt is present but very small (67 bytes) — verify it is not accidentally blocking important paths"
    ],
    "tools": 5,
    "seconds": 21.74,
    "tokens_in": 6223,
    "tokens_out": 837
   },
   {
    "url": "https://naija-vpn.com/virtual-dollar-cards-nigeria",
    "title": {
     "text": "Best Virtual Dollar Cards for Nigerian Streamers 2026",
     "said": 55,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Best virtual dollar cards for Nigerian streamers: Grey & Geegpay (Raenest) receive + spend; Cleva is receive-only; Chipper Cash is spend-only. Fee comparison.",
     "said": 158,
     "true": 158,
     "countable": true
    },
    "flags": [
     "ADVISORY: Article schema datePublished and dateModified are both set to a future date (2026-05-13), which may appear anomalous to search engines.",
     "ADVISORY: llms.txt is present but only 1,548 bytes — verify it comprehensively covers site content for AI crawlers.",
     "ADVISORY: robots.txt is very small (67 bytes) — confirm all necessary directives are included.",
     "ADVISORY: Only 13 internal links detected — consider expanding internal linking to improve crawl depth and topical authority.",
     "ADVISORY: No image alt-text, Open Graph, or Twitter Card metadata could be verified — check for missing social sharing tags."
    ],
    "tools": 5,
    "seconds": 22.0,
    "tokens_in": 6116,
    "tokens_out": 863
   },
   {
    "url": "https://naija-vpn.com/payoneer-nigeria",
    "title": {
     "text": "Payoneer Nigeria & Grey App — Which Dollar Account to Use",
     "said": 58,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Payoneer vs Grey vs Cleva vs Geegpay for Nigerian freelancers. Compare fees, speed, and platform support to pick the right dollar account.",
     "said": 140,
     "true": 138,
     "countable": true
    },
    "flags": [
     "No structured data (JSON-LD) found — consider adding Article, BreadcrumbList, or FAQPage schema to enhance SERP appearance",
     "Title and H1 mismatch — title reads 'Which Dollar Account to Use' while H1 reads 'Which Dollar Account Actually Fits Your Use Case'; consider aligning them for topical consistency"
    ],
    "tools": 5,
    "seconds": 20.45,
    "tokens_in": 5999,
    "tokens_out": 789
   },
   {
    "url": "https://naija-vpn.com/invoice-in-dollars-nigeria",
    "title": {
     "text": "How to Create a Dollar Invoice in Nigeria (Free Tool)",
     "said": 54,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers can invoice clients in USD, GBP, or EUR. How to create a dollar invoice and receive payment into a virtual dollar account — free tool.",
     "said": 155,
     "true": 155,
     "countable": true
    },
    "flags": [
     "robots.txt is present but very small (67 bytes) — verify it is not overly restrictive"
    ],
    "tools": 5,
    "seconds": 20.79,
    "tokens_in": 6304,
    "tokens_out": 727
   },
   {
    "url": "https://naija-vpn.com/fiverr-upwork-payment-nigeria",
    "title": {
     "text": "How to Receive Fiverr & Upwork Payments in Nigeria",
     "said": 52,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers on Fiverr and Upwork can receive payments via Payoneer, Cleva, or Geegpay. Fastest and cheapest withdrawal method for each platform.",
     "said": 152,
     "true": 153,
     "countable": true
    },
    "flags": [
     "No structured data (JSON-LD) found — consider adding Article or HowTo schema to enhance search appearance"
    ],
    "tools": 5,
    "seconds": 20.54,
    "tokens_in": 6077,
    "tokens_out": 781
   },
   {
    "url": "https://naija-vpn.com/best-vpn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 55,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 148,
     "true": 145,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 20.58,
    "tokens_in": 6633,
    "tokens_out": 738
   },
   {
    "url": "https://naija-vpn.com/cheapest-vpn-nigeria",
    "title": {
     "text": "Cheapest VPN for Nigeria 2026 — Free & Under ₦3,000/Month",
     "said": 58,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Cheapest VPNs for Nigeria 2026: ProtonVPN (free forever), Windscribe (free 10GB/mo), Surfshark (~₦3,100/mo 2-yr plan). Tested on MTN, Airtel, Glo.",
     "said": 149,
     "true": 146,
     "countable": true
    },
    "flags": [
     "NOTICE: Article schema datePublished and dateModified are both set to a future date (2026-05-26), which may appear misleading to crawlers or users.",
     "NOTICE: llms.txt is present but its content should be reviewed to ensure it accurately and helpfully describes the site for AI crawlers.",
     "NOTICE: robots.txt is very small (67 bytes) — verify it is not accidentally blocking important pages or sections."
    ],
    "tools": 5,
    "seconds": 21.41,
    "tokens_in": 6183,
    "tokens_out": 842
   },
   {
    "url": "https://naija-vpn.com/vpn-for-android-nigeria",
    "title": {
     "text": "Best VPN for Android Nigeria 2026 — Free & Paid",
     "said": 48,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Best VPN apps for Android in Nigeria: NordVPN and Surfshark (paid), ProtonVPN (free). Safe APK downloads, best protocol for MTN, and battery-saving tips.",
     "said": 154,
     "true": 153,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 20.59,
    "tokens_in": 6478,
    "tokens_out": 730
   },
   {
    "url": "https://naija-vpn.com/vpn-for-mtn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 55,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 149,
     "true": 145,
     "countable": true
    },
    "flags": [
     "301 redirect: /vpn-for-mtn-nigeria permanently redirects to /best-vpn-nigeria — update any internal or external links pointing to the old URL to avoid redirect hops",
     "No broken links detected on the final page",
     "Structured data (FAQPage) is valid and well-formed",
     "robots.txt is minimal (67 bytes) — verify it doesn't unintentionally block important pages or crawlers",
     "llms.txt present and accessible — good for AI crawlability",
     "sitemap.xml present and accessible"
    ],
    "tools": 5,
    "seconds": 22.9,
    "tokens_in": 6277,
    "tokens_out": 866
   },
   {
    "url": "https://naija-vpn.com/nordvpn-nigeria-review",
    "title": {
     "text": "NordVPN Nigeria Review 2026 — MTN & Airtel Tested",
     "said": 51,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NordVPN Nigeria review 2026: Lagos server, tested on MTN and Airtel. Speeds, pricing in Naira, how to pay, and who it's best for in Nigeria.",
     "said": 141,
     "true": 140,
     "countable": true
    },
    "flags": [
     "Review schema: aggregateRating.ratingCount is '1' — a single self-review may not qualify for rich results per Google guidelines",
     "Review schema: itemReviewed.url points to an affiliate link rather than the official product URL, which may reduce schema trust",
     "robots.txt is very small (67 bytes) — verify it doesn't unintentionally restrict important pages"
    ],
    "tools": 5,
    "seconds": 25.77,
    "tokens_in": 7235,
    "tokens_out": 823
   },
   {
    "url": "https://naija-vpn.com/data-saver",
    "title": {
     "text": "NaijaVPN Data Saver — MTN, Airtel, Glo & 9mobile",
     "said": 50,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Free Android app that saves up to 40% of your mobile data on MTN, Airtel, Glo and 9mobile. Built-in ad blocker, real-time data monitor, and battery saver.",
     "said": 155,
     "true": 154,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 18.34,
    "tokens_in": 6306,
    "tokens_out": 733
   },
   {
    "url": "https://naija-vpn.com/save-mobile-data-nigeria",
    "title": {
     "text": "How to Save Mobile Data in Nigeria (2026 Guide)",
     "said": 49,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Practical tips to make your data last longer on MTN, Airtel, Glo, and 9mobile. Includes a free app that saves up to 40% by blocking ads before they download.",
     "said": 159,
     "true": 157,
     "countable": true
    },
    "flags": [
     "Article schema: author is typed as Organization, not Person — Google recommends a Person author for article credibility signals",
     "Article schema headline differs from the page H1 and title tag — consider aligning these for consistency",
     "Article datePublished (2026-05-06) is a future date — verify this is intentional and not an error"
    ],
    "tools": 5,
    "seconds": 21.29,
    "tokens_in": 6678,
    "tokens_out": 796
   },
   {
    "url": "https://naija-vpn.com/about",
    "title": {
     "text": "About NaijaVPN - Nigerian Invoice & Payment Tools",
     "said": 50,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN is a Nigerian-owned SaaS company providing invoice tools and payment guides for freelancers. Based in Port Harcourt, Rivers State.",
     "said": 140,
     "true": 139,
     "countable": true
    },
    "flags": [
     "MINOR: Organization schema 'foundingDate' is set to '2025-12', which is a future/unusual date — verify this is intentional.",
     "MINOR: AboutPage schema 'dateModified' is set to '2026-05-07', which is a future date — verify accuracy.",
     "INFO: llms.txt present and valid — good AI crawlability posture.",
     "INFO: Only 8 internal links found on page — consider expanding internal linking for better site-wide SEO equity."
    ],
    "tools": 5,
    "seconds": 19.65,
    "tokens_in": 6187,
    "tokens_out": 788
   },
   {
    "url": "https://naija-vpn.com/privacy",
    "title": {
     "text": "Privacy Policy - NaijaVPN",
     "said": 25,
     "true": 25,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN privacy policy. We only collect invoice data, not passwords or payment information.",
     "said": 92,
     "true": 92,
     "countable": true
    },
    "flags": [
     "NOTICE: datePublished (2025-12-31) is a future date — verify this is intentional",
     "NOTICE: dateModified (2026-05-07) is a future date — verify this is intentional"
    ],
    "tools": 5,
    "seconds": 16.58,
    "tokens_in": 5596,
    "tokens_out": 683
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 57,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 19.24,
    "tokens_in": 6312,
    "tokens_out": 660
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 57,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 19.06,
    "tokens_in": 6315,
    "tokens_out": 664
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 57,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [
     "INFO: robots.txt present and valid (70 bytes)",
     "INFO: llms.txt present and valid (881 bytes) — good AI crawlability signal",
     "INFO: sitemap.xml present and valid (1719 bytes)",
     "INFO: 2 JSON-LD blocks found (Person + ProfessionalService) — both validate cleanly",
     "INFO: No broken internal links detected (59 links checked)",
     "REVIEW: H1 is owner name ('Daniel Nwaneri') rather than a keyword-rich heading — may miss primary keyword intent on the homepage"
    ],
    "tools": 5,
    "seconds": 20.94,
    "tokens_in": 6311,
    "tokens_out": 791
   }
  ]
 },
 "v4": {
  "file": "20261212T030728Z.json",
  "started": 38,
  "runs": [
   {
    "url": "https://hashnode.com/@dannwaneri",
    "title": {
     "text": "Daniel Nwaneri (@dannwaneri) | Hashnode",
     "said": 39,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Python AI Agent Developer | MCP • RAG • Federated Systems | Building NaijaVPN. Read the latest articles by Daniel Nwaneri on Hashnode.",
     "said": 134,
     "true": 134,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: ProfilePage schema has 'dateCreated' set to '2026-01-23T08:32:11.519Z', which is a future date — this may confuse crawlers and should be verified/corrected.",
     "STRUCTURED_DATA: BreadcrumbList second item (@dannwaneri) is missing the 'item' property (URL), making it an incomplete breadcrumb entry.",
     "STRUCTURED_DATA: WebSite and Organization JSON-LD blocks describe the Hashnode platform generically, not the user profile page — no user-specific WebPage or Article schema is present to reinforce the profile's topical relevance.",
     "AI_CRAWLABILITY: robots.txt is only 383 bytes — verify it does not inadvertently block crawling of user profile pages (e.g., /@* paths), which would suppress indexing of this profile."
    ],
    "tools": 5,
    "seconds": 22.36,
    "tokens_in": 5263,
    "tokens_out": 588
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-build-your-own-claude-code-skill",
    "title": {
     "text": "How to Build Your Own Claude Code Skill",
     "said": 39,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Every developer eventually has a workflow they repeat. A way they write commit messages. A checklist they run before opening a pull request. A structure they follow when reviewing code. They do it man",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL_MISMATCH: The crawled URL (no trailing slash) differs from the canonical URL (with trailing slash) — may cause duplicate content signals",
     "SITEMAP_MISSING: sitemap.xml returns 404; reduces crawl discoverability",
     "LLMS_TXT_MISSING: llms.txt not found; AI crawlers lack structured content guidance",
     "STRUCTURED_DATA_MAIN_ENTITY: mainEntityOfPage @id points to /news/ (homepage) instead of the article's own URL",
     "STRUCTURED_DATA_FUTURE_DATE: datePublished and dateModified are set to 2026-03-27, a future date — likely a timezone or CMS misconfiguration"
    ],
    "tools": 5,
    "seconds": 32.1,
    "tokens_in": 5604,
    "tokens_out": 873
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-stop-letting-ai-agents-guess-your-requirements",
    "title": {
     "text": "How to Stop Letting AI Agents Guess Your Requirements",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "I spent 64% of my weekly Claude budget before Wednesday building a tool designed to reduce Claude usage. That's the kind of irony that deserves its own specification. The tool is spec-writer: a Claude",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL_TRAILING_SLASH_MISMATCH: The crawled URL has no trailing slash (…/how-to-stop-letting-ai-agents-guess-your-requirements) but the canonical tag points to the trailing-slash version (…/how-to-stop-letting-ai-agents-guess-your-requirements/). These should match exactly to avoid any canonicalisation ambiguity.",
     "META_DESCRIPTION_TRUNCATED: The meta description ends mid-sentence ('…a Claude') suggesting it has been cut off and is incomplete, which reduces click-through appeal in SERPs.",
     "STRUCTURED_DATA_mainEntityOfPage_INCORRECT: The Article schema's mainEntityOfPage @id points to the site root ('https://www.freecodecamp.org/news/') rather than the canonical URL of this specific article, which is semantically incorrect.",
     "STRUCTURED_DATA_FUTURE_DATE: datePublished and dateModified are set to '2026-03-24', a date in the future, which may confuse search engines and trigger quality signals.",
     "SITEMAP_MISSING: freecodecamp.org/sitemap.xml returns a 404. Without a sitemap, crawlers may struggle to discover and index all content efficiently.",
     "LLMS_TXT_MISSING: No llms.txt file found at freecodecamp.org/llms.txt (404). This emerging standard helps AI crawlers understand site structure and content permissions."
    ],
    "tools": 5,
    "seconds": 26.39,
    "tokens_in": 5315,
    "tokens_out": 791
   },
   {
    "url": "https://www.freecodecamp.org/news/build-a-production-rag-system-with-cloudflare-workers-handbook",
    "title": {
     "text": "How to Build a Production RAG System with Cloudflare Workers – a Handbook for Devs",
     "said": 82,
     "true": 82,
     "countable": true
    },
    "description": {
     "text": "Most RAG tutorials show you a working demo and call it done. You copy the code, it runs locally, and then you try to put it in production and everything falls apart. This tutorial is different. I run ",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL_MISMATCH: The crawled URL lacks a trailing slash (…-handbook) but the canonical tag points to the version with a trailing slash (…-handbook/). These should match to avoid duplicate-content signals.",
     "META_DESCRIPTION_TRUNCATED: The meta description is cut off mid-sentence ('I run '), indicating it exceeds the recommended length and will be truncated in SERPs.",
     "STRUCTURED_DATA_mainEntityOfPage: The Article schema's mainEntityOfPage @id points to the site root ('https://www.freecodecamp.org/news/') rather than the canonical URL of this specific article, weakening entity association.",
     "STRUCTURED_DATA_DATE_FUTURE: datePublished and dateModified are set to '2026-03-18', a future date, which may confuse crawlers and cause indexing anomalies.",
     "NO_SITEMAP: sitemap.xml returns a 404 for the domain freecodecamp.org, reducing crawl efficiency and discoverability.",
     "NO_LLMS_TXT: llms.txt is missing (404), so AI crawlers have no structured guidance on how to index this site's content."
    ],
    "tools": 5,
    "seconds": 26.31,
    "tokens_in": 5397,
    "tokens_out": 744
   },
   {
    "url": "https://www.freecodecamp.org/news/author/dannwaneri/",
    "title": {
     "text": "Daniel Nwaneri - freeCodeCamp.org",
     "said": 33,
     "true": 33,
     "countable": true
    },
    "description": {
     "text": "Full-stack developer from Port Harcourt, Nigeria, specializing in edge computing and AI integration. I write comprehensive, production-focused tutorials based on real-world experience — sharing not just what works, but what fails and why. My articles include complete working code, actual performance metrics, and lessons learned from running systems at scale. Passionate about Cloudflare Workers, RAG systems, serverless architecture, and building cost-effective solutions that scale globally.   https://dannwaneri.com/",
     "said": 520,
     "true": 520,
     "countable": true
    },
    "flags": [
     "META_DESCRIPTION: Too long — the meta description exceeds the recommended ~160-character limit (the current description is significantly over-length, including a raw URL appended at the end)",
     "STRUCTURED_DATA: Person schema 'description' field mirrors the meta description verbatim and also contains a raw URL appended inline — not a clean, structured value",
     "STRUCTURED_DATA: 'mainEntityOfPage' points to the site root (https://www.freecodecamp.org/news/) instead of the author page URL itself, which is semantically incorrect for an author profile page",
     "AI_CRAWLABILITY: llms.txt is missing (404) — no AI/LLM crawl guidance provided for the domain",
     "AI_CRAWLABILITY: sitemap.xml is missing at the root domain (freecodecamp.org/sitemap.xml returns 404) — may hinder crawl discovery"
    ],
    "tools": 5,
    "seconds": 23.93,
    "tokens_in": 4983,
    "tokens_out": 640
   },
   {
    "url": "https://dev.to/dannwaneri/the-gatekeeping-panic-what-ai-actually-threatens-in-software-development-5b9l",
    "title": {
     "text": "The Gatekeeping Panic: What AI Actually Threatens in Software Development - DEV Community",
     "said": 89,
     "true": 89,
     "countable": true
    },
    "description": {
     "text": "\"If you use AI, you're not a real developer.\"  Same energy as every gatekeeping panic before it:... Tagged with ai, career, productivity, codenewbie.",
     "said": 149,
     "true": 149,
     "countable": true
    },
    "flags": [
     "sitemap.xml returns 404 on dev.to — search engine crawlers and AI bots cannot discover articles via a root-level sitemap, impacting indexability across all dev.to-hosted pages including this article"
    ],
    "tools": 5,
    "seconds": 26.73,
    "tokens_in": 15663,
    "tokens_out": 928
   },
   {
    "url": "https://dev.to/dannwaneri/i-built-a-production-rag-system-for-5month-most-alternatives-cost-100-200-21hj",
    "title": {
     "text": "I Built a Production RAG System for $5/month (Most Alternatives Cost $100-200+) - DEV Community",
     "said": 95,
     "true": 95,
     "countable": true
    },
    "description": {
     "text": "TL;DR   I deployed a semantic search system on Cloudflare's edge that costs $5-10/month... Tagged with webdev, ai, cloudflare, architecture.",
     "said": 140,
     "true": 140,
     "countable": true
    },
    "flags": [
     "sitemap.xml returns a 404 HTML page instead of a valid XML sitemap on dev.to, which may hinder crawler discovery of this article and other pages on the domain"
    ],
    "tools": 5,
    "seconds": 22.88,
    "tokens_in": 24163,
    "tokens_out": 803
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 14.72,
    "tokens_in": 5249,
    "tokens_out": 400
   },
   {
    "url": "https://dannwaneri.com/ai-agents/",
    "title": {
     "text": "AI Agent Developer for Hire | Python, Claude API",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Python AI agent developer for hire. Tool-use agents, MCP servers, and RAG pipelines with Claude API. Tiered cost routing, browser automation, production-ready.",
     "said": 159,
     "true": 159,
     "countable": true
    },
    "flags": [
     "Structured data: Service schema is missing recommended properties (offers, areaServed, priceRange) that could improve rich-result eligibility",
     "Structured data: sameAs array omits LinkedIn — adding it would strengthen entity authority signals for the Person node",
     "robots.txt is only 70 bytes; verify it includes a Sitemap: directive pointing to https://dannwaneri.com/sitemap.xml"
    ],
    "tools": 5,
    "seconds": 20.03,
    "tokens_in": 4648,
    "tokens_out": 724
   },
   {
    "url": "https://dannwaneri.com/seo-automation/",
    "title": {
     "text": "Python SEO Audit Agent | Cannibalization & Orphan Pages",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Python SEO audit agent built with Playwright and Claude API. Detects cannibalization, orphan pages, and position 4–20 quick wins. Open source, runs locally.",
     "said": 156,
     "true": 156,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 20.65,
    "tokens_in": 5193,
    "tokens_out": 727
   },
   {
    "url": "https://dannwaneri.com/cloudflare-automation/",
    "title": {
     "text": "Cloudflare Workers Developer for Hire | Remote",
     "said": 46,
     "true": 46,
     "countable": true
    },
    "description": {
     "text": "Cloudflare Workers developer for hire, remote. Production Workers APIs, Pages, D1 databases, KV storage, Vectorize RAG, and MCP servers — deployed, not demos.",
     "said": 158,
     "true": 158,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 18.7,
    "tokens_in": 4690,
    "tokens_out": 691
   },
   {
    "url": "https://dannwaneri.com/mcp-servers/",
    "title": {
     "text": "MCP Server on Cloudflare Workers | Daniel Nwaneri",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "MCP servers on Cloudflare Workers — edge-deployed, stateless, no infrastructure. Live: vectorize-mcp-worker (100k+ docs) and edge-context-mode (open source).",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 14.19,
    "tokens_in": 4701,
    "tokens_out": 404
   },
   {
    "url": "https://dannwaneri.com/hire-python-developer/",
    "title": {
     "text": "Hire a Freelance SciPy & Python Developer | Daniel Nwaneri",
     "said": 58,
     "true": 58,
     "countable": true
    },
    "description": {
     "text": "Freelance Python developer for hire — SciPy, matplotlib, aiohttp, Cloudflare Workers, pandas, AI agents with the Claude API. Remote. Production code.",
     "said": 149,
     "true": 149,
     "countable": true
    },
    "flags": [
     "Title tag emphasises 'SciPy & Python Developer' while H1 reads 'Freelance Python Developer' — primary keyword focus is inconsistent between the two, which may dilute topical signals for the target query."
    ],
    "tools": 5,
    "seconds": 20.28,
    "tokens_in": 5103,
    "tokens_out": 665
   },
   {
    "url": "https://naija-vpn.com/",
    "title": {
     "text": "NaijaVPN - Get Paid Internationally in Nigeria",
     "said": 46,
     "true": 46,
     "countable": true
    },
    "description": {
     "text": "Receive international payments as a Nigerian freelancer. Learn how Carter Efe gets paid, plus step-by-step guides for Cleva, Geegpay & Payoneer. Free tools.",
     "said": 156,
     "true": 156,
     "countable": true
    },
    "flags": [
     "Brand/domain mismatch: domain name 'naija-vpn.com' implies a VPN service but the site content is about international payment guides for Nigerian freelancers, creating potential user and crawler confusion",
     "H1 and Title tag misalignment: H1 reads 'How Nigerian Creators Get Paid from International Platforms' while the title is 'NaijaVPN - Get Paid Internationally in Nigeria' — they target different angles and weaken keyword focus",
     "Article schema uses a future datePublished (2025-12-31) and a far-future dateModified (2026-05-07), which can mislead crawlers and reduce content credibility",
     "FinancialService schema uses an incomplete foundingDate format '2025-12' — schema.org requires ISO 8601 full date format (YYYY-MM-DD)",
     "Article schema publisher.logo points to a .svg file (favicon.svg) — Google recommends a raster image (PNG/JPEG) of at least 600x60px for the Article publisher logo property"
    ],
    "tools": 5,
    "seconds": 27.61,
    "tokens_in": 5708,
    "tokens_out": 976
   },
   {
    "url": "https://naija-vpn.com/creator-platform-payments-nigeria",
    "title": {
     "text": "Twitch, YouTube & TikTok: Creator Payments Nigeria 2026",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Nigerian creators on Twitch, YouTube & TikTok all get paid via a virtual dollar account (Cleva or Geegpay). How each platform pays + what you need.",
     "said": 147,
     "true": 147,
     "countable": true
    },
    "flags": [
     "Low internal/external link count (19 total links) — consider adding more contextual internal links to improve crawl equity and topical authority",
     "robots.txt is very small (67 bytes) — verify it is not inadvertently blocking important sections of the site"
    ],
    "tools": 5,
    "seconds": 20.47,
    "tokens_in": 5460,
    "tokens_out": 689
   },
   {
    "url": "https://naija-vpn.com/twitch-sub-to-naira",
    "title": {
     "text": "1 Twitch Sub = ₦1,500 Nigeria (Tier 1, 2 & 3 Prices 2026)",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Twitch Tier 1 sub costs ₦1,500 on desktop, ₦9,000 on iOS/Android in Nigeria. Streamers earn ₦3,450–₦4,830 per sub. 2026 rates, calculator & payout guide.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "301 REDIRECT: /twitch-sub-to-naira permanently redirects to /twitch-payments-nigeria#calculator — the audited URL is not the canonical destination; any link equity passed through this redirect may be diluted and the slug itself is not being directly indexed.",
     "CANONICAL MISMATCH WITH REDIRECT TARGET: The canonical tag points to https://naija-vpn.com/twitch-payments-nigeria (no fragment), but the 301 redirect lands on the #calculator fragment URL. While fragments are ignored by crawlers, the redirect chain adds unnecessary complexity.",
     "URL REDIRECT CHAIN: The original URL /twitch-sub-to-naira is a 301 redirect — if this slug is being used in outreach or internal links it should ideally be consolidated or the redirect confirmed as permanent and intentional.",
     "H1 / TITLE MISMATCH: The page title focuses on sub cost ('1 Twitch Sub = ₦1,500 Nigeria') while the H1 is broader ('Twitch in Nigeria 2026 — Sub Prices & How Streamers Get Paid'). Greater keyword alignment between the two would strengthen topical focus.",
     "LOW INTERNAL LINK COUNT: Only 17 links detected on the page, which may indicate limited internal linking to/from related content — a missed opportunity to distribute link equity and improve crawlability across the site."
    ],
    "tools": 5,
    "seconds": 23.09,
    "tokens_in": 5643,
    "tokens_out": 721
   },
   {
    "url": "https://naija-vpn.com/twitch-payments-nigeria",
    "title": {
     "text": "1 Twitch Sub = ₦1,500 Nigeria (Tier 1, 2 & 3 Prices 2026)",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Twitch Tier 1 sub costs ₦1,500 on desktop, ₦9,000 on iOS/Android in Nigeria. Streamers earn ₦3,450–₦4,830 per sub. 2026 rates, calculator & payout guide.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "TITLE_KEYWORD_MISMATCH: Title ('1 Twitch Sub = ₦1,500 Nigeria (Tier 1, 2 & 3 Prices 2026)') and H1 ('Twitch in Nigeria 2026 — Sub Prices & How Streamers Get Paid') cover different primary angles — the title leads with price/currency while the H1 broadens to streamer payments; aligning these more closely could strengthen topical focus.",
     "THIN_INTERNAL_LINKS: Only 17 total links detected on the page, suggesting limited internal linking to related content (e.g. VPN guides, other Nigeria payment topics), which reduces crawl depth and topical authority signals.",
     "ROBOTS_TXT_SMALL: robots.txt is only 67 bytes, indicating it may be near-empty with no sitemap declaration or structured crawl directives beyond a bare minimum."
    ],
    "tools": 5,
    "seconds": 20.86,
    "tokens_in": 6001,
    "tokens_out": 623
   },
   {
    "url": "https://naija-vpn.com/youtube-payments-nigeria",
    "title": {
     "text": "Does YouTube Pay Nigerians? AdSense & Setup 2026",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "YouTube pays Nigerians via AdSense — $0.50–$2 CPM for local content, $3–$8 for diaspora. Receive with Cleva or Geegpay. Setup guide + fees.",
     "said": 139,
     "true": 139,
     "countable": true
    },
    "flags": [
     "Low internal link count (11 total links) — limited internal linking may reduce crawl equity and topical authority signals",
     "Sitemap is very small (3,828 bytes) — suggests few pages indexed, which may limit site authority and crawl depth",
     "robots.txt is minimal (67 bytes) — may need review to ensure important sections are not accidentally blocked or unaddressed"
    ],
    "tools": 5,
    "seconds": 20.48,
    "tokens_in": 6030,
    "tokens_out": 662
   },
   {
    "url": "https://naija-vpn.com/tiktok-payments-nigeria",
    "title": {
     "text": "Does TikTok Pay Nigerians? Creativity Program 2026",
     "said": 50,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "TikTok pays Nigerians through the Creativity Program. Nigerian creators use virtual dollar accounts (Cleva or Geegpay) to receive payments. Full setup guide.",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [
     "LOW_LINK_COUNT: Only 12 links found on the page, which may indicate thin internal linking and missed opportunities to distribute PageRank or guide users to related content.",
     "ROBOTS_TXT_SMALL: robots.txt is only 67 bytes, suggesting it may be a near-empty file with minimal crawl directives — worth reviewing to ensure bots are properly guided.",
     "TITLE_YEAR_DEPENDENCY: Title contains '2026' which will require manual updating to stay accurate and avoid appearing stale as time passes."
    ],
    "tools": 5,
    "seconds": 17.56,
    "tokens_in": 5260,
    "tokens_out": 536
   },
   {
    "url": "https://naija-vpn.com/twitch-payout-problems-nigeria",
    "title": {
     "text": "Twitch Payout Problems Nigeria 2026 — How to Fix",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Domiciliary accounts failing, ACH delays, PayPal workarounds — the 7 Twitch payout problems Nigerian streamers face in 2026 and how to fix each one.",
     "said": 148,
     "true": 148,
     "countable": true
    },
    "flags": [
     "CONTENT: Title references '2026' — may become stale and require annual updates to stay accurate and competitive",
     "CONTENT: HowTo schema covers only 3 steps, but the article describes 7 payout problems — schema is incomplete relative to page content",
     "THIN_SCHEMA: HowTo step objects are missing the optional but recommended 'url' and 'image' properties, reducing rich-result eligibility",
     "CRAWLABILITY: robots.txt is only 67 bytes — verify it is not accidentally blocking important sections of the site",
     "INTERNAL_LINKS: Only 12 total links detected on the page — consider adding more internal links to related content to improve crawl depth and topical authority"
    ],
    "tools": 5,
    "seconds": 31.67,
    "tokens_in": 5257,
    "tokens_out": 584
   },
   {
    "url": "https://naija-vpn.com/how-carter-efe-gets-paid",
    "title": {
     "text": "How Much Does Carter Efe Make on Twitch? ~₦70M/Month (2026)",
     "said": 59,
     "true": 59,
     "countable": true
    },
    "description": {
     "text": "Carter Efe earns ~₦70–84M/month (20,000+ subs). Income breakdown — subscriptions, bits, donations — and how Nigerian streamers receive Twitch payments.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [
     "TITLE_MISMATCH: Page title references '2026' as a future/speculative year in a date bracket — may appear misleading or inaccurate to users and search engines if content is not genuinely updated for 2026.",
     "H1_TITLE_MISMATCH: The H1 ('How Much Does Carter Efe Make on Twitch — and How He Gets Paid') diverges from the title tag ('How Much Does Carter Efe Make on Twitch? ~₦70M/Month (2026)') — consider aligning them more closely for consistency.",
     "LOW_LINK_COUNT: Only 7 links detected on the page, which is very low; insufficient internal linking reduces crawlability and topical authority signals.",
     "ARTICLE_SCHEMA_AUTHOR_TYPE: The Article schema uses '@type: Organization' for the author field — Google recommends '@type: Person' for article authors; using Organization may reduce eligibility for author-related rich results.",
     "ARTICLE_SCHEMA_MISSING_IMAGE: The Article JSON-LD block has no 'image' property, which is required by Google for Article rich results eligibility.",
     "ARTICLE_SCHEMA_MISSING_URL: The Article JSON-LD block does not include a 'url' property pointing to the canonical URL of the page.",
     "ROBOTS_TXT_SMALL: robots.txt is only 67 bytes — verify it contains meaningful directives and is not missing disallow rules or sitemap references."
    ],
    "tools": 5,
    "seconds": 22.4,
    "tokens_in": 5675,
    "tokens_out": 750
   },
   {
    "url": "https://naija-vpn.com/cleva-vs-geegpay",
    "title": {
     "text": "Cleva vs Geegpay 2026: Which Dollar Account Wins?",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "Cleva vs Geegpay (now Raenest) — tested for Nigerian creators. Cleva wins for Twitch ACH; Raenest for Upwork, Fiverr & multi-currency. Full fee breakdown.",
     "said": 154,
     "true": 154,
     "countable": true
    },
    "flags": [
     "H1 mismatch with title: Title is 'Cleva vs Geegpay 2026: Which Dollar Account Wins?' but H1 is 'Cleva vs Geegpay (Now Raenest): Which is Best for Nigerian Creators?' — these should be aligned for stronger topical consistency.",
     "Schema Article headline does not match the page H1 or title: headline is 'Cleva vs Geegpay (Raenest): Complete Comparison for Nigerian Creators', which differs from both — inconsistency may confuse crawlers.",
     "Schema 'author' is typed as Organization but Article schema best practice recommends Person for bylined articles; using Organization is acceptable only if the publisher is the author, but should be reviewed.",
     "datePublished (2026-01-19) is a future-looking date — if the content was actually published earlier, this may be inaccurate and could affect freshness signals.",
     "robots.txt is very small (67 bytes) — verify it is not accidentally blocking important sections of the site."
    ],
    "tools": 5,
    "seconds": 25.16,
    "tokens_in": 5165,
    "tokens_out": 664
   },
   {
    "url": "https://naija-vpn.com/virtual-dollar-cards-nigeria",
    "title": {
     "text": "Best Virtual Dollar Cards for Nigerian Streamers 2026",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Best virtual dollar cards for Nigerian streamers: Grey & Geegpay (Raenest) receive + spend; Cleva is receive-only; Chipper Cash is spend-only. Fee comparison.",
     "said": 158,
     "true": 158,
     "countable": true
    },
    "flags": [
     "Article schema datePublished is set to a future date (2026-05-13), which may confuse crawlers about content freshness",
     "Article schema dateModified is identical to datePublished — no update history reflected",
     "Article JSON-LD is missing the recommended 'image' property, reducing rich result eligibility",
     "Article JSON-LD is missing a 'publisher' entity, which Google recommends for Article structured data",
     "Low total link count (13) — limited internal linking may reduce crawl depth and topical authority signals"
    ],
    "tools": 5,
    "seconds": 24.46,
    "tokens_in": 5080,
    "tokens_out": 918
   },
   {
    "url": "https://naija-vpn.com/payoneer-nigeria",
    "title": {
     "text": "Payoneer Nigeria & Grey App — Which Dollar Account to Use",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Payoneer vs Grey vs Cleva vs Geegpay for Nigerian freelancers. Compare fees, speed, and platform support to pick the right dollar account.",
     "said": 138,
     "true": 138,
     "countable": true
    },
    "flags": [
     "STRUCTURED DATA MISSING: No JSON-LD blocks found on the page. Adding Article or FAQPage schema would improve rich-result eligibility.",
     "TITLE / H1 MISMATCH: The page title ('Payoneer Nigeria & Grey App — Which Dollar Account to Use') and the H1 ('Payoneer Nigeria & Grey App — Which Dollar Account Actually Fits Your Use Case') differ. Keeping them closely aligned improves relevance signals.",
     "LOW INTERNAL LINK COUNT: Only 7 links detected on the page. A thin internal link profile limits crawl depth and topical authority distribution across the site."
    ],
    "tools": 5,
    "seconds": 16.65,
    "tokens_in": 4560,
    "tokens_out": 549
   },
   {
    "url": "https://naija-vpn.com/invoice-in-dollars-nigeria",
    "title": {
     "text": "How to Create a Dollar Invoice in Nigeria (Free Tool)",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers can invoice clients in USD, GBP, or EUR. How to create a dollar invoice and receive payment into a virtual dollar account — free tool.",
     "said": 155,
     "true": 155,
     "countable": true
    },
    "flags": [
     "LOW INTERNAL LINK COUNT: Only 8 links found on the page, which is very low and may limit crawlability and topical authority signals.",
     "THIN STRUCTURED DATA: HowToStep items lack 'url' and 'image' properties, which are recommended by Google to enhance rich result eligibility.",
     "ROBOTS.TXT IS VERY SMALL (67 bytes): The robots.txt file is unusually small and may not be adequately configured to guide crawlers."
    ],
    "tools": 5,
    "seconds": 15.78,
    "tokens_in": 4870,
    "tokens_out": 518
   },
   {
    "url": "https://naija-vpn.com/fiverr-upwork-payment-nigeria",
    "title": {
     "text": "How to Receive Fiverr & Upwork Payments in Nigeria",
     "said": 50,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers on Fiverr and Upwork can receive payments via Payoneer, Cleva, or Geegpay. Fastest and cheapest withdrawal method for each platform.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "No structured data (JSON-LD) found on the page — adding Article, BreadcrumbList, or FAQPage schema would improve rich-result eligibility"
    ],
    "tools": 5,
    "seconds": 15.37,
    "tokens_in": 5043,
    "tokens_out": 482
   },
   {
    "url": "https://naija-vpn.com/best-vpn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 54,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 145,
     "true": 145,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 17.69,
    "tokens_in": 5186,
    "tokens_out": 598
   },
   {
    "url": "https://naija-vpn.com/cheapest-vpn-nigeria",
    "title": {
     "text": "Cheapest VPN for Nigeria 2026 — Free & Under ₦3,000/Month",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Cheapest VPNs for Nigeria 2026: ProtonVPN (free forever), Windscribe (free 10GB/mo), Surfshark (~₦3,100/mo 2-yr plan). Tested on MTN, Airtel, Glo.",
     "said": 146,
     "true": 146,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: Article schema is missing 'image' property, which is required by Google's Article rich result guidelines",
     "STRUCTURED_DATA: Article schema is missing 'publisher' property (Organization with logo), recommended for rich results eligibility",
     "STRUCTURED_DATA: 'datePublished' (2026-05-26) is a future date — this may confuse crawlers or trigger quality signals if the content was actually published earlier",
     "AI_CRAWLABILITY: robots.txt is only 67 bytes — likely minimal/near-empty; verify it is not accidentally blocking important paths or is too sparse to be useful",
     "THIN_LINK_GRAPH: Only 15 links found on the page — consider adding more internal links to related content to strengthen site architecture and crawl depth"
    ],
    "tools": 5,
    "seconds": 18.4,
    "tokens_in": 4749,
    "tokens_out": 583
   },
   {
    "url": "https://naija-vpn.com/vpn-for-android-nigeria",
    "title": {
     "text": "Best VPN for Android Nigeria 2026 — Free & Paid",
     "said": 47,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Best VPN apps for Android in Nigeria: NordVPN and Surfshark (paid), ProtonVPN (free). Safe APK downloads, best protocol for MTN, and battery-saving tips.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "MINOR: Title tag wording differs slightly from H1 — title is 'Best VPN for Android Nigeria 2026 — Free & Paid' while H1 is 'Best VPN for Android in Nigeria 2026' (missing 'in' and subtitle in H1); consider aligning for consistency",
     "MINOR: robots.txt is very small (67 bytes) — verify it contains correct crawl directives and is not accidentally blocking important sections of the site",
     "MINOR: Only 17 links on the page — low internal linking; consider adding more contextual internal links to related content (e.g. ISP-specific or paid VPN comparison pages) to improve crawl depth and topical authority",
     "MINOR: llms.txt exists and is served but should be reviewed to ensure AI-visible content accurately reflects the site's scope and offerings"
    ],
    "tools": 5,
    "seconds": 21.03,
    "tokens_in": 5422,
    "tokens_out": 613
   },
   {
    "url": "https://naija-vpn.com/vpn-for-mtn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 54,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 145,
     "true": 145,
     "countable": true
    },
    "flags": [
     "301 REDIRECT: The audited URL /vpn-for-mtn-nigeria permanently redirects to /best-vpn-nigeria — the original URL returns no content of its own, passing all link equity through a redirect chain.",
     "REDIRECT DESTINATION MISMATCH: The slug /vpn-for-mtn-nigeria targets MTN-specific intent, but the destination page /best-vpn-nigeria targets a broader 'best VPN for Nigeria' query. Users arriving via the MTN-specific URL may experience lower relevance.",
     "LOW LINK COUNT: The final page has only 19 internal/external links, which is low for a comparison-style article and may limit crawl depth and topical authority signals.",
     "NO llms.txt CONCERN: llms.txt exists (1,548 bytes) but is unusually small — likely minimal content that may not adequately guide AI crawlers about the site's structure or content permissions."
    ],
    "tools": 8,
    "seconds": 30.19,
    "tokens_in": 10482,
    "tokens_out": 825
   },
   {
    "url": "https://naija-vpn.com/nordvpn-nigeria-review",
    "title": {
     "text": "NordVPN Nigeria Review 2026 — MTN & Airtel Tested",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NordVPN Nigeria review 2026: Lagos server, tested on MTN and Airtel. Speeds, pricing in Naira, how to pay, and who it's best for in Nigeria.",
     "said": 140,
     "true": 140,
     "countable": true
    },
    "flags": [
     "LOW LINK COUNT: Only 13 links found on the page, which is very low for a review article — internal linking to related content and external authoritative sources appears minimal.",
     "AGGREGATE RATING RATINGCOUNT is 1: The Review schema's aggregateRating uses ratingCount=1, which is not meaningful as an aggregate rating and may be flagged by Google's structured data guidelines as misleading.",
     "AFFILIATE URL in Product schema: The 'url' field for the reviewed Product points directly to an affiliate tracking link (go.nordvpn.net) rather than the canonical product URL, which may cause structured data validation warnings.",
     "FUTURE datePublished: The Review schema declares datePublished as 2026-05-26, which is a future date relative to typical audit timing — search engines may treat this as suspicious or ignore the date signal."
    ],
    "tools": 5,
    "seconds": 19.98,
    "tokens_in": 6145,
    "tokens_out": 593
   },
   {
    "url": "https://naija-vpn.com/data-saver",
    "title": {
     "text": "NaijaVPN Data Saver — MTN, Airtel, Glo & 9mobile",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Free Android app that saves up to 40% of your mobile data on MTN, Airtel, Glo and 9mobile. Built-in ad blocker, real-time data monitor, and battery saver.",
     "said": 154,
     "true": 154,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: SoftwareApplication schema is missing recommended 'aggregateRating' property — reduces eligibility for rich results in Google Search",
     "STRUCTURED_DATA: SoftwareApplication schema is missing recommended 'downloadUrl' property — recommended by Google for app rich results",
     "STRUCTURED_DATA: SoftwareApplication schema is missing recommended 'screenshot' or 'image' property — may limit rich result appearance",
     "ROBOTS_TXT: robots.txt is only 67 bytes — verify it is not overly restrictive or missing important crawl directives"
    ],
    "tools": 5,
    "seconds": 31.85,
    "tokens_in": 5240,
    "tokens_out": 826
   },
   {
    "url": "https://naija-vpn.com/save-mobile-data-nigeria",
    "title": {
     "text": "How to Save Mobile Data in Nigeria (2026 Guide)",
     "said": 47,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Practical tips to make your data last longer on MTN, Airtel, Glo, and 9mobile. Includes a free app that saves up to 40% by blocking ads before they download.",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [
     "Article schema 'author' is typed as Organization — Google recommends Person for the author field on Article schema to qualify for rich results",
     "datePublished in Article schema is set to a future date (2026-05-06), which may mislead crawlers about content freshness and trustworthiness",
     "H1 ('How to Save Mobile Data in Nigeria') does not match the title tag ('How to Save Mobile Data in Nigeria (2026 Guide)') — keyword consistency between title and H1 is a best practice",
     "Article schema headline ('How to Save Mobile Data in Nigeria (MTN, Airtel, Glo, 9mobile)') differs from both the title tag and H1, creating three inconsistent variations of the page title across key signals"
    ],
    "tools": 5,
    "seconds": 23.12,
    "tokens_in": 5605,
    "tokens_out": 843
   },
   {
    "url": "https://naija-vpn.com/about",
    "title": {
     "text": "About NaijaVPN - Nigerian Invoice & Payment Tools",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN is a Nigerian-owned SaaS company providing invoice tools and payment guides for freelancers. Based in Port Harcourt, Rivers State.",
     "said": 139,
     "true": 139,
     "countable": true
    },
    "flags": [
     "WARN: Page title contains 'Nigerian Invoice & Payment Tools' — the site name is 'NaijaVPN' but the product focus (invoice/payment tools) may confuse users who expect VPN-related content, suggesting a possible brand/content mismatch.",
     "WARN: Organization schema uses foundingDate '2025-12' — a month-only partial date is non-standard; Schema.org expects full ISO 8601 dates (e.g. 2025-12-01).",
     "WARN: AboutPage schema dateModified is set to '2026-05-07', which is a future date and may be flagged as invalid or suspicious by search engines.",
     "WARN: robots.txt is present but very small (67 bytes) — verify it is not accidentally blocking important sections of the site.",
     "INFO: Only 8 links detected on the page — low internal linking may limit crawl depth and PageRank distribution across the site."
    ],
    "tools": 5,
    "seconds": 18.69,
    "tokens_in": 4743,
    "tokens_out": 602
   },
   {
    "url": "https://naija-vpn.com/privacy",
    "title": {
     "text": "Privacy Policy - NaijaVPN",
     "said": 25,
     "true": 25,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN privacy policy. We only collect invoice data, not passwords or payment information.",
     "said": 92,
     "true": 92,
     "countable": true
    },
    "flags": [
     "JSON-LD datePublished (2025-12-31) is set in the future, which may confuse crawlers and search engines.",
     "JSON-LD dateModified (2026-05-07) is set in the future, which may confuse crawlers and search engines."
    ],
    "tools": 5,
    "seconds": 17.7,
    "tokens_in": 4534,
    "tokens_out": 631
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 14.77,
    "tokens_in": 5249,
    "tokens_out": 399
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [
     "SEO: H1 tag ('Daniel Nwaneri') is a name/brand only — does not include target keywords (e.g., 'AI Agent Developer'). Consider aligning it with the page's primary keyword theme.",
     "SEO: Title and H1 mismatch — the title targets 'Remote AI Agent Developer | Python, Claude & Cloudflare' while the H1 is just 'Daniel Nwaneri'. These should be thematically consistent.",
     "CONTENT: 'ProfessionalService' schema type may be semantically imprecise for a solo freelancer/developer. 'Person' + 'Service' is already covered; consider whether 'LocalBusiness' or 'Consultant' is a better fit to avoid schema ambiguity."
    ],
    "tools": 5,
    "seconds": 20.02,
    "tokens_in": 5258,
    "tokens_out": 578
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 14.47,
    "tokens_in": 5243,
    "tokens_out": 395
   }
  ]
 },
 "v5": {
  "file": "20261212T032345Z.json",
  "started": 38,
  "runs": [
   {
    "url": "https://hashnode.com/@dannwaneri",
    "title": {
     "text": "Daniel Nwaneri (@dannwaneri) | Hashnode",
     "said": 39,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Python AI Agent Developer | MCP • RAG • Federated Systems | Building NaijaVPN. Read the latest articles by Daniel Nwaneri on Hashnode.",
     "said": 134,
     "true": 134,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: ProfilePage schema lists dateCreated as 2026-01-23 — this is a future-relative date that may confuse crawlers or appear inaccurate to users (page was created January 2026, audited December 2026, so the account is ~11 months old; verify the timestamp is correct).",
     "STRUCTURED_DATA: BreadcrumbList second item (@dannwaneri) is missing an 'item' (URL) property — Google recommends all BreadcrumbList items include a full URL.",
     "STRUCTURED_DATA: WebSite and Organization JSON-LD blocks describe the Hashnode platform, not the user profile — no author-specific Article or ItemList schema exists to surface the user's 9 posts in rich results.",
     "CONTENT: Only 48 links on the page — if the user has 9 published articles, some may not be linked from the profile (pagination or truncation may be hiding content from crawlers).",
     "AI_CRAWLABILITY: robots.txt is present and valid, but auditors should verify that the @dannwaneri profile path is not disallowed for major crawlers inside robots.txt rules."
    ],
    "tools": 5,
    "seconds": 25.43,
    "tokens_in": 5312,
    "tokens_out": 656
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-build-your-own-claude-code-skill",
    "title": {
     "text": "How to Build Your Own Claude Code Skill",
     "said": 39,
     "true": 39,
     "countable": true
    },
    "description": {
     "text": "Every developer eventually has a workflow they repeat. A way they write commit messages. A checklist they run before opening a pull request. A structure they follow when reviewing code. They do it man",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL_MISMATCH: The fetched URL (https://www.freecodecamp.org/news/how-to-build-your-own-claude-code-skill) differs from the canonical tag (https://www.freecodecamp.org/news/how-to-build-your-own-claude-code-skill/) — trailing slash missing on the requested URL could cause duplicate-content signals.",
     "META_DESCRIPTION_TRUNCATED: The meta description appears to be cut off mid-sentence ('They do it man…'), suggesting it exceeds the recommended length and will be truncated in SERPs.",
     "MISSING_LLMS_TXT: No llms.txt file found at freecodecamp.org — the site provides no AI-crawler guidance, reducing LLM discoverability.",
     "MISSING_SITEMAP: sitemap.xml returns a 404 at the root domain (freecodecamp.org/sitemap.xml), making it harder for crawlers to discover all pages.",
     "STRUCTURED_DATA_mainEntityOfPage_INCORRECT: The Article JSON-LD sets mainEntityOfPage @id to the site homepage (https://www.freecodecamp.org/news/) instead of the canonical URL of this specific article, which is semantically incorrect.",
     "STRUCTURED_DATA_dateModified_EQUALS_datePublished: dateModified and datePublished are identical (2026-03-27T20:47:26.072Z), suggesting the modified date is never updated when the article is revised, reducing freshness signals to search engines."
    ],
    "tools": 5,
    "seconds": 33.7,
    "tokens_in": 5643,
    "tokens_out": 794
   },
   {
    "url": "https://www.freecodecamp.org/news/how-to-stop-letting-ai-agents-guess-your-requirements",
    "title": {
     "text": "How to Stop Letting AI Agents Guess Your Requirements",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "I spent 64% of my weekly Claude budget before Wednesday building a tool designed to reduce Claude usage. That's the kind of irony that deserves its own specification. The tool is spec-writer: a Claude",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL_MISMATCH: The page canonical URL (https://www.freecodecamp.org/news/how-to-stop-letting-ai-agents-guess-your-requirements/) has a trailing slash, but the fetched/final URL does not (https://www.freecodecamp.org/news/how-to-stop-letting-ai-agents-guess-your-requirements). These should be consistent to avoid duplicate-content signals.",
     "META_DESCRIPTION_TRUNCATED: The meta description is cut off mid-sentence ('...a Claude'), suggesting it exceeds the recommended length and will be truncated in SERPs.",
     "MISSING_LLMS_TXT: freecodecamp.org has no llms.txt file (404), reducing discoverability and guidance for AI crawlers.",
     "MISSING_SITEMAP: freecodecamp.org/sitemap.xml returns a 404, which can hinder search engine crawling and indexing.",
     "STRUCTURED_DATA_mainEntityOfPage_INCORRECT: The Article JSON-LD sets mainEntityOfPage @id to the site homepage (https://www.freecodecamp.org/news/) rather than the canonical URL of this specific article, which is semantically incorrect.",
     "STRUCTURED_DATA_datePublished_FUTURE: The datePublished (2026-03-24) is in the past relative to today (2026-12-12), but the dateModified matches datePublished exactly, suggesting the article has never been updated — this may be acceptable but worth reviewing for freshness signals."
    ],
    "tools": 5,
    "seconds": 27.72,
    "tokens_in": 5719,
    "tokens_out": 807
   },
   {
    "url": "https://www.freecodecamp.org/news/build-a-production-rag-system-with-cloudflare-workers-handbook",
    "title": {
     "text": "How to Build a Production RAG System with Cloudflare Workers – a Handbook for Devs",
     "said": 82,
     "true": 82,
     "countable": true
    },
    "description": {
     "text": "Most RAG tutorials show you a working demo and call it done. You copy the code, it runs locally, and then you try to put it in production and everything falls apart. This tutorial is different. I run ",
     "said": 200,
     "true": 200,
     "countable": true
    },
    "flags": [
     "CANONICAL MISMATCH: Fetched URL has no trailing slash but canonical tag points to the trailing-slash version (/handbook/), creating a URL inconsistency.",
     "META DESCRIPTION TRUNCATED: Meta description ends mid-sentence ('...I run '), suggesting it exceeds the character limit and is being cut off before conveying a complete message.",
     "SITEMAP MISSING: sitemap.xml returns 404; no XML sitemap is served from www.freecodecamp.org, reducing crawl discoverability.",
     "LLMS.TXT MISSING: No llms.txt file found (404); AI crawlers have no machine-readable guidance for this domain.",
     "STRUCTURED DATA – mainEntityOfPage INCORRECT: Article JSON-LD sets mainEntityOfPage @id to the section homepage (https://www.freecodecamp.org/news/) instead of the article's own canonical URL.",
     "STRUCTURED DATA – dateModified EQUALS datePublished: Both timestamps are identical (2026-03-18T23:05:13.062Z), suggesting the dateModified field is not being updated when the article is revised."
    ],
    "tools": 5,
    "seconds": 26.3,
    "tokens_in": 5809,
    "tokens_out": 964
   },
   {
    "url": "https://www.freecodecamp.org/news/author/dannwaneri/",
    "title": {
     "text": "Daniel Nwaneri - freeCodeCamp.org",
     "said": 33,
     "true": 33,
     "countable": true
    },
    "description": {
     "text": "Full-stack developer from Port Harcourt, Nigeria, specializing in edge computing and AI integration. I write comprehensive, production-focused tutorials based on real-world experience — sharing not just what works, but what fails and why. My articles include complete working code, actual performance metrics, and lessons learned from running systems at scale. Passionate about Cloudflare Workers, RAG systems, serverless architecture, and building cost-effective solutions that scale globally.   https://dannwaneri.com/",
     "said": 520,
     "true": 520,
     "countable": true
    },
    "flags": [
     "llms.txt missing (404) — no AI-crawlability hints for LLMs",
     "sitemap.xml missing at root domain (404) — may hinder crawl discovery",
     "Person JSON-LD: mainEntityOfPage points to /news/ root rather than the author's own canonical URL — weakens entity association",
     "Meta description contains a raw URL (https://dannwaneri.com/) appended at the end, which is redundant and reduces readability/CTR"
    ],
    "tools": 5,
    "seconds": 21.56,
    "tokens_in": 5368,
    "tokens_out": 522
   },
   {
    "url": "https://dev.to/dannwaneri/the-gatekeeping-panic-what-ai-actually-threatens-in-software-development-5b9l",
    "title": {
     "text": "The Gatekeeping Panic: What AI Actually Threatens in Software Development - DEV Community",
     "said": 89,
     "true": 89,
     "countable": true
    },
    "description": {
     "text": "\"If you use AI, you're not a real developer.\"  Same energy as every gatekeeping panic before it:... Tagged with ai, career, productivity, codenewbie.",
     "said": 149,
     "true": 149,
     "countable": true
    },
    "flags": [
     "sitemap.xml returns 404 at https://dev.to/sitemap.xml — no standard sitemap accessible from the domain root, which may hinder crawl discovery by search engines"
    ],
    "tools": 5,
    "seconds": 26.76,
    "tokens_in": 15697,
    "tokens_out": 769
   },
   {
    "url": "https://dev.to/dannwaneri/i-built-a-production-rag-system-for-5month-most-alternatives-cost-100-200-21hj",
    "title": {
     "text": "I Built a Production RAG System for $5/month (Most Alternatives Cost $100-200+) - DEV Community",
     "said": 95,
     "true": 95,
     "countable": true
    },
    "description": {
     "text": "TL;DR   I deployed a semantic search system on Cloudflare's edge that costs $5-10/month... Tagged with webdev, ai, cloudflare, architecture.",
     "said": 140,
     "true": 140,
     "countable": true
    },
    "flags": [
     "sitemap.xml returns 404 on dev.to — domain has no accessible XML sitemap, which may limit search engine crawl coverage",
     "JSON-LD @context uses http://schema.org instead of the preferred https://schema.org (applies to multiple nested objects including publisher and author)",
     "Article datePublished is 2025-12-24 — content is nearly 12 months old with no major update (dateModified only 1 day later on 2025-12-25), which may weaken freshness signals for competitive queries"
    ],
    "tools": 5,
    "seconds": 25.98,
    "tokens_in": 24543,
    "tokens_out": 903
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 15.25,
    "tokens_in": 5301,
    "tokens_out": 406
   },
   {
    "url": "https://dannwaneri.com/ai-agents/",
    "title": {
     "text": "AI Agent Developer for Hire | Python, Claude API",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Python AI agent developer for hire. Tool-use agents, MCP servers, and RAG pipelines with Claude API. Tiered cost routing, browser automation, production-ready.",
     "said": 159,
     "true": 159,
     "countable": true
    },
    "flags": [
     "MINOR: Structured data uses `Service` schema but omits potentially valuable properties such as `areaServed`, `serviceType`, `offers`, or `hasOfferCatalog` that could enrich rich result eligibility.",
     "MINOR: `llms.txt` is present and valid (881 bytes) but is quite small — consider expanding it with more detailed page-level descriptions to improve AI crawler comprehension.",
     "MINOR: sitemap.xml is present but small (1719 bytes) — verify it includes all important pages and is submitted to Google Search Console.",
     "MINOR: Only 26 links on the page — internal linking to related service or portfolio pages could improve crawl depth and topical authority signals.",
     "INFO: `sameAs` in structured data references GitHub and Dev.to but omits LinkedIn, which is a common trust signal for freelancer/service pages."
    ],
    "tools": 5,
    "seconds": 19.81,
    "tokens_in": 5077,
    "tokens_out": 606
   },
   {
    "url": "https://dannwaneri.com/seo-automation/",
    "title": {
     "text": "Python SEO Audit Agent | Cannibalization & Orphan Pages",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Python SEO audit agent built with Playwright and Claude API. Detects cannibalization, orphan pages, and position 4–20 quick wins. Open source, runs locally.",
     "said": 156,
     "true": 156,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 17.42,
    "tokens_in": 5622,
    "tokens_out": 562
   },
   {
    "url": "https://dannwaneri.com/cloudflare-automation/",
    "title": {
     "text": "Cloudflare Workers Developer for Hire | Remote",
     "said": 46,
     "true": 46,
     "countable": true
    },
    "description": {
     "text": "Cloudflare Workers developer for hire, remote. Production Workers APIs, Pages, D1 databases, KV storage, Vectorize RAG, and MCP servers — deployed, not demos.",
     "said": 158,
     "true": 158,
     "countable": true
    },
    "flags": [
     "JSON-LD Service schema is missing recommended properties: offers, areaServed, and serviceType — adding these would enrich rich-result eligibility",
     "Low internal link count (20 total links) — review internal linking strategy to improve crawl depth and topical authority",
     "sitemap.xml is very small (1,719 bytes) — verify that /cloudflare-automation/ is included and that the sitemap reflects all published pages"
    ],
    "tools": 5,
    "seconds": 22.4,
    "tokens_in": 5117,
    "tokens_out": 767
   },
   {
    "url": "https://dannwaneri.com/mcp-servers/",
    "title": {
     "text": "MCP Server on Cloudflare Workers | Daniel Nwaneri",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "MCP servers on Cloudflare Workers — edge-deployed, stateless, no infrastructure. Live: vectorize-mcp-worker (100k+ docs) and edge-context-mode (open source).",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 13.84,
    "tokens_in": 5100,
    "tokens_out": 392
   },
   {
    "url": "https://dannwaneri.com/hire-python-developer/",
    "title": {
     "text": "Hire a Freelance SciPy & Python Developer | Daniel Nwaneri",
     "said": 58,
     "true": 58,
     "countable": true
    },
    "description": {
     "text": "Freelance Python developer for hire — SciPy, matplotlib, aiohttp, Cloudflare Workers, pandas, AI agents with the Claude API. Remote. Production code.",
     "said": 149,
     "true": 149,
     "countable": true
    },
    "flags": [
     "Title tag leads with 'SciPy' ('Hire a Freelance SciPy & Python Developer') while H1 reads 'Hire a Freelance Python Developer' — the keyword mismatch between title and H1 may dilute topical relevance signals for the primary 'hire Python developer' query.",
     "Service schema is missing an 'offers' or 'priceRange' property, reducing eligibility for enhanced rich results and leaving pricing intent signals absent from structured data.",
     "The Person entity in the Service schema 'sameAs' array includes GitHub and dev.to but omits LinkedIn — a key trust and entity-disambiguation signal for a freelance professional profile."
    ],
    "tools": 5,
    "seconds": 22.84,
    "tokens_in": 5153,
    "tokens_out": 786
   },
   {
    "url": "https://naija-vpn.com/",
    "title": {
     "text": "NaijaVPN - Get Paid Internationally in Nigeria",
     "said": 46,
     "true": 46,
     "countable": true
    },
    "description": {
     "text": "Receive international payments as a Nigerian freelancer. Learn how Carter Efe gets paid, plus step-by-step guides for Cleva, Geegpay & Payoneer. Free tools.",
     "said": 156,
     "true": 156,
     "countable": true
    },
    "flags": [
     "BRAND/TOPIC MISMATCH: Domain name 'naija-vpn.com' strongly implies a VPN service, but the site is actually about Nigerian freelancer international payment solutions (Cleva, Geegpay, Payoneer). This creates significant user expectation mismatch and may confuse both users and search engines.",
     "ARTICLE SCHEMA: 'datePublished' is set to 2025-12-31 but today's date is 2026-12-12 and 'dateModified' is 2026-05-07 — a modified date newer than the published date is acceptable, but the published date appearing to be in the past relative to a future-dated modification warrants a content freshness review.",
     "ROBOTS.TXT: File is present but very small (67 bytes) — verify it is not accidentally blocking important pages or crawlers.",
     "LOW LINK COUNT: Only 27 links detected on the homepage, which may indicate thin internal linking structure for a site covering multiple tools and guides (Cleva, Geegpay, Payoneer)."
    ],
    "tools": 5,
    "seconds": 21.48,
    "tokens_in": 5740,
    "tokens_out": 635
   },
   {
    "url": "https://naija-vpn.com/creator-platform-payments-nigeria",
    "title": {
     "text": "Twitch, YouTube & TikTok: Creator Payments Nigeria 2026",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Nigerian creators on Twitch, YouTube & TikTok all get paid via a virtual dollar account (Cleva or Geegpay). How each platform pays + what you need.",
     "said": 147,
     "true": 147,
     "countable": true
    },
    "flags": [
     "robots.txt is very small (67 bytes) — verify it is not accidentally blocking important sections of the site (e.g. missing Sitemap directive or overly broad Disallow rules)"
    ],
    "tools": 5,
    "seconds": 15.89,
    "tokens_in": 5114,
    "tokens_out": 446
   },
   {
    "url": "https://naija-vpn.com/twitch-sub-to-naira",
    "title": {
     "text": "1 Twitch Sub = ₦1,500 Nigeria (Tier 1, 2 & 3 Prices 2026)",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Twitch Tier 1 sub costs ₦1,500 on desktop, ₦9,000 on iOS/Android in Nigeria. Streamers earn ₦3,450–₦4,830 per sub. 2026 rates, calculator & payout guide.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "301 REDIRECT: The audited URL (https://naija-vpn.com/twitch-sub-to-naira) issues a 301 permanent redirect to https://naija-vpn.com/twitch-payments-nigeria#calculator. The redirect destination includes a URL fragment (#calculator), which is unusual — fragments are client-side only and not passed to the server; crawlers may ignore the fragment, but it signals sloppy redirect management.",
     "REDIRECT CHAIN / FRAGMENT IN 301 TARGET: The 301 Location header appends a #calculator fragment to the redirect target. Search engines strip fragments, so the effective canonical destination is https://naija-vpn.com/twitch-payments-nigeria — confirm the redirect target is set without the fragment to avoid ambiguity.",
     "MISSING INTERNAL LINKS: The final page (twitch-payments-nigeria) has only 17 total links. For a content page targeting competitive queries ('Twitch sub in Nigeria'), internal linking to and from other site pages appears very thin, limiting PageRank flow and topical authority signals.",
     "LOW ROBOTS.TXT SIZE: robots.txt is only 67 bytes, suggesting minimal crawl directives. Verify that important sections are not accidentally blocked or that crawl budget is not wasted on low-value URLs."
    ],
    "tools": 8,
    "seconds": 31.38,
    "tokens_in": 11195,
    "tokens_out": 933
   },
   {
    "url": "https://naija-vpn.com/twitch-payments-nigeria",
    "title": {
     "text": "1 Twitch Sub = ₦1,500 Nigeria (Tier 1, 2 & 3 Prices 2026)",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Twitch Tier 1 sub costs ₦1,500 on desktop, ₦9,000 on iOS/Android in Nigeria. Streamers earn ₦3,450–₦4,830 per sub. 2026 rates, calculator & payout guide.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "TITLE_MISMATCH: Page title focuses on sub pricing (\"1 Twitch Sub = ₦1,500 Nigeria\") while H1 focuses on a broader topic (\"Twitch in Nigeria 2026 — Sub Prices & How Streamers Get Paid\") — these are misaligned and may confuse crawlers about the primary topic.",
     "ROBOTS_TXT_SMALL: robots.txt is only 67 bytes, suggesting minimal directives — verify crawl rules are intentional and not accidentally blocking important sections.",
     "LOW_LINK_COUNT: Only 17 links detected on the page, which may indicate thin internal linking; consider adding more contextual internal links to support site architecture and PageRank flow."
    ],
    "tools": 5,
    "seconds": 18.93,
    "tokens_in": 6052,
    "tokens_out": 576
   },
   {
    "url": "https://naija-vpn.com/youtube-payments-nigeria",
    "title": {
     "text": "Does YouTube Pay Nigerians? AdSense & Setup 2026",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "YouTube pays Nigerians via AdSense — $0.50–$2 CPM for local content, $3–$8 for diaspora. Receive with Cleva or Geegpay. Setup guide + fees.",
     "said": 139,
     "true": 139,
     "countable": true
    },
    "flags": [
     "LOW LINK COUNT: Only 11 links found on the page, which may indicate thin internal linking and limited topical authority signals.",
     "SMALL ROBOTS.TXT: robots.txt is only 67 bytes — likely minimal or near-empty; verify it is not accidentally blocking crawlers or missing important directives."
    ],
    "tools": 5,
    "seconds": 17.46,
    "tokens_in": 6080,
    "tokens_out": 485
   },
   {
    "url": "https://naija-vpn.com/tiktok-payments-nigeria",
    "title": {
     "text": "Does TikTok Pay Nigerians? Creativity Program 2026",
     "said": 50,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "TikTok pays Nigerians through the Creativity Program. Nigerian creators use virtual dollar accounts (Cleva or Geegpay) to receive payments. Full setup guide.",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [
     "LOW LINK COUNT: Only 12 internal/external links detected on the page, which may limit crawlability and topical authority signals.",
     "THIN INTERNAL LINKING: With only 12 total links, the page likely has minimal internal links, reducing PageRank distribution and contextual depth.",
     "SMALL SITEMAP: sitemap.xml is only 3,828 bytes, suggesting very few URLs are indexed — the site may have limited content depth.",
     "SMALL ROBOTS.TXT: robots.txt is only 67 bytes, which may indicate a minimal or incomplete crawl directive setup."
    ],
    "tools": 5,
    "seconds": 17.78,
    "tokens_in": 5310,
    "tokens_out": 553
   },
   {
    "url": "https://naija-vpn.com/twitch-payout-problems-nigeria",
    "title": {
     "text": "Twitch Payout Problems Nigeria 2026 — How to Fix",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Domiciliary accounts failing, ACH delays, PayPal workarounds — the 7 Twitch payout problems Nigerian streamers face in 2026 and how to fix each one.",
     "said": 148,
     "true": 148,
     "countable": true
    },
    "flags": [
     "Low internal link count (12 total links) — consider adding more internal links to improve crawlability and topical authority",
     "HowTo schema only documents 3 steps but the article promises 7 payout problems/fixes — structured data is incomplete and may miss rich-result eligibility for all content",
     "robots.txt is only 67 bytes — likely minimal; verify crawl rules are sufficient to protect any private/thin pages while allowing full indexing of key content"
    ],
    "tools": 5,
    "seconds": 20.73,
    "tokens_in": 5304,
    "tokens_out": 705
   },
   {
    "url": "https://naija-vpn.com/how-carter-efe-gets-paid",
    "title": {
     "text": "How Much Does Carter Efe Make on Twitch? ~₦70M/Month (2026)",
     "said": 59,
     "true": 59,
     "countable": true
    },
    "description": {
     "text": "Carter Efe earns ~₦70–84M/month (20,000+ subs). Income breakdown — subscriptions, bits, donations — and how Nigerian streamers receive Twitch payments.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [
     "Title and H1 mismatch: title reads 'How Much Does Carter Efe Make on Twitch? ~₦70M/Month (2026)' while H1 reads 'How Much Does Carter Efe Make on Twitch — and How He Gets Paid' — these should align closely for SEO consistency",
     "Article schema missing recommended 'image' property — Google's Article rich result guidelines strongly recommend an image field",
     "Article schema 'author' is typed as Organization instead of Person — Google prefers author to be a Person entity with a url or sameAs for E-E-A-T signals",
     "Low internal link count (7 total links) — very few internal links limits crawl equity distribution and topical authority",
     "Content may be stale: dateModified is 2026-07-04 but today is 2026-12-12 — earnings figures and exchange rates cited may be outdated"
    ],
    "tools": 5,
    "seconds": 25.51,
    "tokens_in": 5732,
    "tokens_out": 985
   },
   {
    "url": "https://naija-vpn.com/cleva-vs-geegpay",
    "title": {
     "text": "Cleva vs Geegpay 2026: Which Dollar Account Wins?",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "Cleva vs Geegpay (now Raenest) — tested for Nigerian creators. Cleva wins for Twitch ACH; Raenest for Upwork, Fiverr & multi-currency. Full fee breakdown.",
     "said": 154,
     "true": 154,
     "countable": true
    },
    "flags": [
     "CONTENT FRESHNESS — dateModified in structured data is 2026-05-26 but today is 2026-12-12; content may be over 6 months stale relative to a fast-changing fintech niche.",
     "STRUCTURED DATA — Article schema 'headline' (\"Cleva vs Geegpay (Raenest): Complete Comparison for Nigerian Creators\") does not exactly match the page H1 (\"Cleva vs Geegpay (Now Raenest): Which is Best for Nigerian Creators?\") or the title tag (\"Cleva vs Geegpay 2026: Which Dollar Account Wins?\"), creating three different title variants.",
     "STRUCTURED DATA — Article 'author' is typed as Organization (\"NaijaVPN\") instead of a Person entity; for an editorial article Google prefers a named Person author.",
     "STRUCTURED DATA — Article schema lacks 'image' property, which is required by Google for Article rich-result eligibility.",
     "LOW INTERNAL LINKING — Only 12 total links on the page; for a comparison-style article more internal links to related content would strengthen topical authority and crawl depth.",
     "ROBOTS.TXT — robots.txt file is only 67 bytes, suggesting it may be near-empty or missing important directives (e.g., Sitemap reference or disallow rules).",
     "LLMS.TXT — llms.txt exists and is served correctly (1 548 bytes); no issue, but content should be audited manually to ensure it accurately describes the site for AI crawlers."
    ],
    "tools": 5,
    "seconds": 23.06,
    "tokens_in": 5260,
    "tokens_out": 810
   },
   {
    "url": "https://naija-vpn.com/virtual-dollar-cards-nigeria",
    "title": {
     "text": "Best Virtual Dollar Cards for Nigerian Streamers 2026",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Best virtual dollar cards for Nigerian streamers: Grey & Geegpay (Raenest) receive + spend; Cleva is receive-only; Chipper Cash is spend-only. Fee comparison.",
     "said": 158,
     "true": 158,
     "countable": true
    },
    "flags": [
     "Low internal link count (only 13 links total on the page) — consider adding more contextual internal links to improve crawlability and topical authority",
     "Article JSON-LD: dateModified equals datePublished (2026-05-13) — if the page has been updated, dateModified should reflect the latest revision date",
     "Article JSON-LD: missing recommended 'image' property — Google requires an image for Article rich result eligibility",
     "Article JSON-LD: missing recommended 'publisher' property (Organization with name and logo) — required for full Article rich result eligibility on Google"
    ],
    "tools": 5,
    "seconds": 23.39,
    "tokens_in": 5123,
    "tokens_out": 841
   },
   {
    "url": "https://naija-vpn.com/payoneer-nigeria",
    "title": {
     "text": "Payoneer Nigeria & Grey App — Which Dollar Account to Use",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Payoneer vs Grey vs Cleva vs Geegpay for Nigerian freelancers. Compare fees, speed, and platform support to pick the right dollar account.",
     "said": 138,
     "true": 138,
     "countable": true
    },
    "flags": [
     "No structured data (JSON-LD) found on the page — adding Article, FAQPage, or BreadcrumbList schema would improve rich-result eligibility",
     "Title and H1 mismatch — title ends with 'Which Dollar Account to Use' while H1 ends with 'Which Dollar Account Actually Fits Your Use Case'; these should be consistent to reinforce the target keyword",
     "Very low internal link count (7 total links) — thin internal linking limits PageRank flow and crawl depth",
     "robots.txt is very small (67 bytes) — verify it is not accidentally blocking important sections of the site"
    ],
    "tools": 5,
    "seconds": 18.64,
    "tokens_in": 5020,
    "tokens_out": 566
   },
   {
    "url": "https://naija-vpn.com/invoice-in-dollars-nigeria",
    "title": {
     "text": "How to Create a Dollar Invoice in Nigeria (Free Tool)",
     "said": 53,
     "true": 53,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers can invoice clients in USD, GBP, or EUR. How to create a dollar invoice and receive payment into a virtual dollar account — free tool.",
     "said": 155,
     "true": 155,
     "countable": true
    },
    "flags": [
     "LOW LINK COUNT: Only 8 links found on the page, which may indicate thin internal linking and missed opportunities to distribute PageRank or guide users to related content.",
     "ROBOTS.TXT IS VERY SMALL (67 bytes): The robots.txt file is unusually small and may not adequately control crawl access across the site — worth reviewing its directives."
    ],
    "tools": 5,
    "seconds": 16.51,
    "tokens_in": 5299,
    "tokens_out": 504
   },
   {
    "url": "https://naija-vpn.com/fiverr-upwork-payment-nigeria",
    "title": {
     "text": "How to Receive Fiverr & Upwork Payments in Nigeria",
     "said": 50,
     "true": 50,
     "countable": true
    },
    "description": {
     "text": "Nigerian freelancers on Fiverr and Upwork can receive payments via Payoneer, Cleva, or Geegpay. Fastest and cheapest withdrawal method for each platform.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [
     "No structured data (JSON-LD) found on the page — adding Article, FAQPage, or HowTo schema would improve rich-result eligibility",
     "Low internal link count (10 total links) — expanding internal linking would support crawlability and topical authority"
    ],
    "tools": 5,
    "seconds": 15.89,
    "tokens_in": 5059,
    "tokens_out": 492
   },
   {
    "url": "https://naija-vpn.com/best-vpn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 54,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 145,
     "true": 145,
     "countable": true
    },
    "flags": [
     "LOW LINK COUNT: Only 19 internal/external links detected on the page — thin linking profile may limit crawl equity and topical authority signals.",
     "NO llms.txt CONTENT WARNING: llms.txt exists (1,548 bytes) but is very small; review whether it adequately describes site content for AI crawlers.",
     "ROBOTS.TXT VERY SMALL: robots.txt is only 67 bytes — verify it contains correct crawl directives and isn't missing important rules."
    ],
    "tools": 5,
    "seconds": 18.44,
    "tokens_in": 5659,
    "tokens_out": 551
   },
   {
    "url": "https://naija-vpn.com/cheapest-vpn-nigeria",
    "title": {
     "text": "Cheapest VPN for Nigeria 2026 — Free & Under ₦3,000/Month",
     "said": 57,
     "true": 57,
     "countable": true
    },
    "description": {
     "text": "Cheapest VPNs for Nigeria 2026: ProtonVPN (free forever), Windscribe (free 10GB/mo), Surfshark (~₦3,100/mo 2-yr plan). Tested on MTN, Airtel, Glo.",
     "said": 146,
     "true": 146,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: Article schema has identical datePublished and dateModified (2026-05-26), suggesting the page has never been updated since publication — search engines may treat the content as stale since today is 2026-12-12.",
     "STRUCTURED_DATA: Article schema is missing recommended properties such as 'image', 'publisher', and 'url', which limits eligibility for Google rich results.",
     "CONTENT: Low internal link count (15 total links on the page) may limit crawl equity distribution and topical authority signalling.",
     "AI_CRAWLABILITY: robots.txt is only 67 bytes — likely minimal; verify it does not accidentally block important crawlers or key page paths."
    ],
    "tools": 5,
    "seconds": 19.62,
    "tokens_in": 5176,
    "tokens_out": 576
   },
   {
    "url": "https://naija-vpn.com/vpn-for-android-nigeria",
    "title": {
     "text": "Best VPN for Android Nigeria 2026 — Free & Paid",
     "said": 47,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Best VPN apps for Android in Nigeria: NordVPN and Surfshark (paid), ProtonVPN (free). Safe APK downloads, best protocol for MTN, and battery-saving tips.",
     "said": 153,
     "true": 153,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 15.44,
    "tokens_in": 5470,
    "tokens_out": 424
   },
   {
    "url": "https://naija-vpn.com/vpn-for-mtn-nigeria",
    "title": {
     "text": "Best VPN for Nigeria 2026 — Tested on MTN, Airtel, Glo",
     "said": 54,
     "true": 54,
     "countable": true
    },
    "description": {
     "text": "Best VPNs for Nigeria 2026, tested on MTN, Airtel, Glo & 9mobile. NordVPN, Surfshark, ProtonVPN compared by speed, Naira price, and availability.",
     "said": 145,
     "true": 145,
     "countable": true
    },
    "flags": [
     "301 redirect: /vpn-for-mtn-nigeria permanently redirects to /best-vpn-nigeria — the original MTN-specific keyword slug is lost, which may dilute targeted organic traffic for 'VPN for MTN Nigeria' queries",
     "Low internal link count (19 total links) — page may lack sufficient internal linking to distribute PageRank and aid crawling of related content"
    ],
    "tools": 8,
    "seconds": 28.59,
    "tokens_in": 10602,
    "tokens_out": 892
   },
   {
    "url": "https://naija-vpn.com/nordvpn-nigeria-review",
    "title": {
     "text": "NordVPN Nigeria Review 2026 — MTN & Airtel Tested",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NordVPN Nigeria review 2026: Lagos server, tested on MTN and Airtel. Speeds, pricing in Naira, how to pay, and who it's best for in Nigeria.",
     "said": 140,
     "true": 140,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: Review schema uses an affiliate redirect URL (go.nordvpn.net) as the Product URL and Offer URL instead of the canonical product or review page — this may reduce schema trustworthiness and could cause Google Rich Result validation warnings",
     "STRUCTURED_DATA: AggregateRating on the Product has ratingCount of '1', which is extremely low and may suppress rich result eligibility or look untrustworthy to Google",
     "STRUCTURED_DATA: dateModified (2026-07-04) is over 5 months behind today's date (2026-12-12); for a 'Review 2026' page targeting competitive keywords, stale modified dates can hurt freshness signals",
     "CONTENT: Low internal link count (13 total links on page) limits internal link equity distribution and crawl depth across the site",
     "CRAWLABILITY: robots.txt is only 67 bytes — likely minimal; worth verifying it does not accidentally block important crawl paths or is missing a Sitemap directive"
    ],
    "tools": 5,
    "seconds": 21.83,
    "tokens_in": 6215,
    "tokens_out": 651
   },
   {
    "url": "https://naija-vpn.com/data-saver",
    "title": {
     "text": "NaijaVPN Data Saver — MTN, Airtel, Glo & 9mobile",
     "said": 48,
     "true": 48,
     "countable": true
    },
    "description": {
     "text": "Free Android app that saves up to 40% of your mobile data on MTN, Airtel, Glo and 9mobile. Built-in ad blocker, real-time data monitor, and battery saver.",
     "said": 154,
     "true": 154,
     "countable": true
    },
    "flags": [
     "llms.txt present but very small (1548 bytes) — verify it comprehensively describes all site content for AI crawlers",
     "robots.txt is only 67 bytes — likely minimal; confirm it does not unintentionally block important pages or crawlers",
     "SoftwareApplication schema lacks 'aggregateRating' and 'downloadUrl' fields — adding these would improve rich result eligibility on Google",
     "SoftwareApplication schema missing 'screenshot' and 'softwareVersion' properties — recommended for enhanced App rich results",
     "Only 17 links on the page — internal linking may be thin; consider adding more contextual links to related content or pages"
    ],
    "tools": 5,
    "seconds": 18.27,
    "tokens_in": 5289,
    "tokens_out": 562
   },
   {
    "url": "https://naija-vpn.com/save-mobile-data-nigeria",
    "title": {
     "text": "How to Save Mobile Data in Nigeria (2026 Guide)",
     "said": 47,
     "true": 47,
     "countable": true
    },
    "description": {
     "text": "Practical tips to make your data last longer on MTN, Airtel, Glo, and 9mobile. Includes a free app that saves up to 40% by blocking ads before they download.",
     "said": 157,
     "true": 157,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: Article schema uses an Organization as 'author' — Google recommends a Person type for article authorship; this may limit eligibility for author-rich results.",
     "STRUCTURED_DATA: Article 'datePublished' and 'dateModified' are identical (2026-05-06), suggesting the modified date was never updated or is a placeholder — Google may treat content as stale.",
     "STRUCTURED_DATA: Article schema 'headline' differs from the page <title> tag, which can create inconsistency signals for crawlers.",
     "STRUCTURED_DATA: Article schema 'description' differs from the meta description — keeping these aligned improves consistency.",
     "STRUCTURED_DATA: HowTo schema present but the page content appears to be an informational guide/article, not a purely procedural how-to — dual Article + HowTo schema is acceptable but should be validated against actual page content to avoid misleading rich results.",
     "AI_CRAWLABILITY: robots.txt is only 67 bytes — extremely small; verify it correctly allows all important crawlers and is not accidentally blocking sections of the site.",
     "CONTENT: Page has only 19 links total — a relatively low internal link count for a blog-style guide; consider adding more internal links to related content to strengthen topical authority and crawl depth."
    ],
    "tools": 5,
    "seconds": 22.38,
    "tokens_in": 5659,
    "tokens_out": 705
   },
   {
    "url": "https://naija-vpn.com/about",
    "title": {
     "text": "About NaijaVPN - Nigerian Invoice & Payment Tools",
     "said": 49,
     "true": 49,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN is a Nigerian-owned SaaS company providing invoice tools and payment guides for freelancers. Based in Port Harcourt, Rivers State.",
     "said": 139,
     "true": 139,
     "countable": true
    },
    "flags": [
     "TITLE_MISMATCH: Page title ('About NaijaVPN - Nigerian Invoice & Payment Tools') references 'Invoice & Payment Tools' while the domain name is 'naija-vpn.com' — potential brand confusion between a VPN service and a SaaS invoicing tool; consider aligning the domain name, brand, and title for clarity.",
     "FOUNDING_DATE_FUTURE: Organization schema has foundingDate '2025-12', which is in the past relative to today (2026-12-12), but the AboutPage schema has dateModified '2026-05-07' — verify these dates are accurate and consistent.",
     "LOW_LINK_COUNT: Only 8 links were found on the page, suggesting thin internal linking; consider adding more relevant internal links to improve crawlability and user navigation.",
     "ROBOTS_TXT_MINIMAL: robots.txt is only 67 bytes, which is very small — confirm it correctly allows or disallows the intended crawlers and does not inadvertently block important pages."
    ],
    "tools": 5,
    "seconds": 19.61,
    "tokens_in": 4791,
    "tokens_out": 621
   },
   {
    "url": "https://naija-vpn.com/privacy",
    "title": {
     "text": "Privacy Policy - NaijaVPN",
     "said": 25,
     "true": 25,
     "countable": true
    },
    "description": {
     "text": "NaijaVPN privacy policy. We only collect invoice data, not passwords or payment information.",
     "said": 92,
     "true": 92,
     "countable": true
    },
    "flags": [
     "STRUCTURED_DATA: WebPage schema is missing the recommended 'author' property",
     "STRUCTURED_DATA: WebPage schema publisher Organization is missing 'url' and 'logo' properties, limiting rich-result eligibility",
     "AI_CRAWLABILITY: robots.txt is only 67 bytes — likely minimal/near-empty; verify it doesn't inadvertently block important crawlers",
     "CONTENT: Very low internal link count (6 links total) — page may be isolated with little internal linking support",
     "STRUCTURED_DATA: 'datePublished' (2025-12-31) predates 'dateModified' (2026-05-07) which is valid, but datePublished appears to be in the past relative to a live VPN service page — verify accuracy"
    ],
    "tools": 5,
    "seconds": 18.62,
    "tokens_in": 4972,
    "tokens_out": 574
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 14.13,
    "tokens_in": 5277,
    "tokens_out": 378
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [
     "NOTICE: H1 ('Daniel Nwaneri') is the site owner's name only — consider including a keyword or role descriptor to better match the page title ('Remote AI Agent Developer | Python, Claude & Cloudflare') and reinforce topical relevance.",
     "NOTICE: Both JSON-LD blocks (Person and ProfessionalService) use 'https://dannwaneri.com' (without trailing slash) as their 'url' value, while the canonical and final URL resolve to 'https://dannwaneri.com/' (with trailing slash) — align these for consistency.",
     "NOTICE: robots.txt is very small (70 bytes) — verify it correctly references the sitemap and sets appropriate crawl rules."
    ],
    "tools": 5,
    "seconds": 19.17,
    "tokens_in": 5297,
    "tokens_out": 558
   },
   {
    "url": "https://dannwaneri.com/",
    "title": {
     "text": "Remote AI Agent Developer | Python, Claude & Cloudflare",
     "said": 55,
     "true": 55,
     "countable": true
    },
    "description": {
     "text": "Production-grade AI agents, real-browser SEO tools, cost-efficient Cloudflare solutions. Dogfooded with real results. Remote for international clients.",
     "said": 151,
     "true": 151,
     "countable": true
    },
    "flags": [],
    "tools": 5,
    "seconds": 15.27,
    "tokens_in": 5306,
    "tokens_out": 408
   }
  ]
 }
};
