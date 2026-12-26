/**
 * What a technology's page counts, out of what each site of the crawl showed.
 * `pnpm pages`, in apps/workbench, works it out from the private list of sites
 * and writes it to crawl/pages.json, which the site is built from.
 */

/** The private shown.json: each site's name, ending, place on the list and finds. */
export type Shown = {
	technologies: string[];
	sites: [host: string | null, ending: string, rank: number, on: number[]][];
};

type Known = { id: string; category: string; implies?: string[] };

export type Site = {
	/** Its name, or none for an adult or a gambling site. */
	host: string | null;
	ending: string;
	rank: number;
	on: Set<string>;
};

/** Sites around a place on the list: the middle, how many show it, of how many. */
export type Point = [rank: number, on: number, of: number];

export type Numbers = {
	/** The sites that opened. */
	total: number;
	/** The sites that show it, and how many of the 100 best placed do. */
	count: number;
	top100: number;
	/** Its place in its category; none for a part of one there, like a plugin. */
	place?: number;
	/** What it is a part of, if that is in the same category. */
	part?: { of: string; count: number };
	/** It and the most used others of its category, most used first. */
	peers: { id: string; count: number; bands: Point[] }[];
	/** How its sites divide by what is built on it; none when little is. */
	split?: {
		id: string;
		kind: "with" | "other" | "only" | "not";
		count: number;
	}[];
	endings: { end: string; on: number; sites: number }[];
	/** What its sites use most often besides it. */
	also: { id: string; count: number }[];
	/** The best placed well-known companies that use it, for a heading. */
	known: string[];
	/** Well-known companies that use it, and which tools each uses with it. */
	companies?: { tools: string[]; sites: { host: string; on: boolean[] }[] };
};

/** One of the sites named for a technology, and its place on the list. */
export type Example = [host: string, rank: number];

/** crawl/pages.json: each page's numbers, and the sites named for a technology. */
export type Pages = {
	pages: Record<string, Numbers>;
	examples: Record<string, Example[]>;
};

/**
 * The numbers as a page gets them, with the color of each line of its chart and
 * the sites named for each.
 */
export type Drawn = Numbers & {
	colors: Record<string, string>;
	examples: Record<string, Example[]>;
};

/** Categories whose tools say how a site is made, for the companies' table. */
const MAKING = new Set([
	"App framework",
	"UI framework",
	"CSS framework",
	"CSS-in-JS",
	"Component library",
	"JS library",
	"Build tool",
	"CMS",
	"CDN",
	"Hosting platform",
	"Monitoring",
	"Analytics",
	"A/B testing",
	"Icon set",
]);

/** The best known of a category's, where the most used leaves one of them out. */
const PEERS: Record<string, string[]> = {
	"UI framework": ["react", "preact", "vue", "lit", "svelte", "angular"],
};

/** The endings most people know, shown on every page. */
const ENDINGS = ["com", "org", "net", "io", "de", "gov", "edu", "ai"];
/** An ending with fewer sites says little about it. */
const LEAST_SITES = 50;

export function read(shown: Shown): Site[] {
	return shown.sites.map(([host, ending, rank, on]) => ({
		host,
		ending,
		rank,
		on: new Set(on.map((place) => shown.technologies[place])),
	}));
}

/** What a technology brings with it, and what that brings. */
function brings(
	catalog: Map<string, Known>,
	id: string,
	seen = new Set<string>(),
) {
	for (const other of catalog.get(id)?.implies ?? []) {
		if (seen.has(other)) continue;
		seen.add(other);
		brings(catalog, other, seen);
	}
	return seen;
}

export function numbers(
	id: string,
	sites: Site[],
	list: Known[],
	companies: string[] = [],
): Numbers {
	const catalog = new Map(list.map((tech) => [tech.id, tech]));
	const { category } = catalog.get(id) as Known;
	const counts = new Map<string, number>();
	for (const site of sites) {
		for (const on of site.on) counts.set(on, (counts.get(on) ?? 0) + 1);
	}
	const count = (tech: string) => counts.get(tech) ?? 0;
	const byCount = (a: string, b: string) => count(b) - count(a);
	const mine = sites.filter((site) => site.on.has(id));
	const from = brings(catalog, id);

	// one that brings another of its category, like the App Router does Next.js,
	// is a part of it and has no place of its own there
	const whole = (tech: Known) =>
		[...brings(catalog, tech.id)].find(
			(other) => catalog.get(other)?.category === tech.category,
		);
	const ranked = list
		.filter((tech) => tech.category === category && !whole(tech))
		.map((tech) => tech.id)
		.sort(byCount);
	const parent = whole(catalog.get(id) as Known);
	const others = (PEERS[category] ?? ranked).filter(
		(other) => other !== id && count(other) > 0,
	);
	const peers = [id, ...others.slice(0, 5)].sort(byCount);

	const bands = (tech: string): Point[] => {
		const last = sites.at(-1)?.rank ?? 0;
		const points: Point[] = [];
		for (let rank = 500; rank <= Math.max(500, last - 499); rank += 250) {
			const near = sites.filter(
				(site) => site.rank > rank - 500 && site.rank <= rank + 500,
			);
			points.push([
				rank,
				near.filter((site) => site.on.has(tech)).length,
				near.length,
			]);
		}
		return points;
	};

	// what is built on it: the most used that brings it, then either a part of
	// that one or the next most used
	const share = (part: number, of = mine.length) => (of ? part / of : 0);
	const built = (tech: string) =>
		list
			.filter((other) => other.implies?.includes(tech))
			.map((other) => other.id)
			.sort(byCount);
	const [child, second] = built(id);
	let split: Numbers["split"];
	if (child && share(count(child)) >= 0.05) {
		const [part] = built(child);
		const without = mine.filter((site) => !site.on.has(child));
		const next = without.filter((site) => second && site.on.has(second)).length;
		if (part && share(count(part), count(child)) >= 0.15) {
			split = [
				{ id: part, kind: "with", count: count(part) },
				{ id: child, kind: "other", count: count(child) - count(part) },
				{ id: child, kind: "not", count: without.length },
			];
		} else if (second && share(next) >= 0.05) {
			split = [
				{ id: child, kind: "with", count: count(child) },
				{ id: second, kind: "only", count: next },
				{ id: child, kind: "not", count: without.length - next },
			];
		} else {
			split = [
				{ id: child, kind: "with", count: count(child) },
				{ id: child, kind: "not", count: without.length },
			];
		}
	}

	// the known endings, with the one it's most used on in place of the last
	const perEnding = new Map<
		string,
		{ end: string; on: number; sites: number }
	>();
	for (const site of sites) {
		const one = perEnding.get(site.ending) ?? {
			end: site.ending,
			on: 0,
			sites: 0,
		};
		one.sites += 1;
		if (site.on.has(id)) one.on += 1;
		perEnding.set(site.ending, one);
	}
	const byShare = [...perEnding.values()]
		.filter((one) => one.sites >= LEAST_SITES)
		.sort((a, b) => b.on / b.sites - a.on / a.sites);
	const known = byShare.filter((one) => ENDINGS.includes(one.end));
	const endings =
		byShare.length === 0 || known.includes(byShare[0])
			? known
			: [byShare[0], ...known.slice(0, ENDINGS.length - 1)];

	const beside = new Map<string, number>();
	for (const site of mine) {
		for (const on of site.on) beside.set(on, (beside.get(on) ?? 0) + 1);
	}
	const free = (other: string) => other !== id && !from.has(other);
	const also = [...beside]
		.filter(([other]) => free(other) && !brings(catalog, other).has(id))
		.sort((a, b) => b[1] - a[1])
		.slice(0, 8)
		.map(([other, count]) => ({ id: other, count }));
	const everyone = companies
		.map((host) => mine.find((site) => site.host === host))
		.filter((site) => site !== undefined);
	const using = everyone.slice(0, 8).sort((a, b) => a.rank - b.rank);
	const tools = [...beside.keys()]
		.filter(
			(other) =>
				free(other) && MAKING.has(catalog.get(other)?.category as string),
		)
		.map((other) => ({
			id: other,
			on: using.filter((site) => site.on.has(other)).length,
		}))
		.filter((tool) => tool.on >= 2)
		.sort((a, b) => b.on - a.on || byCount(a.id, b.id))
		.slice(0, 9)
		.map((tool) => tool.id);

	return {
		total: sites.length,
		count: mine.length,
		top100: mine.filter((site) => site.rank <= 100).length,
		place: parent ? undefined : ranked.indexOf(id) + 1,
		part: parent ? { of: parent, count: count(parent) } : undefined,
		peers: peers.map((peer) => ({
			id: peer,
			count: count(peer),
			bands: bands(peer),
		})),
		split,
		endings,
		also,
		known: [...everyone]
			.sort((a, b) => a.rank - b.rank)
			.slice(0, 3)
			.map((site) => site.host as string),
		companies:
			using.length >= 4 && tools.length >= 3
				? {
						tools,
						sites: using.map((site) => ({
							host: site.host as string,
							on: tools.map((tool) => site.on.has(tool)),
						})),
					}
				: undefined,
	};
}

/** Every technology a page's numbers name, for their names and logos. */
export const named = (page: Numbers) => [
	...new Set([
		...page.peers.map((peer) => peer.id),
		...(page.part ? [page.part.of] : []),
		...(page.split ?? []).map((part) => part.id),
		...page.also.map((tech) => tech.id),
		...(page.companies?.tools ?? []),
	]),
];

/** The most sites named for a technology. */
export const MOST_EXAMPLES = 10;

/**
 * The sites named for a technology: the most visited that show it, and never
 * more than half of them, so a rare one's few sites aren't all given away.
 */
export function examples(id: string, sites: Site[]): Example[] {
	const mine = sites.filter((site) => site.on.has(id));
	return mine
		.filter((site) => site.host !== null)
		.slice(0, Math.min(MOST_EXAMPLES, Math.floor(mine.length / 2)))
		.map((site) => [site.host as string, site.rank]);
}

/** What crawl/pages.json holds, for the technologies with a page. */
export function pagesOf(
	ids: string[],
	sites: Site[],
	list: Known[],
	companies: string[],
): Pages {
	const pages = Object.fromEntries(
		ids.map((id) => [id, numbers(id, sites, list, companies)]),
	);
	// a chart's lines each open their own technology's examples
	const lines = Object.values(pages).flatMap(({ peers }) =>
		peers.map((peer) => peer.id),
	);
	return {
		pages,
		examples: Object.fromEntries(
			[...new Set(lines)].sort().map((id) => [id, examples(id, sites)]),
		),
	};
}
