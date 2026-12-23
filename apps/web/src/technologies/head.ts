import { pages, type TechPage } from "virtual:catalog/pages";

/** The page listing every technology that has one of its own. */
export const INDEX = "/technologies/";

/** A technology's own page. */
export const pathOf = (id: string) => `${INDEX}${id}/`;

/** The technology an address names, none on the list of them all. */
export const pageOf = (path: string) =>
	pages.find((tech) => path.replace(/index\.html$/, "") === pathOf(tech.id));

/** 1952 as "1,952". */
export const number = (value: number) => value.toLocaleString("en");

/** A share of a list's sites, to a tenth: "24.7%". */
export const share = (count: number, of: number) =>
	`${((count / of) * 100).toFixed(1)}%`;

export const titleOf = (tech: TechPage) =>
	`${tech.name}: how many sites use it, and how to tell · Prisharp`;
