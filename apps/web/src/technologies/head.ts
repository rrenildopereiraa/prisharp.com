import { pages, type TechPage } from "virtual:catalog/pages";

/** The page listing every technology that has one of its own. */
export const INDEX = "/technologies/";

/**
 * The technology an address names, none on the list of them all. The host
 * answers with and without the last slash, so both are read.
 */
export const pageOf = (path: string) => {
	const address = path.replace(/(?:\/index\.html|\/)?$/, "/");
	return pages.find((tech) => tech.path === address);
};

/** 1952 as "1,952". */
export const number = (value: number) => value.toLocaleString("en");

/** A share of a list's sites, to a tenth: "24.7%". */
export const share = (count: number, of: number) =>
	`${((count / of) * 100).toFixed(1)}%`;

export const titleOf = (tech: TechPage) =>
	`${tech.name}: how many sites use it, and how to tell · Prisharp`;
