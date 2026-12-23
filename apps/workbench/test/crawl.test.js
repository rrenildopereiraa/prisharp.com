import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { draw, inList, rebuild, search, unlocked } from "../scripts/crawl.mjs";
import { detect, probes } from "extension/detect";
import { technologies } from "extension/technologies";

const names = (found) =>
	found.map((tech) => [tech.name, tech.version].filter(Boolean).join(" "));

// a saved site, as the crawl writes one
const record = {
	host: "shop.example",
	url: "https://shop.example/",
	headers: { server: "nginx/1.27.0", via: "1.1 varnish" },
	resources: [
		"https://shop.example/",
		"https://js.userflow.com/es2020/userflow.js",
	],
	meta: { generator: "WordPress 6.8" },
	globals: {
		Kameleoon: { API: { Core: true, Utils: true } },
		klaro: { renderContextualConsentNotices: true, version: true },
		complianz: { version: "7.6.7", region: "eu" },
		siteConfig: { theme: "dark" },
	},
	classes: ["maplibregl-map", "header"],
	attributes: ["data-base-ui-anchor", "class"],
	keys: ["_tippy", "__reactFiber$abc"],
	html: '<html><body><div id="cmplz-cookiebanner-container"></div></body></html>',
	css: "",
	files: [
		{
			url: "https://shop.example/app.js",
			type: "script",
			text: 'throw new TypeError("m.mount expects a component, not a vnode.")',
		},
	],
	found: [],
};

test("a saved site is searched in each field, once per field", () => {
	const hits = search(record, /userflow/i);
	assert.deepEqual(
		hits.map((hit) => hit.field),
		["resources"],
	);
	assert.match(hits[0].text, /js\.userflow\.com/);
	// a path into a global, with its value
	assert.match(search(record, /complianz\.version/)[0].text, /= 7\.6\.7/);
	assert.equal(search(record, /nginx/, ["resources"]).length, 0);
	assert.equal(search(record, /nginx/, ["headers"])[0].field, "headers");
});

test("a saved site rebuilt offline shows what the page showed", () => {
	const wanted = probes(technologies);
	const dom = { "#cmplz-cookiebanner-container|": true };
	const found = names(detect(rebuild(record, wanted, dom), technologies));
	for (const name of [
		"Kameleoon",
		"Klaro",
		"Complianz 7.6.7",
		"Userflow",
		"Mithril",
		"Tippy.js",
		"Base UI",
		"Nginx 1.27.0",
	])
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	// a global of the site's own, and no class that names a library alone
	assert.ok(!found.includes("MapLibre GL"), "classes alone aren't its signal");
});

test("what the catalog read at crawl time wins over the raw page", () => {
	const wanted = probes(technologies);
	const found = names(
		detect(
			rebuild(
				{
					...record,
					globals: {},
					probed: { js: { "complianz.version": "7.6.8" } },
				},
				wanted,
			),
			technologies,
		),
	);
	assert.ok(found.includes("Complianz 7.6.8"));
});

test("a page's own security policy is taken out before it's read again", () => {
	const html =
		'<head><meta http-equiv="Content-Security-Policy" content="require-trusted-types-for \'script\'"><title>x</title></head>';
	assert.equal(unlocked(html), "<head><title>x</title></head>");
});

test("the sample is the same draw every time, inside its ranks", () => {
	const rows = Array.from(
		{ length: 1000 },
		(_, index) => `site${index + 1}.example`,
	);
	const options = { from: 101, to: 1000, count: 50, seed: 14 };
	const once = draw(rows, options);
	assert.deepEqual(draw(rows, options), once);
	assert.equal(new Set(once).size, 50);
	assert.ok(once.every((host) => Number(host.match(/\d+/)[0]) >= 101));
	assert.notDeepEqual(draw(rows, { ...options, seed: 15 }), once);
});

test("a list keeps only its own sites, and no list keeps them all", () => {
	const first = (name) =>
		JSON.parse(
			readFileSync(new URL(`../crawl/${name}.json`, import.meta.url), "utf8"),
		).sites[0];
	const [top, small] = [first("sites"), first("sample")];
	const hosts = [top, small, "elsewhere.example"];
	assert.deepEqual(inList(hosts, "sample"), [small]);
	assert.deepEqual(inList(hosts, "sites"), [top]);
	assert.deepEqual(inList(hosts), hosts);
	assert.throws(() => inList(hosts, "smaller"), /No list named "smaller"/);
});
