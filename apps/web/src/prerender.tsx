// What each page says, as HTML and text, for scripts/prerender.ts to write into
// the built site. It is built on its own, for Node, after the site.
import { renderToStaticMarkup } from "react-dom/server";
import { count } from "virtual:catalog";
import { catalog } from "virtual:catalog/docs";
import { CATEGORIES } from "./docs/category";
import { page as docs } from "./docs/main";
import { page as home } from "./main";
import { page as media } from "./media";
import { page as privacy } from "./privacy";

const PAGES = {
	"/": home,
	"/docs/": docs,
	"/docs/browsers/": docs,
	"/docs/technologies/": docs,
	"/docs/permissions/": docs,
	"/privacy/": privacy,
	"/media/": media,
};

/** Every public page's path. */
export const paths = Object.keys(PAGES) as (keyof typeof PAGES)[];

/** A page's HTML, as a light, wide browser first draws it. */
export function html(path: keyof typeof PAGES) {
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
		"- [Permissions](https://prisharp.com/docs/permissions/): what it asks the browser for, and why",
		"- [Privacy](https://prisharp.com/privacy/): what it reads, and what leaves the browser",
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
