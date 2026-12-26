# Workbench

The crawl of popular sites and the head-to-head with Wappalyzer, kept apart from the extension that ships. It reads the extension's catalog, `detect` and `collect` from the `extension` package, so what it measures is what the extension does. Run every command below from this folder.

```bash
pnpm install
pnpm test       # the crawl's, the benchmark's and the release notes' own tests
```

The browser comes from Playwright, a dev dependency of this app only.

## Measure it against Wappalyzer

`pnpm bench` visits the sites in [`bench/sites.json`](bench/sites.json) with both Prisharp and Wappalyzer, and scores each tool's precision, recall and version accuracy against verdicts checked by hand in [`bench/verdicts.json`](bench/verdicts.json), each with the evidence it rests on, by the rules in [`bench/DEFINITIONS.md`](bench/DEFINITIONS.md). The latest score is in [`bench/README.md`](bench/README.md). Wappalyzer is downloaded from the Chrome Web Store on each run and never committed, its tracking is turned off so it sends nothing back, and its fingerprints are never read: it shows where to look, and each verdict quotes the file, header or global in the saved page that decides it. Each site is opened twice, once refusing its cookie banner and once accepting it, and the score is given by group of sites, such as small WordPress sites or news and media, on a test set and on a holdout that no new signal is ever written from. `pnpm bench:pick` lists the candidates for each group from the saved crawl, by what each page shows on its face and never by what either tool found; [`bench/SITES.md`](bench/SITES.md) says which were kept and why. After adding verdicts, `pnpm bench --score` scores again without visiting the sites.

`pnpm look` opens the same sites without Wappalyzer and reads each one the way the extension does, at load, 2, 5 and 10 seconds later, and once more after the cookie banner is answered, as when the popup opens. `pnpm look --score` prints what each later look adds over the one at load, judged against the same verdicts, and the time `collect` takes; `pnpm look --cookies` prints what reading cookie names would add.

## Find where a technology is used

`pnpm crawl` visits the top 10,000 sites of a public ranking, the Tranco list kept in [`crawl/sites.json`](crawl/sites.json), once each, as an ordinary browser would. For each it saves what the page loaded to `node_modules/.cache/crawl`, never committed: its files, headers, the text of its scripts and stylesheets, its HTML, and the names of its globals, classes, attributes and element keys. A full crawl takes about five hours and stops and resumes where it left off; `pnpm crawl --retry` visits again the sites that didn't open. `pnpm crawl --list sample` visits instead the 1,000 smaller sites in [`crawl/sample.json`](crawl/sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw <csv>`.

The saved crawl is kept between sessions in a private repository, [`prisharp/crawl`](https://github.com/prisharp/crawl), cloned next to this one: `pnpm crawl:keep` packs the saved sites not yet kept and pushes them, and `pnpm crawl:restore` unpacks every kept site not on this machine. The search, `--unknown`, `--check` and `--report <id>` never read the benchmark's holdout sites.

- `pnpm crawl --search 'js\.driftt\.com'` lists the saved sites where a regex matches, with the text around it. `--in resources,scripts` looks only in those fields, and `--list sample` only in the smaller sites, or `--list sites` in the top 10,000.
- `pnpm crawl --report <id>` runs the catalog on every saved site, offline, and lists the sites that show one technology, with the evidence. It reads each page as saved, so a technology added after the crawl is checked without visiting any site again.
- `pnpm colors` reads the colors of every logo in the extension and writes them to `apps/web/src/technologies/colors.json`, for the charts on prisharp.com. Run it after a logo is added or changed.
- `pnpm crawl --report` writes how many sites show each technology to [`crawl/README.md`](crawl/README.md), the same counts to `crawl/counts.json`, and to [`crawl/pages.json`](crawl/pages.json) the numbers each technology page on prisharp.com draws, with the 10 most visited sites as examples, or half of a technology's sites when it has fewer than 20. The pages are built from the last two. Which site shows which technology goes to `shown.json` in the private `prisharp/crawl`, never here; `pnpm crawl:keep` pushes it. `pnpm pages` writes `crawl/pages.json` again from that list, without reading the saved sites, after a technology gets a page or a company is added to the pages' table. Each site is counted once, though several addresses can lead to it, and adult and gambling sites are counted but not named. One that shows on far more sites than it could is a false positive to look at.

## Add technologies from the crawl

- `pnpm crawl --unknown` lists what 2 or more saved sites load or show that no technology in the catalog matches, most sites first: third-party hosts, packages served by jsDelivr, cdnjs, unpkg and esm.sh, WordPress plugins, Shopify apps, `generator` meta tags, response headers and globals. It leaves out the site's own hosts, the hosts of vendors already in the catalog, headers every site sends, globals the browser or a bundler leaves, and the consent APIs (`__tcfapi`, `__uspapi`, `__gpp`) every consent tool sets. On a domain many companies serve from, such as cloudfront.net or googleapis.com, it names the host instead. It writes the list to `node_modules/.cache/crawl-unknown.md`, never committed, with two sites for each. What shows with a technology already found on 90% of its sites, or on 65% of them and 5 times as often as that technology shows on any site, is listed apart as likely that technology's own: a new signal for it rather than a new technology. WordPress plugins and Shopify apps always show with their platform, so they stay in the first list. `--min 5` lists only what shows on 5 or more sites. `--list sample` reads only the smaller sites, or `--list sites` the top 10,000, and writes a list of its own, such as `crawl-unknown-sample.md`. `--again` ranks again from what the last run of the same list read, without reading every site.
- `pnpm crawl --check <id>` runs one technology on every saved site, offline, and passes it when:
  - it's found on at least 2 sites other than its own website, from the top 10,000, the smaller sites, or one of each;
  - on each of them, from a name it gives itself, such as its files, a global, an element, a header or a meta tag, or from words in the page's text on a site that loads the vendor's files;
  - none of its files is already claimed by another technology, other than one it implies, a CDN, a CMS or a hosting platform.

  It lists each site with the evidence, and the sites to open live when a match came only from words in the page's text. Give several ids, as `--check plyr,fontshare`, to check a batch in one pass.

A technology that fails the check is not added: it's listed in an issue until it passes. Only the owner can allow an exception, for one named technology at a time, and an earlier exception is no reason for another. Each is listed here with what it was found on:

- coss ui, allowed on 26 December 2026: on 1 site in the saved crawl, cal.com, whose design system it is, and opened live on bklit.com and maple.dev.

A new technology passes `pnpm crawl --check` before it's added. In each batch, 1 in 10 of them, picked at random, is also opened live on a site that uses it, and `pnpm bench` runs before each release.

## Layout

```
scripts/
  crawl.mjs       visit, search, report on and check against the saved crawl
  candidates.mjs  what the saved sites load that no technology claims, and the checks
  shown.mjs       which site shows which technology, and which sites aren't named
  pages.mjs       what the technology pages need from that list
  keep.mjs        pack and restore the saved crawl in prisharp/crawl
  bench.mjs       the head-to-head with Wappalyzer
  pick.mjs        the candidate sites for each of the benchmark's groups
  look.mjs        what each later look at a page adds
  notes.mjs       the release notes, from CHANGELOG.md, for the release workflow
test/           their tests
bench/          the head-to-head with Wappalyzer: sites, verdicts, results and the rules
crawl/          the sites the crawl visits, and how many show each technology
```

What the scripts save goes to `node_modules/.cache`, never committed. A copy saved before the crawl moved here, under `apps/extension/node_modules/.cache`, moves with `mv apps/extension/node_modules/.cache apps/workbench/node_modules/.cache` from the root of the repository.
