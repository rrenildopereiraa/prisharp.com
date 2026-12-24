import type { Icon } from "@tabler/icons-react";
import { catalog, categories, logoLoaders } from "virtual:catalog/all";
import { LISTS, slug } from "@/docs/category";
import { categoryIcon, PAGE_ICONS } from "@/docs/icons";
import { PAGES } from "@/docs/layout";
import { rank } from "@/famous";

/** Something the search can finish the name of, and where it leads. */
export type Item = {
	name: string;
	/** What it is, beside its name. */
	kind: string;
	/** Its mark: a technology's logo file, or a category's or a page's icon. */
	mark: { logo: string; category: string } | { icon: Icon };
	open: () => void;
};

const TECHNOLOGIES = "/docs/technologies/";

/**
 * Goes to an address: in place from one page of the docs to another, which
 * follow the address on popstate, and as a new page otherwise.
 */
function visit(url: string) {
	const inside = (path: string) => path.startsWith("/docs/");
	if (!inside(location.pathname) || !inside(url)) {
		location.href = url;
		return;
	}
	history.pushState(null, "", url);
	dispatchEvent(new PopStateEvent("popstate"));
	scrollTo({ top: 0 });
}

/**
 * Every technology, best known first, then the categories and the docs' pages.
 * On the list of technologies one opens its evidence there; anywhere else it
 * opens its own page, when it has one.
 */
export const items: Item[] = [
	...[...catalog]
		.sort((a, b) => rank(a.id) - rank(b.id))
		.map((tech) => ({
			name: tech.name,
			kind: tech.category,
			mark: { logo: tech.icon ?? tech.id, category: tech.category },
			open: () => {
				const listed = `${TECHNOLOGIES}?t=${tech.id}#${slug(tech.category)}`;
				const here = location.pathname.startsWith(TECHNOLOGIES);
				visit(here ? listed : (tech.page ?? listed));
			},
		})),
	...LISTS.map(([name, count]) => ({
		name,
		kind: count === 1 ? "1 technology" : `${count} technologies`,
		mark: { icon: categoryIcon(name) },
		open: () => visit(`${TECHNOLOGIES}#${slug(name)}`),
	})),
	...PAGES.map((page) => ({
		name: page.title,
		kind: "Docs",
		mark: { icon: PAGE_ICONS[page.href] },
		open: () => visit(page.href),
	})),
];

/** A category's logo files, by file name. */
export const logosOf = (category: string) =>
	logoLoaders[categories.indexOf(category)]();
