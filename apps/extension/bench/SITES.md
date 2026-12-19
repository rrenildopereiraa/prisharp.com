# How the sites were picked

[`sites.json`](sites.json) holds 192 sites: 40 well-known sites picked by hand for the first head-to-head, and a test set of 152 sites drawn from the saved crawl, in 7 groups. Half of each of the 7 groups is a holdout.

## Where they come from

Both crawls are on Tranco list [N2V3W](https://tranco-list.eu/list/N2V3W): the top 10,000 sites in [`../crawl/sites.json`](../crawl/sites.json), and 1,000 sites drawn at random from ranks 100,001 to 1,000,000 in [`../crawl/sample.json`](../crawl/sample.json).

`pnpm bench:pick` ([`scripts/pick.mjs`](../scripts/pick.mjs)) reads every saved page that opened and puts each in the groups its page fits, then lists each group in a fixed random order: each site's place comes from a seed and its own name, so a change to a rule leaves the other candidates in the same order. It reads only what a page shows on its face: the hosts and paths of the files it loaded (never links in its HTML, which can point at another site's files), its `<html lang>` and its title. It never reads what Prisharp or Wappalyzer found, so neither tool is picked for its own findings. It leaves out pages that answered with an error or a bot check, pages under 3,000 characters, parked domains, and the 40 well-known sites.

| Group                                                      | From       | A page fits when                                                                                                                                                          | Candidates |
| ---------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| Small WordPress sites                                      | the sample | it loads from `/wp-content/` or `/wp-includes/`, and not WooCommerce                                                                                                      | 126        |
| Shopify and WooCommerce stores                             | both       | it loads from `cdn.shopify.com`, `*.myshopify.com` or `/plugins/woocommerce/`                                                                                             | 76         |
| B2B software marketing sites                               | both       | its language is English and its title says software, platform, SaaS, API, cloud, automation, CRM, analytics, security, DevOps, workflow or data                           | 549        |
| News and media                                             | both       | its title says news, times, post, daily, journal, magazine or the like, in English, German, Portuguese, Russian, Japanese or Chinese                                      | 326        |
| Sites in German, Japanese, Portuguese, Russian and Chinese | both       | its `<html lang>` is `de`, `ja`, `pt`, `ru` or `zh`                                                                                                                       | 679        |
| Small-business sites made with website builders            | both       | it loads from the hosts of Wix, Squarespace, Duda, Weebly, GoDaddy, Strikingly, Jimdo, Hostinger, Webflow, Framer, Tilda, Webnode, Site123 or Carrd                       | 170        |
| Developer and documentation sites                          | both       | its host starts with `docs.`, `developer.`, `dev.`, `api.` or `learn.`, or its title says documentation, docs, developers, API reference, SDK, open source or programming | 55         |

## The hand pass

Each group's candidates were then read in that order, and a candidate was kept when it fits the group, until the group had 22 sites, or 20 for the languages. The same site is never in two groups. A candidate was skipped when:

- it isn't that kind of site: a setlist wiki or a repair manual among the stores (setlist.fm, ifixit.com), a file host or a government agency among the B2B sites (gofile.io, tsa.gov), a review site among the news (runnerclick.com);
- it's the same site as one already kept under another domain, such as redislabs.com after redis.io, or eufy.com after eufylife.com;
- it's adult content, gambling, pirated content or an app-download page;
- it's a sign-in page or an age gate with nothing else, such as fanza.jp;
- it's a portal or an association rather than a newsroom, such as aol.com or ama-assn.org, among the news.

Groups that needed more:

- **Stores** were kept until there were 15 Shopify stores and 7 WooCommerce stores, as most of the list is Shopify. Sellers of services, courses or software rather than goods, such as helpfirst.de, namirial.it and xceed.com, were skipped.
- **Website builders:** only 14 of the 862 smaller sites that opened load a builder's files, and most of the top sites that do are companies on Webflow or Framer. The group takes, in order, the 20 sites made with Wix, Squarespace, GoDaddy and Tilda, from both crawls, leaving out the builders' own sites (wix.com, squarespace.com, weebly.com, webnode.com, mystrikingly.com), a domain marketplace (afternic.com) and large brands (blink.com, deviantart.com, stihi.ru). The first two smaller sites made with Webflow or Framer, dsiglobal.com and saharaai.com, fill it to 22. Many of the 22 are small software and advertising companies rather than shops or local businesses: a sample drawn by traffic holds few of those.
- **Languages:** the first 4 kept in each of the five languages. wasistwas.de, already among the stores, was skipped.

## The holdout

In each of the 7 groups, half the sites, 11 of 22 or 10 of 20, were drawn as a holdout with a fixed seed. They are marked `"holdout": true` in [`sites.json`](sites.json). No signal is written while looking at a holdout site: `pnpm crawl --search`, `--unknown`, `--check` and `--report <id>` skip them. Their scores are given apart from the test set's.

## The hand audit

15 sites were audited by hand before the benchmark was run: [`AUDIT.md`](AUDIT.md).
