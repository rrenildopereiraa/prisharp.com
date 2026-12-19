// Picks the candidates for the benchmark's test set from the saved crawl:
// both the top sites and the sample of smaller ones.
//
//   pnpm bench:pick    list each group's candidates, in a fixed random order,
//                      to node_modules/.cache/bench-pick.json
//
// A site joins a group by what its saved page shows on its face: the hosts
// and paths of the files it loaded (never links in its HTML), its <html lang>, and its title. What
// either tool found is never read, so neither is picked for its own
// findings. A candidate is then read by hand, in that order, and kept when it
// fits the group; bench/SITES.md says which were kept and which skipped, and
// why.

import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load, random, saved } from "./crawl.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));
const OUT = at("../node_modules/.cache/bench-pick.json");

/**
 * A fixed random order: each host's place comes from the seed and its own
 * name, so a rule that adds or drops a candidate leaves the others in order.
 */
export function shuffle(hosts, seed) {
	const place = (host) => {
		let hash = 2166136261;
		for (const char of host)
			hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
		return random((seed ^ hash) >>> 0)();
	};
	const places = new Map(hosts.map((host) => [host, place(host)]));
	return [...hosts].sort((a, b) => places.get(a) - places.get(b));
}

/** The files a page loaded, to match hosts and paths in: never links in its HTML. */
const loaded = (record) =>
	(record.resources ?? []).filter((one) => typeof one === "string").join("\n");

const has = (text, ...needles) =>
	needles.some((needle) => text.includes(needle));

// Each group's rule. `list` is where its sites come from: "sample" for the
// smaller sites only, or "both".
export const GROUPS = [
	{
		name: "Small WordPress sites",
		list: "sample",
		test: ({ text }) =>
			has(text, "/wp-content/", "/wp-includes/") &&
			!has(text, "/plugins/woocommerce/"),
	},
	{
		name: "Shopify and WooCommerce stores",
		list: "both",
		test: ({ text }) =>
			has(text, "cdn.shopify.com", ".myshopify.com", "/plugins/woocommerce/"),
	},
	{
		name: "B2B software marketing sites",
		list: "both",
		test: ({ title, lang }) =>
			lang.startsWith("en") &&
			/\b(software|platform|saas|api|cloud|automation|crm|analytics|security|devops|workflow|data)\b/i.test(
				title,
			),
	},
	{
		name: "News and media",
		list: "both",
		test: ({ title }) =>
			/\b(news|times|post|daily|tribune|journal|gazette|herald|chronicle|magazine|nachrichten|zeitung|notícias|jornal|новости|газета)\b|ニュース|新闻|新聞/i.test(
				title,
			),
	},
	{
		name: "Sites in German, Japanese, Portuguese, Russian and Chinese",
		list: "both",
		test: ({ lang }) =>
			["de", "ja", "pt", "ru", "zh"].includes(lang.slice(0, 2)),
	},
	{
		name: "Small-business sites made with website builders",
		list: "both",
		test: ({ text }) =>
			has(
				text,
				"static.parastorage.com",
				"static.wixstatic.com",
				"static1.squarespace.com",
				"images.squarespace-cdn.com",
				"irp.cdn-website.com",
				"lirp.cdn-website.com",
				"editmysite.com",
				"img1.wsimg.com",
				"strikinglycdn.com",
				"jimcdn.com",
				"zyrosite.com",
				"assets-global.website-files.com",
				"cdn.prod.website-files.com",
				"framerusercontent.com",
				"static.tildacdn.com",
				"webnode.page",
				"static.webnode.com",
				"cdn-cms.f-static.com",
				"carrd.co/assets",
				"site123.me",
			),
	},
	{
		name: "Developer and documentation sites",
		list: "both",
		test: ({ host, title }) =>
			/^(docs|developers?|dev|api|learn)\./.test(host) ||
			/\b(documentation|docs|developers?|api reference|sdk|open source|programming)\b/i.test(
				title,
			),
	},
];

/** What a saved page shows on its face, or nothing for a page that didn't open. */
export function face(record) {
	if (record.error || (record.status ?? 200) >= 400) return undefined;
	if (record.headers?.["cf-mitigated"]) return undefined;
	const html = record.html ?? "";
	if (html.length < 3000) return undefined;
	const title = (html.match(/<title[^>]*>([^<]*)</i)?.[1] ?? "").trim();
	if (
		/domain (is )?for sale|buy this domain|parked/i.test(
			`${title} ${html.slice(0, 20000)}`,
		)
	)
		return undefined;
	const lang = (
		html.match(/<html[^>]*\slang=["']?([a-zA-Z-]+)/i)?.[1] ?? ""
	).toLowerCase();
	const seen = { host: record.host, title, lang, text: loaded(record) };
	// only the groups it fits are kept: the text of every page won't fit in memory
	return {
		host: record.host,
		title,
		lang,
		fits: GROUPS.filter((group) => group.test(seen)).map((group) => group.name),
	};
}

function pick() {
	const lists = {
		sites: json("../crawl/sites.json").sites,
		sample: json("../crawl/sample.json").sites,
	};
	const bench = new Set(
		// the well-known sites picked by hand for the first head-to-head
		json("../bench/sites.json")
			.filter((site) => site.kind)
			.map((site) => new URL(site.url).hostname.replace(/^www\./, "")),
	);
	const here = new Set(saved());
	const faces = {};
	for (const [name, hosts] of Object.entries(lists)) {
		faces[name] = [];
		for (const host of hosts) {
			if (!here.has(host) || bench.has(host)) continue;
			const seen = face(load(host));
			if (seen) faces[name].push({ ...seen, list: name });
		}
	}
	const out = {};
	for (const [index, group] of GROUPS.entries()) {
		const pool =
			group.list === "sample"
				? faces.sample
				: [...faces.sample, ...faces.sites];
		const fits = pool.filter((seen) => seen.fits.includes(group.name));
		// a fixed random order, with the crawl's seed for the sample
		const hosts = new Map(fits.map((seen) => [seen.host, seen]));
		const order = shuffle([...hosts.keys()], 14 + index).map((host) =>
			hosts.get(host),
		);
		out[group.name] = order.map(({ host, title, lang, list }) => ({
			host,
			list,
			lang,
			title: title.slice(0, 120),
		}));
		console.log(`${group.name}: ${fits.length} candidates.`);
	}
	writeFileSync(OUT, `${JSON.stringify(out, null, "\t")}\n`);
	console.log(`Wrote ${OUT}.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) pick();
