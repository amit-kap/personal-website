# Domain status: analytics, Google Search, agent readiness

Checked live on 2026-12-08 (curl of each domain + a `site:amitkap.com` search). Search Console and Umami dashboards were not opened, so indexing numbers are not in this report.

`amitka.com` is not your domain (it resolves to an unrelated IP and times out). This report assumes you meant `amitkap.com`.

## Summary

| | amitkap.com | glaze | monocle | record-player |
|---|---|---|---|---|
| Umami (people, events) | Yes | **No** | **No** | **No** |
| Cloudflare Web Analytics | Yes (automatic) | Yes (under amitkap.com) | Yes (own site) | Yes (under amitkap.com) |
| Search Console | Verified (Domain property) | Covered by Domain property | Covered | Covered |
| In search index | Home, CV, work pages, 1 case study | **Not found** | Home | **Not found** |
| robots.txt | Good, links sitemap | Cloudflare comment block only, no sitemap | **Returns the homepage HTML** | Cloudflare comment block only, no sitemap |
| sitemap.xml | Yes, 9 URLs | **404** | **Returns homepage HTML** | **404** |
| Canonical / OG image | Yes / Yes | **No / No** | **No / No** | Yes / Yes |
| Structured data (JSON-LD) | Person | No | No | No |
| Text without JavaScript | **~77 words (empty `#root`)** | **~7 words** | ~1,950 words | ~420 words |
| llms.txt | Yes, + llms-full.txt + /agent | **404** | **Returns homepage HTML** | **404** |
| Real 404 for missing pages | Yes | Yes | **No, every path returns 200** | Yes |

Also found: `glaze-studio.amitkap.com` is still in the search index ("Glaze Studio … Sign in") but no longer resolves.

## Findings by domain

### amitkap.com
- Analytics: Umami is live, limited to `amitkap.com`. Cloudflare Web Analytics is on (automatic setup). Its beacon is only injected for browser requests, which is why a plain curl did not show it.
- Search: well set up (canonical, per-route head, sitemap, JSON-LD, www redirect). Only 1 of 3 case studies showed up in the index check.
- Agents: best of the four (llms.txt, llms-full.txt, /agent). Weak spot: the prerender writes only the `<head>`; the body is an empty React shell. AI crawlers (GPTBot, ClaudeBot, PerplexityBot) do not run JavaScript, so on any page other than llms.txt they see only the title and description.

### glaze.amitkap.com
- Analytics: none.
- Search: not indexed. Client-rendered page with ~7 words of HTML, no canonical, no OG image, no sitemap.
- Agents: weakest of the four, and it matters most here. A component library is something people ask agents to install and use, and there is nothing machine-readable: no llms.txt, no docs as text.

### monocle.amitkap.com
- Analytics: Cloudflare Web Analytics only, so pageviews but no visitors or download-click events.
- Search: indexed, content is in the HTML. But the host serves the homepage for every path, so `robots.txt`, `sitemap.xml` and `llms.txt` all return HTML, and any URL is a 200 (soft 404). No canonical, no OG image (shares show no picture).
- Agents: the text is readable, but there is no llms.txt despite the product being for agents' files.

### record-player.amitkap.com
- Analytics: none.
- Search: good meta (canonical, OG image, Twitter card), ~420 words in the HTML. Not yet in the index; no sitemap to tell Google it exists.
- Agents: readable HTML, no llms.txt.

## Action items

Ordered by value for effort. "You" = needs your dashboard login; the rest is code.

### Now
1. **You, Umami:** add glaze, monocle and record-player as websites in Umami Cloud (check the plan's site limit first). Send me the three website IDs.
2. **Code:** add the Umami script to each subdomain with `data-domains` set to that host, plus `data-umami-event` on the main CTAs (Monocle download, Record Player download / App Store, Glaze GitHub / npm / Studio).
3. **Code, monocle:** serve a real `robots.txt`, `sitemap.xml` and 404, and stop the catch-all 200.
4. **Code, glaze + record-player:** add a `sitemap.xml` and a `Sitemap:` line in robots.txt. Cloudflare manages these robots files, so either turn off the managed robots.txt for these hosts or ship your own.
5. **You, Search Console:** once the sitemaps are live, submit all four, then request indexing for the glaze and record-player home pages.
6. **You, Search Console:** Removals → remove `glaze-studio.amitkap.com`.

### Next
7. **Code, glaze:** prerender the landing page and docs to static HTML (title, description, canonical, OG image, real text in the body). Without this it will not rank or be read by agents.
8. **Code, monocle:** add canonical and an OG image.
9. **Code, all three subdomains:** add an `llms.txt` (what it is, install/download link, key docs pages). For Glaze, also an `llms-full.txt` with component usage, since that is what an agent needs to write code with it.
10. **Code, amitkap.com:** prerender page bodies too, not only the head, so AI crawlers read the case studies, not just their titles. This is a technical choice the prd does not cover, so it needs a `decisions.md` entry.
11. ~~Cloudflare Web Analytics on amitkap.com~~: false alarm. It works, and also covers glaze and record-player (they report under the amitkap.com site); Monocle has its own site.

### Later
12. JSON-LD on the subdomains: `SoftwareApplication` for Monocle and Record Player, `SoftwareSourceCode` for Glaze.
13. Glaze: publish a shadcn-style registry or an MCP endpoint so agents can install components directly.
14. Cloudflare AI Crawl Control: confirm AI crawlers are allowed on all four hosts and watch who fetches llms.txt.
