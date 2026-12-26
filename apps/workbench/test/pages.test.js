import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { ABOUT } from "../../web/src/technologies/about.ts";
import { COMPANIES } from "../../web/src/technologies/companies.ts";

const crawl = new URL("../crawl/", import.meta.url);
const read = (file) => JSON.parse(readFileSync(new URL(file, crawl), "utf8"));
const { pages, examples } = read("pages.json");
const { counts } = read("counts.json").sites;

test("the list of which site shows which technology is not in this repository", () => {
	assert.ok(!existsSync(new URL("shown.json", crawl)));
});

test("a technology has at most 10 example sites, and at most half of its own", () => {
	for (const [id, sites] of Object.entries(examples)) {
		const most = Math.min(10, Math.floor(counts[id] / 2));
		assert.ok(sites.length <= most, `${id}: ${sites.length} of ${counts[id]}`);
		// a name and a place, and nothing about what else the site uses
		for (const site of sites) {
			assert.deepEqual(
				site.map((part) => typeof part),
				["string", "number"],
				id,
			);
		}
	}
});

test("the only other sites named are the well-known companies", () => {
	const companies = new Set(Object.keys(COMPANIES));
	const named = JSON.stringify(pages).match(/"[\w-]+(?:\.[\w-]+)+"/g) ?? [];
	for (const host of named) assert.ok(companies.has(JSON.parse(host)), host);
	for (const [id, page] of Object.entries(pages)) {
		assert.ok((page.companies?.sites.length ?? 0) <= 8, id);
	}
});

test("every technology with a page has its numbers", () => {
	assert.deepEqual(
		Object.keys(pages).sort(),
		Object.keys(ABOUT).sort(),
		"run pnpm pages in apps/workbench",
	);
});
