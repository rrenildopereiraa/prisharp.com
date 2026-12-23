import { technologies } from "extension/technologies";
import { icons } from "extension/icons";
import { crawl, logos, pages } from "virtual:catalog/pages";
import { catalog } from "virtual:catalog/docs";
import { expect, it } from "vite-plus/test";
import { ABOUT } from "./about";
import { examples } from "./pattern";
import { pageOf, share } from "./head";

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
	expect(pageOf("/technologies/react")?.name).toBe("React");
	expect(pageOf("/technologies/")).toBeUndefined();
	expect(pageOf("/technologies")).toBeUndefined();
	expect(pageOf("/technologies/nothing/")).toBeUndefined();
	expect(pageOf("/technologies/next-js/")?.id).toBe("nextjs");
	expect(new Set(pages.map((tech) => tech.path)).size).toBe(pages.length);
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

it("writes a fingerprint as the text it matches", () => {
	expect(examples(/^https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\//)).toEqual([
		"https://cdnjs.cloudflare.com/ajax/libs/",
	]);
	expect(examples(/tailwindcss v([\d.]+)/)).toEqual(["tailwindcss v…"]);
	expect(examples(/a\.(?:com|net)\/x(?:\.min)?\.js(?:\?|$)|b\.js/)).toEqual([
		"a.com/x.js",
		"b.js",
	]);
});

it("shows no pattern as code, and the value a header is matched by", () => {
	for (const tech of pages) {
		for (const { kind, text } of tech.evidence) {
			if (["Resource", "Script", "Stylesheet", "HTML", "Header"].includes(kind))
				expect(text, tech.name).not.toMatch(/\(\?|\\|\+\)|\]\*|\]\+/);
		}
	}
	const traces = (id: string) =>
		pages.find((tech) => tech.id === id)?.evidence.map(({ text }) => text);
	expect(traces("nginx")).toEqual(["server: nginx"]);
	expect(traces("nextjs")).toContain("x-powered-by: next.js");
	expect(traces("cloudflare")).toContain("cf-ray");
});
