import {
	numbers as loaders,
	pages,
	siteLists,
	tools,
} from "virtual:catalog/pages";
import { expect, it } from "vite-plus/test";
import { COMPANIES } from "./companies";
import { named, numbers, read, rows, type Shown } from "./numbers";
import { reportOf } from "./report";
import * as words from "./words";

const LIST = [
	{ id: "react", category: "UI framework" },
	{ id: "vue", category: "UI framework" },
	{ id: "nextjs", category: "App framework", implies: ["react"] },
	{ id: "router", category: "App framework", implies: ["nextjs"] },
	{ id: "tags", category: "Ads & tags" },
];
const ids = LIST.map((tech) => tech.id);
const on = (...names: string[]) => names.map((name) => ids.indexOf(name));
const SHOWN: Shown = {
	technologies: ids,
	sites: [
		["a.com", "com", 1, on("react", "nextjs", "router", "tags")],
		["b.com", "com", 2, on("react", "nextjs", "tags")],
		[null, "org", 3, on("react", "tags")],
		["d.org", "org", 4, on("vue")],
	],
};
const sites = read(SHOWN);

it("counts a technology's sites, its place and what is built on it", () => {
	const page = numbers("react", sites, LIST);
	expect([page.total, page.count, page.place]).toEqual([4, 3, 1]);
	expect(page.split).toEqual([
		{ id: "router", kind: "with", count: 1 },
		{ id: "nextjs", kind: "other", count: 1 },
		{ id: "nextjs", kind: "not", count: 1 },
	]);
	// what is built on it is shown there, not among the tools beside it
	expect(page.also).toEqual([{ id: "tags", count: 3 }]);
	// a site that isn't named is counted, and left out of the names
	expect(page.first).toEqual([
		["a.com", 1],
		["b.com", 2],
	]);
});

it("gives a part of another no place of its own", () => {
	const page = numbers("router", sites, LIST);
	expect(page.place).toBeUndefined();
	expect(page.part).toEqual({ of: "nextjs", count: 2 });
});

it("lists the sites behind the numbers, unnamed ones by their ending", () => {
	const page = numbers("react", sites, LIST);
	const list = rows(page, sites);
	expect(list.ids).toEqual(named(page));
	expect(list.sites.map(([host]) => host)).toEqual([
		"a.com",
		"b.com",
		".org",
		"d.org",
	]);
	const at = list.ids.indexOf("vue");
	expect(list.sites.map(([, , bits]) => (bits >> at) & 1)).toEqual([
		0, 0, 0, 1,
	]);
});

it("says how many without saying more than the numbers", () => {
	expect(words.many(0.96)).toBe("Almost every");
	expect(words.many(0.51)).toBe("Most");
	expect(words.many(0.5)).toBe("Loads of");
	expect(words.percent(1, 1000)).toBe("<1%");
	expect(words.percent(0, 1000)).toBe("0%");
	expect(words.sitesOf(1)).toBe("1 site");
});

it("writes the headings of every page from its own numbers", async () => {
	const name = (id: string) => tools[id].name;
	for (const tech of pages) {
		const { page } = await loaders[tech.id]();
		expect(page.count, tech.name).toBe(tech.top);
		for (const id of named(page)) expect(tools[id], id).toBeTruthy();
		const known = page.known.map((host) => COMPANIES[host]);
		const headings = [
			words.ranking(tech, page, name),
			words.first(tech, page, known),
			words.endings(tech, page),
			words.also(tech, page, name),
			...(page.split ? [words.split(tech, page, name)] : []),
		];
		for (const { title, mark } of headings) {
			expect(title).not.toMatch(/undefined|NaN/);
			for (const part of mark) expect(title).toContain(part);
		}
		if (page.split) {
			const sum = page.split.reduce((all, part) => all + part.count, 0);
			expect(sum, tech.name).toBe(page.count);
		}
	}
});

it("opens as many sites as the number says", async () => {
	const { page } = await loaders.react();
	const { ids, sites } = await siteLists.react();
	const at = ids.indexOf("react");
	const shown = sites.filter(([, , bits]) => Math.floor(bits / 2 ** at) % 2);
	expect(shown).toHaveLength(page.count);
});

it("fills the technology in on the report form", () => {
	expect(reportOf("Next.js")).toContain("template=wrong.yml");
	expect(reportOf("Next.js")).toContain("technology=Next.js");
});
