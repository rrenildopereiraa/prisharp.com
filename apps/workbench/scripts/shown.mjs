// Which site showed which technology, for the technology pages on prisharp.com:
// each site once, though several addresses of the list can lead to it, and
// without the names of adult and gambling sites. The list is private: it's kept
// in prisharp/crawl, and `pages.mjs` takes what the pages need from it.

import { fileURLToPath } from "node:url";

/** Where the private repository prisharp/crawl is cloned, next to this one. */
export const STORE = fileURLToPath(
	new URL("../../../../crawl/", import.meta.url),
);
/** Which site shows which technology, kept there and never here. */
export const SHOWN = `${STORE}shown.json`;

/** Parts of an address that name an adult or a gambling site. */
const ADDRESS = new RegExp(
	[
		"porn|xxx|xnxx|xhamster|xhfuck|hentai|nudes?(?:[.-]|$)|camsoda|onlyfans",
		"(?:^|[.-])xvideo|chaturbate|stripchat|fansly|escort|(?:^|[.-])adult",
		"eporn|erome|spankbang|redtube|youporn|motherless|rule34|brazzers|missav",
		"javdb|(?:^|[.-])jav(?!a)|(?:^|[.-])av(?:ple|jb)|literotica|mileroticos",
		"antarvasna|xossipy|elitebabes|babepedia|joyclub|doublelist|megapersonals",
		"swing\\.com$|fatalmodel|annunci69|doujin|(?:^|\\.)dmm\\.co\\.jp$",
		// not Essex, Middlesex, dnsexit or a "saas exchange"
		"(?<!es|us|dle|dn|saa)sex(?!t|ton)",
		"casino|poker|slot|sportsbook|betting|judi(?!ci)|togel|apuesta|apostas",
		"(?:^|[.-])1win|(?:^|[.-])1xb|(?:^|[.-])bet(?=\\d|[.-]|pawa)|cryptobet",
		// "bet" as the end of a name or as the ending itself, not alphabet or tibet
		"(?<!alpha|ti)bet\\d*\\.[a-z]+$|\\.bet$|krikya|wplay|nesine|iddaa",
	].join("|"),
	"i",
);

/** Words in a page's title or description that say the same. */
const WORDS = new RegExp(
	[
		`\\b(?:${[
			"porno?|pornhub|xxx|hentai|nsfw|onlyfans|escorts?|acompanhantes?",
			"sex (?:videos?|cams?|chat|toys?|stories|movies)|hookups",
			"(?:live|free|adult) (?:sex|cams?)",
			"adult (?:videos?|content|entertainment|dating|connections)",
			"nude (?:girls?|cams?|videos?|models?)|naked girls?|erotik|erotici",
			"casinos?|sportsbook|sports betting|online betting|betting (?:odds|app)",
			"slot (?:games?|online)|online slots?|online poker|bookmaker",
			"apuestas deportivas|satta matka|situs slot",
		].join("|")})\\b`,
		"порно|казино|букмекер|ставки на спорт|(?<![а-яё])секс(?![а-яё])",
		"エロ|アダルト|無修正|カジノ|成人(?:视频|視頻|社区|吃瓜)|色情|AV在[线線]|🔞",
		"سكس|สล็อต|โดจิน|หนังโป๊",
	].join("|"),
	"i",
);

/** The label adult sites give themselves, for parental controls to read. */
const LABEL = /RTA-5042-1996-1400-1577-RTA|^\s*(?:adult|mature)\s*$/i;

/** The site a saved page belongs to: the address it ended at, without `www.`. */
export function siteOf(record) {
	try {
		return new URL(record.url).hostname.replace(/^www\./, "") || record.host;
	} catch {
		return record.host;
	}
}

/** Whether a saved page is an adult or a gambling site's, counted but not named. */
export function unnamed(record) {
	if (ADDRESS.test(siteOf(record)) || ADDRESS.test(record.host)) return true;
	const html = record.html ?? "";
	const says = [html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? ""];
	for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
		const name = tag.match(/\bname=["']?([\w:-]+)/i)?.[1]?.toLowerCase();
		const content = tag.match(/\bcontent=(?:"([^"]*)"|'([^']*)')/i);
		const text = content?.[1] ?? content?.[2] ?? "";
		if (name === "rating" && LABEL.test(text)) return true;
		if (name === "description") says.push(text);
	}
	return WORDS.test(says.join(" "));
}

/**
 * The sites of a list in its order, each once: where several addresses lead to
 * one site, the best placed of them stands for it.
 */
export function once(hosts, sites) {
	const seen = new Set();
	return hosts.flatMap((host, index) => {
		const site = sites.get(host);
		if (!site || seen.has(site.site)) return [];
		seen.add(site.site);
		return [{ ...site, rank: index + 1 }];
	});
}

/**
 * What shown.json holds: the technologies, and for each site its name, or null
 * for one that isn't named, its ending, its place on the list, and what it
 * shows, as places in the list of technologies.
 */
export function shown(sites) {
	const ids = [...new Set(sites.flatMap((site) => site.ids))].sort((a, b) =>
		a < b ? -1 : 1,
	);
	const place = new Map(ids.map((id, index) => [id, index]));
	return {
		technologies: ids,
		sites: sites.map(({ site, unnamed, rank, ids }) => [
			unnamed ? null : site,
			site.split(".").at(-1),
			rank,
			ids.map((id) => place.get(id)).sort((a, b) => a - b),
		]),
	};
}

/** The file's text, a site to a line, so a new crawl changes only its lines. */
export const written = ({ technologies, sites }) =>
	`{"technologies":${JSON.stringify(technologies)},"sites":[\n${sites
		.map((site) => JSON.stringify(site))
		.join(",\n")}\n]}\n`;
