# How the head-to-head is judged

The rules every verdict in [`verdicts.json`](verdicts.json) follows. `pnpm bench` scores Prisharp and Wappalyzer against those verdicts; [`README.md`](README.md) shows the result.

## What counts as present

A technology is **present** on a site when the page loaded for the run shows it directly:

- a file it loaded, from the technology's own host or with its own name in the path, such as `https://www.googletagmanager.com/gtag/js?id=G-…`
- a response header the technology sets, such as `x-served-by: cache-lhr…` from Fastly, or one the server sends to name what it runs, such as `x-powered-by: PHP/8.3.38`
- a global it defines in the page, such as `window.next.version`
- markup it writes, such as `<meta name="generator" content="WordPress 6.9">` or a `data-styled` attribute

A service of a larger platform makes the platform present too: a CloudFront header shows Amazon CloudFront and Amazon Web Services, a Cloud Storage URL shows Google Cloud.

A host, CDN or web server counts for a site only when it serves the site's own page or files, on the site's domain or an asset domain it runs, such as `b.stripecdn.com` for Stripe. Firework's script coming from CloudFront does not make the site that loads it an AWS site.

A library that runs inside another company's script, such as RxJS inside Amplitude's, is present on the page that loads that script. Hosts, CDNs and servers follow the rule above instead.

A tag's queue alone, such as `window.uetq` or `window._taboola` set up by the site's own code while the tag's file never loads, is not the tag.

A technology that another one cannot run without is present when that one is: React with Next.js, Vite with Astro or VitePress, Algolia with Algolia DocSearch.

A technology is **absent** when it was looked for in the saved page and nothing above was found, or when what a tool matched belongs to something else. An absent verdict says what was searched, or what misled the tool.

Out of scope, and scored for neither tool:

- **Inferred only:** a technology with nothing on the page, named because something else usually runs on it: PHP or MySQL behind WordPress, Python behind Django. PHP counts on a site whose server names it, as in `x-powered-by: PHP/8.3.38`; elsewhere it stays out of scope.
- **Not a technology:** a feature or a standard rather than a product: Open Graph, PWA, HTTP/3, Priority Hints, RSS, "Cart Functionality".
- **Only in an ad auction:** a bidder seen only through bid requests and ID syncs the site's ad server made, not one the site installed itself.
- **A publisher's own name:** the company that owns the site, such as Vox Media.

A finding with no verdict yet, or with a verdict that has no evidence, is **unverified**. It is listed by name and left out of every score.

## One name for products that overlap

- **Fastly and Varnish:** Fastly runs its own fork of Varnish, and its responses carry Varnish's `via` and `x-varnish` headers. On a response with Fastly's headers (`x-served-by: cache-…` or `x-fastly-request-id`), the product is Fastly; a Varnish finding there is out of scope. Varnish counts on its own only without Fastly's headers. This is the same rule as Prisharp's [Varnish entry](../../extension/src/catalog/technologies/web-server/varnish.js).
- **Amazon Web Services and its services:** Amazon CloudFront, Amazon S3 and Elastic Load Balancing are each named on their own when their headers show them. Amazon Web Services is present whenever one of them is.
- **Google Cloud and its services:** Cloud Storage, Cloud Load Balancing, Cloud CDN and Cloud Trace are all named Google Cloud.
- **Different spellings of one product**, such as "Tailwind CSS" and "Tailwind", or "Twitter Ads" and "X Pixel", are joined in [`aliases.json`](aliases.json) before anything is judged.

## Scores

For each tool, overall and per category:

- **Right:** found, and confirmed present.
- **Wrong:** found, and confirmed absent: a false positive.
- **Missed:** confirmed present, and not found: a false negative.
- **Precision:** right ÷ (right + wrong).
- **Recall:** right ÷ everything confirmed present.
- **Version accuracy:** correct versions ÷ versions checked. A version is checked when the verdict records the one the page shows. A reported version is correct when it matches it, or is the start of it: "8" matches "8.2.1", but "2.0.0" does not match "2.0.0-alpha.21". A label that is not a number, such as "GA4", is not a version. The versions reported but not checked are counted beside it.
- **Lit's version** is lit-html's, the number the Lit release carries: Lit 3 ships lit-html 3 and lit-element 4.
- **Unverified:** found, with no verdict that has evidence yet.

"Everything confirmed present" holds what at least one of the two tools found, and on the 15 sites audited by hand, what the audit saw that neither found. Elsewhere, a technology both tools miss is not in the count.

The category is the one Prisharp's catalog gives the technology. A name outside the catalog takes the category written in its verdict, or "Other".

## The run

- Run from a server in the United States (Cloudflare reports `loc=US`, `colo=ORD`), with a fresh browser profile, no cookies and no signed-in account.
- Each site is opened twice, in two runs: once refusing its cookie banner and once accepting it. Every site starts with no cookies.
- Three seconds after the page loads, the run looks for the banner's button, in the page and in its frames: first by the ids and classes of the common consent tools (OneTrust, Cookiebot, Didomi, CookieYes, Complianz, Usercentrics, TrustArc, Osano, Quantcast, Google's own), then by a button whose whole label says "Reject all" or "Accept all", in English and in the languages of the test set. It clicks the one for its run and waits two seconds more. A banner with no button for the run, such as one with only "OK", is noted and left alone. The search is given up on after 15 seconds, and that is noted too. Each site's result records whether a banner's button was seen and the label clicked.
- Each site is then read once Wappalyzer's findings have held still for three seconds, or after fifteen.
- What each site loaded is saved, on the machine that ran the benchmark, to `node_modules/.cache/bench/<run>/<host>.json`: the files it requested, the headers of the page and of the first response from each host, its globals and its HTML. Verdicts are checked against that file, and each one quotes the file, header, global or markup it rests on, so it can be read without the file.
- One verdict holds for both runs. A technology that loads only once cookies are accepted is present: in the refused run, neither tool should find it, and so it is not counted there.

## How verdicts were checked

- A finding Prisharp made was checked against the file, header, global or markup Prisharp quoted, looked up again in the saved page: the file among the page's requests, the header among its responses, the global on `window`, the markup in its HTML. The contents of script and style files are not saved, so a quote from inside one rests on the file being requested. Each was then read to make sure it belongs to that technology rather than to something with a similar name, such as an `AW-` Google Ads tag taken for Google Analytics.
- A finding only Wappalyzer made was looked for in the saved page by the technology's own hosts, file names, globals and headers, since Wappalyzer's own evidence is not read. Where no such search was written for a technology, Wappalyzer's own patterns for it were searched instead: a script, request, header or meta tag one of them names makes it present, and no match leaves it unverified, since its other patterns (cookies, the live page) can't be read from the saved file.
- Both tools' findings are held to the same test: reCAPTCHA needs its `api.js` or `enterprise.js`, or the `grecaptcha` global, not the frame Google's ad scripts load; Google Tag Manager needs a `gtm.js` container, not only the `google_tag_manager` global the Google tag also sets.
- A finding only a later look of `pnpm look` made, such as one 5 seconds after the page loaded, is checked the same way against what that look saved, in `node_modules/.cache/look/<run>/<host>.json.gz`.
- A version is recorded only when the quoted evidence shows it.
- A finding neither search settles, such as one that rests on a cookie the run doesn't save, stays unverified.

## A verdict

```json
"https://www.bbc.com/": {
	"Fastly": {
		"verdict": "present",
		"evidence": "https://www.bbc.com/: \"x-served-by: cache-chi-klot8100148-CHI\"",
		"checked": "2026-12-19"
	}
}
```

- `verdict`: `present`, `absent` or `out of scope`.
- `evidence`: what it rests on, quoted from the saved page. For an out-of-scope verdict, the rule above.
- `checked`: the date it was checked.
- `version`: the version the page shows, when it shows one.
- `category`: only for a name outside Prisharp's catalog.
- `audit`: `true` when the hand audit saw it on the page. Counted as missed by a tool that didn't find it, even when neither did.

A verdict under `"*"` holds on every site.
