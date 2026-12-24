/** A technology Prisharp detects, without the fingerprints. */
type CatalogEntry = {
	id: string;
	name: string;
	icon?: string;
	category: string;
	website: string;
	/** The name of the brand it is grouped under in the popup, when it has one. */
	brand?: string;
	/** The names of what it brings in. */
	implies: string[];
	/** Up to three traces Prisharp looks for, without values; all of them in the docs. */
	evidence: {
		kind: string;
		text: string;
		/** Counts half, so it needs a second trace. Only in the docs. */
		weak?: boolean;
	}[];
};

/** What the landing page shows: a fixed slice, however big the catalog. */
declare module "virtual:catalog" {
	/** How many technologies Prisharp detects. */
	export const count: number;
	/** The zip download's path, named after the extension's version. */
	export const zip: string;
	/** The Firefox build's zip, named the same way. */
	export const firefoxZip: string;
	/** What each build asks the browser for, from its manifest. */
	export const permissions: string[];
	export const firefoxPermissions: string[];
	/** The sites Prisharp may read, for the count on the toolbar icon. */
	export const hostPermissions: string[];
	/** Each category with how many technologies it holds, in the popup's order. */
	export const categoryCounts: [string, number][];
	/** How many technologies are in no release yet, only in the dev build. */
	export const recentCount: number;
	/** The names the heading types, best known first, with their evidence. */
	export const typed: CatalogEntry[];
	/** The marquee's technologies, best known first. */
	export const marks: { id: string; name: string; icon: string }[];
	/** The URL of each logo file the slice uses, by file name. */
	export const logos: Record<string, string>;
}

/** Every technology. Not for the landing page, which would grow with it. */
declare module "virtual:catalog/all" {
	export const catalog: (CatalogEntry & {
		/** The address of its own page, if it has one: /technologies/next-js/. */
		page?: string;
	})[];
	/** The categories, in the order the popup lists them. */
	export const categories: string[];
	/** Loads one category's logo files, by file name, in the order of `categories`. */
	export const logoLoaders: (() => Promise<Record<string, string>>)[];
}

/** The technologies with a page of their own, most used first. */
declare module "virtual:catalog/pages" {
	export type TechPage = CatalogEntry & {
		/** Its address: /technologies/next-js/. */
		path: string;
		/** What it is, in a sentence or two. */
		about: string;
		/** How many of the top sites that opened show it, and of the smaller. */
		top: number;
		small: number;
		/** Its place among every technology, by the top sites it shows on. */
		rank: number;
	};
	type List = {
		/** How many sites were visited, and how many opened. */
		sites: number;
		opened: number;
		/** The first and last day of the visits, as 2026-12-13. */
		from: string;
		to: string;
	};
	export const pages: TechPage[];
	/** The visits the counts come from: the top sites and the smaller ones. */
	export const crawl: { url: string; sites: List; sample: List };
	/** The URL of each logo the pages draw, by file name. */
	export const logos: Record<string, string>;
	/** The name and the logo of every technology the pages' numbers name. */
	export const tools: Record<string, { name: string; icon: string }>;
	/** Loads the numbers a page draws, by the technology's id. */
	export const numbers: Record<
		string,
		() => Promise<{ page: import("./technologies/numbers").Drawn }>
	>;
	/** Loads the sites behind them, in the order of the crawl's list. */
	export const siteLists: Record<
		string,
		() => Promise<{
			ids: string[];
			sites: import("./technologies/numbers").SiteRow[];
		}>
	>;
}

/** The docs' list: every technology with all of its evidence. */
declare module "virtual:catalog/docs" {
	export const catalog: (CatalogEntry & {
		/** The release it first shipped in; none while it's only in the dev build. */
		since?: string;
		/** The address of its own page, if it has one: /technologies/next-js/. */
		page?: string;
	})[];
	/** The release in the stores: the latest in the changelog. */
	export const store: string;
	/** The categories, in the order the popup lists them. */
	export const categories: string[];
	/** Loads one category's logo files, by file name, in the order of `categories`. */
	export const logoLoaders: (() => Promise<Record<string, string>>)[];
	/** Loads the logo files of the technologies in no release yet. */
	export const recentLogos: () => Promise<Record<string, string>>;
}
