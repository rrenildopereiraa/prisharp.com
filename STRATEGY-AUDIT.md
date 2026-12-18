# Prisharp: coverage audit and strategy

18 December 2026. Written before any more catalog work. Nothing in the repository was changed to produce it.

## How this was measured

- **Catalog:** the 956 technology files in `apps/extension/src/catalog/technologies`, grouped by category.
- **Crawl:** `pnpm crawl --report` re-run with all 956 technologies over the saved crawl. That crawl holds the homepages of the Tranco top 10,000 sites, of which 7,888 opened, saved on 13 December. The tracked `crawl/README.md` the run rewrites was put back afterwards.
- **Gap scan:** two separate scans of the same 7,888 saved pages for about 55 patterns of technologies the catalog lacks, or that it may under-detect. Every "missing" claim below was checked against the catalog files by hand. Two that looked missing at first are already there: HubSpot Analytics and Cloudflare Zaraz. Platform counts were also checked against patterns written independently of Prisharp's catalog.
- **Benchmark:** `bench/results.json`, `bench/verdicts.json` and `scripts/bench.mjs`, as committed. The last run was 14 December, on Prisharp 1.4.0, across 40 sites.
- Wappalyzer's fingerprints were not read, following the repository's rule.

Counts from the crawl are **top-10,000 homepage counts**. As the next section shows, that population is the largest source of bias in everything the project measures today.

---

## 1. Honest assessment of current coverage

### What is strong

- **The modern JavaScript stack.** This covers frameworks, routers, component libraries, icon sets, build tools, CSS approaches and hosting platforms. Prisharp sees things here Wappalyzer does not. On the benchmark, Wappalyzer missed:
  - Webpack 14 times
  - Next.js App Router 9 times
  - Zod 8 times
  - Base UI 6 times
  - Vite 4 times
  - cmdk 3 times

  This is real, and nobody else does it as carefully.

- **Precision culture.** The signal files show deliberate false-positive avoidance. For example, Segment refuses `__SEGMENT_INSPECTOR__` because Customer.io sets it too, and Varnish is ruled out when Fastly's headers are present. Every finding carries its evidence.
- **Versions** read from the running code (`next.version`, `__svelte.v`) rather than guessed from file names.
- **Ads, analytics and consent** are deep:
  - 166 ad and tag technologies, 47 of them on 50 or more top sites
  - 113 analytics technologies, 34 of them on 50 or more
  - 30 consent tools

### What the numbers actually say

| Sites in the top 10,000 a technology shows on | Technologies | Share |
| --------------------------------------------- | ------------ | ----- |
| 0                                             | 90           | 9%    |
| 1–4                                           | 159          | 17%   |
| 5–49                                          | 471          | 49%   |
| 50 or more                                    | 236          | 25%   |

- About a quarter of the catalog does most of the work on popular sites.
- That does **not** make the rest dead weight. The 90 on zero sites include:
  - BigCommerce, PrestaShop, Shopware and Ecwid
  - Gorgias, Okendo, Stamped and Postscript
  - Searchanise and Boost Commerce

  Those are common technologies on small and mid-size stores, which barely appear in a top-10,000 list.

- The zero list also holds technologies that are fine to have but serve a developer audience, not a buyer: Leptos, Dioxus, Wasp, Enhance, Datastar, Fred, EmDash, \_hyperscript, Docsify and others.

### Why users see fewer technologies than Wappalyzer, while the benchmark says the opposite

The benchmark says Prisharp found 629 right technologies against Wappalyzer's 484. Users say Prisharp shows fewer. **Both are true**, for five reasons:

1. **The benchmark is on Prisharp's home turf.**
   - About 18 of the 40 sites are developer, framework or SaaS sites.
   - It has no small WordPress site, no small Shopify store, no Wix, Squarespace or Duda business site, no non-English site and no B2B site built on HubSpot or Marketo.
   - Even on this set, Wappalyzer shows the higher raw count on 24 of 40 sites, and Prisharp on 14.
2. **Whole classes of facts are not modelled.**
   - Programming languages: PHP is in the `x-powered-by` header of 154 top sites, often with its version.
   - Hosting control panels: Plesk is on 32.
   - Managed WordPress hosts: WP Engine on 82, Pantheon on 59.
   - Themes: 600 of the 745 WordPress sites (81%) name their theme in a `/wp-content/themes/` path.
   - The benchmark marks PHP, MySQL, Python, PostgreSQL, Open Graph, PWA, RSS, HTTP/3 and Priority Hints as "ignore". That removes them from the score, so the benchmark cannot see the gap users see.
3. **The long tail is missing, and the process cannot add it.**
   - `pnpm crawl --check` requires two sites in the top 10,000.
   - Shopify shows on only 31 of 7,888 top sites (0.4%), WooCommerce on 6 and Magento on 3, though these platforms run millions of stores.
   - This isn't a detection failure. An independent count, using `cdn.shopify.com` paths and `Shopify.shop`, finds 27 Shopify sites, all of which Prisharp also finds. The population is the problem.
   - Shopify apps, WordPress plugins, themes and small-business site builders can never pass a gate measured on that population. So the catalog's own process guarantees it looks thin exactly where agencies and store owners work.
4. **Presentation.**
   - **Site checks.** Prisharp shows Open Graph, a feed and a manifest as "site checks" and doesn't count them. Wappalyzer counts them as technologies, along with HTTP features such as Priority Hints and HTTP/3.
   - **Split names.** Wappalyzer splits some products where Prisharp names one: Google Cloud CDN, Load Balancing, Storage and Trace are one "Google Cloud" in Prisharp (`bench/aliases.json`).
   - **The result.** A side-by-side reader sees, for example, 4 against 11 on MDN. All of Wappalyzer's extra findings there are Priority Hints, PWA, RSS and Varnish.
5. **Observation.**
   - **One snapshot.** Prisharp collects once. Wappalyzer keeps watching every request for as long as the tab is open, so tags that Google Tag Manager injects late are seen by it and can be missed by Prisharp.
   - **No cookie signal.** Prisharp has no cookie signal kind at all. Cookie names are among the strongest evidence for server technology (`PHPSESSID`, `laravel_session`, `JSESSIONID`, `ASP.NET_SessionId`, `csrftoken`), for platforms (`_shopify_y`, `PrestaShop-*`, Magento's `form_key`) and for bot protection (Akamai's `_abck`, Cloudflare's `__cf_bm`).

**Verdict:** Prisharp is the most precise and best-evidenced detector for the modern JavaScript stack, with deep ad and analytics coverage. It is weak on the server side, on the small-business long tail, and on everything only visible through cookies or over time. Today's benchmark cannot see these weaknesses. The "fewer than Wappalyzer" feedback is mostly accurate and should be treated as such.

---

## 2. The most important coverage gaps

In order of impact on a real user:

1. **The small-business and e-commerce long tail.** This means:
   - WordPress themes and page builders
   - form and cache plugins
   - Shopify themes and apps
   - Wix, Squarespace and Duda business sites
   - Weebly, Jimdo, GoDaddy Website Builder, Site123 and Webnode

   Not measurable with the current crawl, which is gap 6.

2. **The server side:** language, hosting panel, managed host and enterprise CMS.
   - PHP is in headers on 154 sites, Plesk on 32, WP Engine on 82 and Pantheon on 59.
   - Sitecore: its `/-/media/` path shows on 26 sites (adp.com, arm.com, carnival.com, coveo.com). Each still needs confirming.
   - Bitrix is on 9, mostly in Russian-speaking markets.
3. **Engine blind spots.**
   - There are no cookie signals.
   - There is only one observation moment.
   - Only the page's own response headers are read, not those of its assets.
4. **Measured gaps in existing entries.** Most suspected recall gaps checked out fine:

   | Entry        | Prisharp | Scan | Note                                                                                                                                                                                                                      |
   | ------------ | -------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Facebook SDK | 123      | 123  | No gap                                                                                                                                                                                                                    |
   | HUMAN        | 49       | 49   | No gap                                                                                                                                                                                                                    |
   | YouTube      | 266      | 290  | Close                                                                                                                                                                                                                     |
   | Baidu Tongji | 34       | 61   | 27 sites define Baidu's `_hmt` queue while its script never loaded in the crawl                                                                                                                                           |
   | Varnish      | 129      | 443  | 333 responses carry Varnish in `via` without `x-varnish`, mostly Fastly, which Prisharp names Fastly by design. 28 carry a bare `via: varnish` that the entry's patterns can't match: a small real gap.                   |
   | WordPress    | 745      | 821  | 84 sites load `/wp-content/` or `/wp-includes/` files without being found as WordPress (abc.es, acronis.com, adblockplus.org). Some will be headless WordPress or files hot-linked from another site. **To investigate.** |

   The Varnish difference is mostly a _definition_ question. Yet the benchmark scored Varnish as a Prisharp miss on MDN, BBC, Etsy and The Verge, and all four answer with Fastly's `x-served-by: cache-…` header. This contradicts the catalog's own rule, and shows why the benchmark needs written definitions.

5. **B2B marketing and CRM beyond HubSpot and Marketo.** HubSpot is covered well: Analytics on 282 sites, Forms on 185, Banner on 154, Ads on 118 and Chat on 53. Missing are:
   - Salesforce Marketing Cloud, on 13 top sites
   - ActiveCampaign, on 8
   - Microsoft Dynamics 365 Marketing, on 5
   - Zoho's CRM and marketing scripts (only Zoho PageSense and SalesIQ exist)

   All are small in the top 10,000 and large in the long tail.

6. **The measuring population itself.** The top 10,000 is enterprises, media, ad tech and pornography, not the sites Prisharp's likely customers analyse. Phase 16, "crawl the top 50,000", keeps that bias.
7. **Content and community platforms:** Discourse, Substack, Medium, Blogger, phpBB, XenForo, Moodle, Teachable, Thinkific and Kajabi. All are absent. All are common in the long tail and nearly invisible in the top 10,000.

Not gaps, despite appearances: TypeScript and Babel cannot be seen in a browser, so they should not be added. MySQL inferred from WordPress is inference, not observation; Tier 0, item 0.4, proposes how to handle it.

### Where Wappalyzer finds what Prisharp misses, and where Wappalyzer is wrong

From the 14 December benchmark. All verdicts there are unaudited (section 4), so these lists show where to look, not settled results.

**Wappalyzer found it, Prisharp didn't, and the verdict says it's there:**

| Technology         | Times | Sites                                     | Cause                                                                                          |
| ------------------ | ----- | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Varnish            | 3     | MDN, BBC, Etsy, The Verge (all on Fastly) | A definition: Prisharp names Fastly instead                                                    |
| Amazon S3, AWS     | 2 + 2 | kyliecosmetics.com, webflow.com           | Prisharp reads the page's own response headers only, never those of the files it loads from S3 |
| Google Analytics   | 1     | stripe.com                                | Not established; a tag loaded late is likely (Tier 0, item 0.2)                                |
| Monaco Editor      | 1     | clerk.com                                 | Loaded on demand, after the snapshot (item 0.2)                                                |
| Afterpay           | 1     | kyliecosmetics.com or gymshark.com        | Not established                                                                                |
| Akamai Bot Manager | 1     | nike.com                                  | No entry; needs the `_abck` cookie (item 0.1)                                                  |

**Wappalyzer findings the verdicts call wrong:** Campaign Manager 360 ×7, Amazon Web Services ×6, Amazon S3 ×4, Bootstrap ×3, Supabase ×2, Cloudflare ×2, and 30 more once each. 54 in all.

**Wappalyzer findings that aren't technologies in a useful sense:**

- Open Graph on 34 sites, Priority Hints on 29, PWA on 16, RSS on 15 and HTTP/3 on 13.
- PHP and MySQL implied from WordPress, with no observed evidence, 3 times each.
- Bidders seen only in a site's ad auction: Index Exchange, PubMatic, TripleLift and others.

### Technologies that appear together

From the technologies found on each crawled site, taken from the catalog at crawl time. "×9" means nine times as common alongside the anchor as across all sites.

| On sites with     | Sites | Most typical partners                                                                                  |
| ----------------- | ----- | ------------------------------------------------------------------------------------------------------ |
| WordPress         | 745   | Yoast SEO 374 (×9.2), Twemoji 140 (×8.9), jQuery Migrate 291 (×7.3), Font Awesome 262, Swiper 155      |
| Shopify           | 31    | Shop Pay 13, Judge.me 6, Klaviyo Reviews 5, PayPal 8, Apple Pay 8, Klaviyo 7                           |
| Next.js           | 810   | App Router 445 (×8.4), Turbopack 318 (×8.4), Vercel 140 (×6.8), Motion 121, Radix UI 205, Tailwind 396 |
| HubSpot Analytics | 278   | HubSpot Chat 52 (×25), HubSpot Forms 167 (×22), Webflow 44 (×9.4), LinkedIn Insight Tag 155            |
| Marketo           | 168   | Bizible 29 (×30), Marketo Forms 35, Qualified 58 (×22), 6sense 42 (×21), ZoomInfo 52 (×18), G2 28      |
| Webflow           | 115   | Intellimize 24 (×45), GSAP 58 (×11), HubSpot Analytics 44, HubSpot Forms 28                            |
| Prebid.js         | 327   | Magnite 56 (×20), LiveRamp 72 (×14), Blockthrough 52, Comscore 128, Amazon Ads 164, Lotame 120         |
| Vue               | 431   | Nuxt 129 (×16), Vite 139 (×5.9), Day.js 75                                                             |

What this shows:

- **Already strong clusters.** The B2B marketing stack (Marketo, Bizible, 6sense, ZoomInfo, Qualified, G2), the publisher ad stack (Prebid with its bidders and identity providers) and the Next.js stack are covered with their partners. That is useful for sales intelligence today.
- **Shopify.** Its typical partners are apps (Judge.me, Klaviyo Reviews), but 31 stores are too few to rank Shopify apps. Its partner list can only come from a long-tail sample.
- **A recall check to build later.** List the sites that have a technology's usual partner but not the technology itself, such as sites with Marketo Forms where Marketo itself isn't found. Each such list is a short set of pages to open by hand.

---

## 3. Prioritized must-have list

**Default audience:** agencies, consultants and sales teams, because they pay. Developers are second, because they spread the word. A security or compliance audience would reorder the list towards versions and consent, as noted.

Positive sites below are from the saved crawl. Counts are top-10,000 homepages; the long tail will be larger for everything marked SMB.

### Tier 0: engine changes that unlock many technologies

| #   | Change                                                                                                                                                                                       | Why it matters                                                                                                                                 | Risk                                                                                                                                                                                                      |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0.1 | A `cookie` signal kind on cookie **names** only. Start from `document.cookie` in the page, which needs no new permission and is read locally like everything else.                           | Server languages and frameworks, platforms, bot protection and marketing tools. Many of today's single-signal detections gain a second signal. | HttpOnly cookies stay invisible without the `cookies` permission, a decision to make later. Names like `session` are generic, so only vendor-specific names. Never read or show values.                   |
| 0.2 | A second look: collect again a few seconds after load, or when the popup opens, and merge the two.                                                                                           | Tags injected late by tag managers and consent tools.                                                                                          | Cost on every page for the toolbar count. Measure how many findings it adds before keeping it.                                                                                                            |
| 0.3 | A generic **theme readout** rather than one file per theme. WordPress: the slug in `/wp-content/themes/<slug>/` and its parent. Shopify: `Shopify.theme` with its name and `theme_store_id`. | One rule names the theme on 600 of 745 WordPress sites (81%). Phases 23–25 plan 750 files for less coverage.                                   | Slugs aren't always the product name (`hello-elementor`, `bricks-child`). Show the slug as found, and map the top 50 to names. Custom themes (`ziff-davis-theme`) are the site's own: say "custom theme". |
| 0.4 | A **"reported"** tier for facts a server states about itself (`x-powered-by: PHP/7.4.33`, `x-aspnet-version`). Inferred facts like MySQL from WordPress stay out.                            | Closes most of the language and panel gap honestly, and keeps "observed" separate from "inferred".                                             | Headers can be stale or spoofed. Label them as what the server says.                                                                                                                                      |

### Tier 1: add first

| Technology                                  | Why, and for whom                                                                                                          | Evidence (top 10,000)                                                                                                              | False-positive risk                                                                                                       | Positive                                                              | Negative                                                                          |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| PHP, with version (new "Language" category) | The fact agencies and security auditors check first. An end-of-life version (7.x) is a sales lead and a security finding.  | `x-powered-by: PHP/x.y` on 154 sites; later `PHPSESSID`                                                                            | Low from the header. A missing header proves nothing, so never report "not PHP".                                          | adg.de (`PHP/8.3.37, PleskLin`), adswizz.com                          | `x-powered-by: PleskLin` alone; `x-powered-by: Express`                           |
| WP Engine                                   | Managed WordPress host. Agencies sell migrations and maintenance.                                                          | `wpe-backend` or `x-powered-by: WP Engine` on 82                                                                                   | Low. Both headers are WP Engine's own.                                                                                    | amnesty.org, alphonso.tv                                              | A Kinsta site (`x-kinsta-cache`)                                                  |
| Pantheon                                    | Managed WordPress and Drupal host. Same buyer.                                                                             | `x-pantheon-*` headers on 59                                                                                                       | Low                                                                                                                       | aclu.org, akc.org                                                     | A plain Fastly site with no `x-pantheon-*` header                                 |
| Plesk                                       | Hosting panel. Points to shared or self-managed hosting, which matters for maintenance sales.                              | `PleskLin` or `PleskWin` in `x-powered-by` on 32                                                                                   | Low                                                                                                                       | adg.de                                                                | A cPanel site                                                                     |
| WordPress theme (via 0.3)                   | The most-asked WordPress question after the plugins.                                                                       | Theme path on 600 of 745 WordPress sites                                                                                           | Covered under 0.3                                                                                                         | hello-elementor (27 sites), generatepress (15), Divi (10), bricks (9) | A `/wp-content/themes/` path on an image hot-linked from another site             |
| Shopify theme (via 0.3)                     | The store owner's first question.                                                                                          | `Shopify.theme =` in the HTML of 14 of 31 Shopify sites                                                                            | Low. Name and theme id come from Shopify.                                                                                 | august.com, daisonet.com                                              | A non-Shopify page quoting "Shopify.theme" in a script                            |
| Cloudflare Rocket Loader                    | Performance audits. It defers every script and often breaks sites.                                                         | `rocket-loader.min.js` on 93                                                                                                       | Low                                                                                                                       | angelone.in                                                           | A Cloudflare site without it                                                      |
| Gravity Forms                               | The top commercial WordPress form plugin. Lead-generation and agency use.                                                  | `/plugins/gravityforms/` or `gform_wrapper` on 35                                                                                  | Low                                                                                                                       | ap.org, alchemer.com                                                  | A page linking to gravityforms.com                                                |
| WPBakery                                    | Page builder on a large share of older WordPress sites. A rebuild lead.                                                    | `/plugins/js_composer/` on 21                                                                                                      | `vc_row` classes can outlive the plugin, so weigh classes at 50 and the path at 100.                                      | 24.hu                                                                 | A site with `vc_row` only in CSS copied into a theme                              |
| HubSpot CMS                                 | Agencies build and maintain HubSpot sites. Prisharp already names five HubSpot products, but not the CMS the site runs on. | `<meta name="generator" content="HubSpot">` on 37, the same 37 that load `/hs/hsstatic/` or `/_hcms/` files                        | Low from the generator tag. `hubspotusercontent` alone (31 sites) is not enough: other sites host forms and images there. | adikteev.com, appier.net                                              | A Webflow or WordPress site with HubSpot Forms and images on `hubspotusercontent` |
| Apollo Client                               | Shows GraphQL. Developer audience, and useful in API and security audits.                                                  | `__APOLLO_CLIENT__` or `__APOLLO_STATE__` on 58. Another 90 show only Apollo's `@wry/context` slot, which isn't enough on its own. | `@wry/context` is Apollo's dependency but can come with other packages, so it can only be a second signal.                | 500px.com, adac.de                                                    | Apollo.io's tracker, which is a different product                                 |
| Akamai Bot Manager (after cookies, Phase 3) | Missed on the benchmark; Wappalyzer found it. Bot protection matters for scraping and security buyers.                     | `/akam/<n>/` script path (1 site); really needs the `_abck` cookie (0.1)                                                           | Low once cookies are read                                                                                                 | southwest.com                                                         | An Akamai CDN site with no `_abck` cookie                                         |
| Baidu Tongji: `_hmt` alone                  | A recall fix in an existing entry. 27 sites missed (44%).                                                                  | The `_hmt` queue that Baidu's own snippet defines                                                                                  | Low, but check that no other script names a global `_hmt`.                                                                | 10jqka.com.cn                                                         | A page with `hm.baidu.com` in a link only                                         |

### Tier 2: candidates to measure, once a long-tail sample exists

These are not proposals yet: each needs its own evidence, risks and test sites from that sample. Rank them by measured long-tail prevalence, not by guesswork:

- **Site builders:** Duda, Weebly, Jimdo, GoDaddy Website Builder (a separate entry from GoDaddy hosting), Strikingly, Site123, Webnode, Hostinger Website Builder and Carrd.
- **WordPress plugins:**
  - forms: WPForms, Ninja Forms
  - cache: Autoptimize, LiteSpeed Cache, W3 Total Cache
  - security: Wordfence, Sucuri
  - commerce: WooCommerce extensions
- **Shopify apps:** the top apps by measured share, not a fixed 1,000.
- **Martech and CRM:** Salesforce Marketing Cloud, ActiveCampaign, Dynamics 365 Marketing and Zoho CRM and Campaigns.
- **Communities, blogs and courses:** Discourse, Substack, Medium, Blogger, phpBB, XenForo, Moodle, Teachable, Thinkific and Kajabi.
- **CMS:** Sitecore (moved down from Tier 1 until its 26 sites are confirmed), Bitrix, Kentico, Contao, Liferay and Odoo.
- **Charts and editors** (developer interest, low commercial value): Highcharts, ECharts, CKEditor, TinyMCE and Quill.

### Do not prioritize

- **The 1,000 npm libraries of Phases 32–36.** Prisharp's best niche, but the least commercially relevant part of the plan.
- **Technologies that can't be seen** (TypeScript, Babel), and inferred databases.

---

## 4. Benchmark methodology: what's wrong and what to change

### What's wrong, from `scripts/bench.mjs` and the committed data

1. **Agreement is scored as right.** `judge()` marks a row right when both tools found it. 394 of about 923 rows were scored that way with no check.
2. **Prisharp's "0 wrong" is unaudited.** The script's rule is that Prisharp's own evidence decides. Prisharp's findings were checked by the people who wrote its fingerprints, against the evidence those fingerprints produce. That is circular. Gating every release on "0 wrong" (issue #43) rewards labelling, not accuracy.
3. **Recall has no independent count.** "Missed" means only "the other tool found it". Anything both tools miss is invisible, and that is most of the long-tail gap.
4. **The site set favours Prisharp.** It is 40 hand-picked sites, about 18 of them developer sites, with no small-business sites and nothing non-English.
5. **"Ignore" hides real gaps.** PHP, Python and the databases are thrown out of the score. Some are inference (MySQL), but PHP from `x-powered-by` is observed.
6. **Verdicts carry no evidence.** `verdicts.json` holds bare strings. Some look inconsistent:
   - Varnish is scored a Prisharp miss on Fastly sites, against the catalog's own rule.
   - AWS is "wrong" on stripe.com and github.com, and "right" on figma.com, notion.com and gymshark.com. The saved pages of Stripe and GitHub load no `amazonaws`, S3 or CloudFront file. So the verdict may be correct, but nothing records why.
   - 10 Wappalyzer findings are "wrong" on bbc.com, including Taboola, AdRoll and Kaltura. None of them is in Prisharp's saved page either. Wappalyzer watches longer than Prisharp's snapshot, so the saved page alone can't settle it.

   "Not in our snapshot" is not proof of absence.

7. **The tools aren't observed the same way.** Wappalyzer watches for up to 15 seconds; Prisharp collects once. Nobody accepted consent banners. On EU sites many tags load only after consent, so both tools under-detect them.
8. **Versions are counted, not checked.** "Right, with a version" counts any version, right or wrong.
9. **There is no holdout.** Signals are written while looking at the pages they are scored on.

### What to change

- **Written definitions** (`bench/DEFINITIONS.md`): what counts as present. Loaded on the page, versus installed, versus inferred. One name per product, so Fastly and Varnish, or AWS and CloudFront, are settled once. Region and consent state.
- **Four outcomes per tool per row:** confirmed right, confirmed wrong, unverified, out of scope. Unverified rows are reported, never silently counted, and agreement is no longer a verdict.
- **Evidence on every verdict:** a URL, a header, a global or a line of the saved page, plus who checked and when. Saved pages are kept with the results so a verdict can be re-checked.
- **An independent deep audit** of about 15 sites. List everything observable from the saved page by hand, without looking at either tool's output. This is the only honest measure of recall. Where the site is open source (react.dev, vite.dev, the Astro docs, svelte.dev, vuejs.org, MDN, tailwindcss.com, nextjs.org), the repository's lockfile is ground truth for presence and versions. Something in the lockfile but never shipped to the browser is out of scope, not a miss.
- **A representative sample.** A stratified random draw of about 150 sites, from a long-tail list (Tranco ranks 100,000–1,000,000) as well as the top, in these strata:
  - small WordPress
  - Shopify and WooCommerce stores
  - B2B SaaS marketing sites
  - news and media
  - non-English sites (DE, JP, BR, RU, CN)
  - site-builder small-business sites
  - developer and docs sites

  Half is frozen as a **holdout** that no signal is ever written against.

- **Metrics per tool, overall and per category:**
  - precision, as confirmed right ÷ (confirmed right + confirmed wrong)
  - recall, as found ÷ everything confirmed present, from the union of both tools plus the deep audit
  - false positives and false negatives, listed by name
  - version accuracy, as versions correct ÷ versions reported
  - the count of unverified rows
- **Two runs per site:** consent rejected, and consent accepted. Report both, since they answer different questions (what a visitor gets, against what the site has installed).
- **Release gate:** no drop in precision or recall on the holdout, rather than "0 wrong". Publish the wrong count when it isn't zero.
- **Regression fixtures from real pages:** turn the deep-audit snapshots into test fixtures. Today's 365 catalog tests are written by hand from the same strings the signals match, so they confirm the regex, not the world.

---

## 5. Proposed roadmap

Each phase is one issue and one PR, per `AGENTS.md`. These would replace issues #16–#43 (the 7,000 plan) after your yes. Nothing has been edited or closed.

| Phase | What                                                                                                                                                                                                                                     | Done when                                                                                                                               |
| ----- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | **Benchmark v2: method.** Definitions file; four outcomes; evidence per verdict; scoring of precision, recall and versions per category; the agreement-is-right rule removed. Re-run on today's 40 sites with 1.5.0.                     | The README reports the new metrics, unverified rows are listed, and every existing verdict has evidence or is downgraded to unverified. |
| 2     | **Benchmark v2: sample.** A long-tail sample list (about 1,000 sites from ranks 100,000–1,000,000), crawled with the existing crawler. The 150-site stratified bench drawn from it plus the top; holdout frozen; deep audit of 15 sites. | First honest recall numbers, by category, for both tools.                                                                               |
| 3     | **Engine: cookies and a second look** (0.1, 0.2), measured on the Phase 2 sample: how many findings each adds, and at what cost.                                                                                                         | Kept only where the numbers justify it.                                                                                                 |
| 4     | **Server side:** a "Language" category with PHP (0.4); WP Engine, Pantheon and Plesk; cookie signals for Laravel, Django, ASP.NET and Java sessions.                                                                                     | Each with positives and negatives from saved pages.                                                                                     |
| 5     | **Themes:** the generic WordPress and Shopify theme readouts (0.3), with names for the top 50 of each.                                                                                                                                   | Theme shown on 75% or more of WordPress sites in the sample.                                                                            |
| 6     | **The rest of Tier 1**, plus recall fixes found in Phase 2.                                                                                                                                                                              |                                                                                                                                         |
| 7+    | **Long-tail batches** ranked by the Phase 2 sample: site builders, WordPress plugins, Shopify apps, martech, communities. One category per phase, sized by what the sample shows, not by a round number.                                 | `crawl --check` gets a long-tail variant: two sites in _either_ population.                                                             |
| Later | **A product experiment:** a command-line server-side scanner reusing `collect` and `detect` in Playwright, as `bench.mjs` already does. Then decide on an API or reports (section 6).                                                    |                                                                                                                                         |

Two more rules for every catalog phase:

- The benchmark runs before and after, and the PR states the precision and recall change.
- "Technologies added" is reported as a fact, never as the goal.

---

## 6. Commercial notes

### What people actually pay for, versus what's interesting to build

| Technically interesting                         | What a customer pays for                                                                                                                                                                   |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Telling Rolldown from Vite, or naming icon sets | **Lists:** every site in my market using X, or which of my 5,000 prospects use HubSpot or WooCommerce                                                                                      |
| A large technology count                        | **Enrichment:** technologies on the companies already in my CRM, refreshed monthly                                                                                                         |
| Evidence for every finding                      | **Audits I can hand to a client:** outdated versions with known vulnerabilities, trackers firing before consent, dead tags (`ga.js`), performance offenders (Rocket Loader, heavy widgets) |
| Live detection in my browser                    | **Change alerts:** a client or competitor site added or dropped a technology                                                                                                               |

### Directions that need no pooled browsing data

1. **Customer-requested scans.** A customer uploads a domain list, or calls an API for one domain. Prisharp scans those sites with its own headless browser.
   - **Cost:** the main cost is a real browser per scan, because globals and the DOM need one, and that should be measured early. Header-only and HTML-only scans are much cheaper, and could be a lower tier.
2. **A server-side scanner sees what the extension can't.**
   - **DNS:**
     - MX records show the email provider (Google Workspace, Microsoft 365).
     - SPF includes show SendGrid, Mailchimp, HubSpot, Salesforce and Zendesk.
     - Domain-verification TXT records show Atlassian, Stripe, Facebook and others.
   - **The TLS certificate issuer.**
   - **`ads.txt` and `sellers.json`:** the actual ad-tech relationships. Prisharp already guesses these from bid requests.
   - This is the clearest technical difference a paid product could have over the free extension. It is precisely the B2B sales signal buyers want.
3. **Audit reports for agencies and consultants.** Consent compliance (tags loaded before consent) fits the privacy-first brand and has a buyer with a budget.
4. **Monitoring.** Re-scan the customer's chosen sites on a schedule and report changes. Again, only sites the customer chose.
5. **Lists without telemetry.** Build them from Prisharp's own crawls of public sites, as Phase 16 already planned. This needs the long-tail crawl from Phase 2, and the cost to keep it fresh should be measured before any promise.

### The MIT licence

- The catalog and engine can be wrapped by anyone, including a competitor's API, today and forever, for every version already published. So the fingerprints cannot be the moat.
- What can be:
  - the hosted service and its operation
  - crawl data and its freshness
  - the verified benchmark dataset
  - history over time
  - DNS and server-side signals
  - integrations (CRM, spreadsheet, Zapier)
  - the brand's reputation for evidence
- Keep the extension and catalog MIT, since they are the distribution and trust channel. Keep the scanner service, the crawler's scheduling and storage, and the datasets in a separate, private codebase.
- As the sole author so far (61 of 64 commits), you could license future catalog versions differently. But that would cost goodwill for little gain while the service doesn't exist yet. It is not recommended now.

---

## 7. Assumptions worth challenging, yours included

1. **"Prisharp must not feel incomplete next to Wappalyzer" pulls against "only reliable, observable signals".** Much of Wappalyzer's apparent completeness is site checks, HTTP features and inferred databases. Decide how to handle each class on purpose: the "reported" tier and counting site checks visibly are the options. Don't silently adopt or ignore them.
2. **User feedback is evidence, and so far it's anecdote.** Collect the actual URLs. A "Report a miss" button that sends **only** the URL and the user's note, and only when they press it, is consistent with no telemetry. It would build a benchmark of exactly the sites users care about.
3. **Wappalyzer as the reference measures parity, not truth.** Its own wrong count on the benchmark (54 of 538) shows it isn't ground truth. HTTP Archive's technology data, the usual "independent" source, is itself produced by Wappalyzer's fingerprints. So it can point where to look and nothing more.
4. **The top 10,000 is the wrong population** for a product whose buyers are agencies and sales teams. Every prevalence number the project uses today, including those in this document, is biased against the long tail.
5. **The extension can't be the product, and it can't produce the data products either.** It sees one tab, by design. Anything sold as intelligence needs a crawler and servers, which cost money before they earn any. That is the strongest reason to finish the benchmark and long-tail sample first: they decide what is worth building.
6. **Ads and tags are 17% of the catalog (166 entries), and 29% with analytics.** Ad tech is a real paying niche, but a narrow one. Either commit to it as a segment, with `ads.txt` and bidder detail as a product, or stop growing it ahead of the long tail.
7. **The benchmark is the project's scoreboard.** As long as it is built on Prisharp's strengths, it will keep saying the catalog is fine while users say it isn't. Fixing the benchmark comes before adding technologies, because it decides which additions matter.
