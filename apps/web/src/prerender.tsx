// What each page says, as HTML and text, for scripts/prerender.ts to write into
// the built site. It is built on its own, for Node, after the site.
import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { count } from "virtual:catalog";
import { catalog } from "virtual:catalog/docs";
import { crawl, numbers, pages } from "virtual:catalog/pages";
import { CATEGORIES } from "./docs/category";
import { page as docs } from "./docs/main";
import { page as home } from "./main";
import { page as media } from "./media";
import { page as privacy } from "./privacy";
import { INDEX, number, pageOf, share, titleOf } from "./technologies/head";
import { draw } from "./technologies/main";

const PAGES: Record<string, ReactNode> = {
	"/": home,
	"/docs/": docs,
	"/docs/browsers/": docs,
	"/docs/technologies/": docs,
	"/docs/permissions/": docs,
	"/privacy/": privacy,
	"/media/": media,
	[INDEX]: draw(),
	...Object.fromEntries(
		await Promise.all(
			pages.map(async (tech) => {
				const { page } = await numbers[tech.id]();
				return [tech.path, draw(page)] as const;
			}),
		),
	),
};

/** Every public page's path. */
export const paths = Object.keys(PAGES);

/** A page's HTML, as a light, wide browser first draws it. */
export function html(path: string) {
	Object.assign(globalThis, {
		location: {
			pathname: path,
			hash: "",
			search: "",
			origin: "https://prisharp.com",
		},
		matchMedia: () => ({ matches: false }),
	});
	return renderToStaticMarkup(PAGES[path]);
}

/**
 * What a technology's page puts in the head of the HTML all of them are
 * written from; none for a page with HTML of its own.
 */
export function head(path: string) {
	const tech = pageOf(path);
	if (!tech) return undefined;
	return {
		from: INDEX,
		title: titleOf(tech),
		description: `${tech.name} shows on ${number(tech.top)} of ${number(crawl.sites.opened)} top sites, or ${share(tech.top, crawl.sites.opened)}. What it is, and the traces that tell a site uses it.`,
	};
}

/** llms.txt: what Prisharp is, its pages, and every technology by category. */
export const llms = () =>
	[
		"# Prisharp",
		"",
		`> A free browser extension for Chrome, Edge and Firefox that shows what a site is built with. It detects ${count} technologies and shows the evidence it found for each.`,
		"",
		"## Pages",
		"",
		"- [Home](https://prisharp.com/): what Prisharp does and how to add it",
		"- [How it works](https://prisharp.com/docs/): the evidence it collects and how it weighs it",
		"- [Browsers](https://prisharp.com/docs/browsers/): where it runs and how to install it",
		"- [Technologies](https://prisharp.com/docs/technologies/): everything it detects",
		`- [Most used technologies](https://prisharp.com${INDEX}): how many sites use each`,
		"- [Permissions](https://prisharp.com/docs/permissions/): what it asks the browser for, and why",
		"- [Privacy](https://prisharp.com/privacy/): what it reads, and what leaves the browser",
		"",
		"## How many sites use a technology",
		"",
		`Counted on the ${number(crawl.sites.opened)} of the top ${number(crawl.sites.sites)} sites that opened, visited ${crawl.sites.from === crawl.sites.to ? `on ${crawl.sites.to}` : `from ${crawl.sites.from} to ${crawl.sites.to}`}. Only the home page was read.`,
		"",
		...pages.map(
			(tech) =>
				`- [${tech.name}](https://prisharp.com${tech.path}): ${number(tech.top)} sites, ${share(tech.top, crawl.sites.opened)}`,
		),
		"",
		"## Technologies",
		"",
		...CATEGORIES.map(
			([category]) =>
				`- ${category}: ${catalog
					.filter((tech) => tech.category === category)
					.map((tech) => tech.name)
					.join(", ")}`,
		),
		"",
	].join("\n");
