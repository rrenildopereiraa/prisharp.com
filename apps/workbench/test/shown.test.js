import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { once, shown, siteOf, unnamed, written } from "../scripts/shown.mjs";

const page = (url, html = "") => ({ host: "list.example", url, html });

test("a saved page belongs to the site it ended at", () => {
	assert.equal(siteOf(page("https://www.shop.example/en")), "shop.example");
	assert.equal(siteOf({ host: "shop.example" }), "shop.example");
});

test("adult and gambling sites are told by address, words or label", () => {
	for (const url of [
		"https://freeporn.example/",
		"https://jav.example/",
		"https://bet365.com/",
		"https://online-casino.example/",
		"https://winner.bet/",
	])
		assert.equal(unnamed(page(url)), true, url);
	const site = "https://site.example/";
	for (const title of ["Free sex videos", "افلام سكس", "免費高清AV在線看"])
		assert.equal(unnamed(page(site, `<title>${title}</title>`)), true, title);
	assert.equal(
		unnamed(page(site, '<meta name="rating" content="adult">')),
		true,
	);
	assert.equal(
		unnamed(
			page(site, "<meta content='RTA-5042-1996-1400-1577-RTA' name='rating'>"),
		),
		true,
	);
	assert.equal(
		unnamed(
			page(site, '<meta name="description" content="Sports betting odds">'),
		),
		true,
	);
});

test("a site whose name only looks like one keeps its name", () => {
	for (const url of [
		"https://jeuxvideo.com/",
		"https://diabetes.org/",
		"https://essex.ac.uk/",
		"https://java.com/",
		"https://alphabet.com/",
		"https://tibet.net/",
		"https://sussex.ac.uk/",
		"https://dnsexit.com/",
		"https://judicial.example/",
		"https://zynga.com/",
	])
		assert.equal(unnamed(page(url, "<title>Welcome</title>")), false, url);
});

test("several addresses of one site count once, in the best place", () => {
	const sites = new Map([
		["b.example", { site: "b.example", ids: ["react"], unnamed: false }],
		["old.example", { site: "b.example", ids: [], unnamed: false }],
		["c.example", { site: "c.example", ids: ["lit", "react"], unnamed: true }],
	]);
	const list = once(
		["gone.example", "b.example", "old.example", "c.example"],
		sites,
	);
	assert.deepEqual(
		list.map(({ site, rank }) => [site, rank]),
		[
			["b.example", 2],
			["c.example", 4],
		],
	);
	assert.deepEqual(shown(list), {
		technologies: ["lit", "react"],
		sites: [
			["b.example", "example", 2, [1]],
			[null, "example", 4, [0, 1]],
		],
	});
});

test("the file has a site to a line, and reads back the same", () => {
	const data = {
		technologies: ["lit"],
		sites: [["a.example", "example", 1, [0]]],
	};
	assert.deepEqual(JSON.parse(written(data)), data);
	assert.equal(written(data).split("\n").length, 4);
});
