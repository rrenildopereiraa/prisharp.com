import { technologies } from "extension/technologies";
import { icons } from "extension/icons";
import { crawl, logos, pages } from "virtual:catalog/pages";
import { catalog } from "virtual:catalog/docs";
import { expect, it } from "vite-plus/test";
import { ABOUT } from "./about";
import { pageOf, pathOf, share } from "./head";

it("gives a page to 50 technologies the catalog has, most used first", () => {
	expect(Object.keys(ABOUT)).toHaveLength(50);
	const ids = technologies.map((tech) => tech.id);
	for (const id of Object.keys(ABOUT)) expect(ids).toContain(id);
	expect(pages).toHaveLength(50);
	const counts = pages.map((tech) => tech.top);
	expect(counts).toEqual([...counts].sort((a, b) => b - a));
	expect(pages[0].rank).toBe(1);
});

it("counts no more sites than opened, and at least one", () => {
	for (const tech of pages) {
		expect(tech.top, tech.name).toBeGreaterThan(0);
		expect(tech.top, tech.name).toBeLessThanOrEqual(crawl.sites.opened);
		expect(tech.small, tech.name).toBeLessThanOrEqual(crawl.sample.opened);
	}
});

it("has the logo of each one that has a logo", () => {
	for (const tech of pages) {
		const icon = tech.icon ?? tech.id;
		if (icon in icons) expect(logos[icon], tech.name).toBeTruthy();
	}
});

it("finds a page by its address, and marks it in the docs' list", () => {
	expect(pageOf("/technologies/react/")?.name).toBe("React");
	expect(pageOf("/technologies/react/index.html")?.name).toBe("React");
	expect(pageOf("/technologies/")).toBeUndefined();
	expect(pageOf("/technologies/nothing/")).toBeUndefined();
	expect(pathOf("react")).toBe("/technologies/react/");
	expect(
		catalog
			.filter((tech) => tech.page)
			.map((tech) => tech.id)
			.sort(),
	).toEqual(Object.keys(ABOUT).sort());
});

it("writes a share to a tenth", () => {
	expect(share(1952, 7888)).toBe("24.7%");
});
