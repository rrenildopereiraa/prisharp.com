// What the technology pages on prisharp.com need from the crawl, for anyone to
// read: each page's numbers, already added up, and up to 10 example sites for a
// technology. The full list of which site shows which stays in prisharp/crawl.
//
//   pnpm pages    write crawl/pages.json from the list in prisharp/crawl, as
//                 `pnpm crawl --report` does. Run it after a technology gets a
//                 page in apps/web/src/technologies/about.ts, or a company is
//                 added to companies.ts

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { technologies } from "extension/technologies";
import { ABOUT } from "../../web/src/technologies/about.ts";
import { COMPANIES } from "../../web/src/technologies/companies.ts";
import { pagesOf, read } from "../../web/src/technologies/numbers.ts";
import { SHOWN } from "./shown.mjs";

const FILE = fileURLToPath(new URL("../crawl/pages.json", import.meta.url));

/** An object's text with an entry to a line, so a change shows on its own line. */
const lines = (entries) =>
	`{\n${Object.entries(entries)
		.map(([id, entry]) => `${JSON.stringify(id)}:${JSON.stringify(entry)}`)
		.join(",\n")}\n}`;

/** Writes crawl/pages.json from the full list of sites. */
export function writePages(shown) {
	const { pages, examples } = pagesOf(
		Object.keys(ABOUT),
		read(shown),
		technologies,
		Object.keys(COMPANIES),
	);
	writeFileSync(
		FILE,
		`{"pages":${lines(pages)},"examples":${lines(examples)}}\n`,
	);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!existsSync(SHOWN)) {
		throw new Error(
			`${SHOWN} is missing: run pnpm crawl:restore, which needs access to prisharp/crawl`,
		);
	}
	writePages(JSON.parse(readFileSync(SHOWN, "utf8")));
	console.log("Wrote crawl/pages.json.");
}
