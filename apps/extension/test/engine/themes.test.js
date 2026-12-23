import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect, merge, probes } from "../../src/engine/detect.js";
import {
	shopifyThemes,
	wordpressThemes,
} from "../../src/engine/theme-names.js";
import { themeLines } from "../../src/engine/themes.js";
import { markdown } from "../../src/popup/markdown.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { page } from "../helpers.js";

const BODY = 'body[class*="wp-theme-"]|class';

const on = (id, overrides) =>
	detect(page(overrides), technologies, categories).find(
		(tech) => tech.id === id,
	);
const wordpress = (url, files, classes, css = "") =>
	on("wordpress", {
		url,
		resources: files.map((path) => new URL(path, url).href),
		meta: { generator: "WordPress 6.9" },
		dom: classes ? { [BODY]: classes } : {},
		css,
	});
const shopify = (url, theme) =>
	on("shopify", {
		url,
		js: {
			"Shopify.shop": "store.myshopify.com",
			...Object.fromEntries(
				Object.entries(theme).map(([key, value]) => [
					`Shopify.theme.${key}`,
					value,
				]),
			),
		},
	});

test("the collector is asked for the body's classes and Shopify.theme", () => {
	const wanted = probes(technologies);
	assert.ok(wanted.js.includes("Shopify.theme.schema_name"));
	assert.ok(wanted.dom.some(({ selector }) => selector.includes("wp-theme-")));
});

test("a WordPress theme is named from the folder its files load from", () => {
	const found = wordpress("https://hostingrip.com/", [
		"/wp-content/themes/phox/style.css",
	]);
	assert.deepEqual(found.theme, { name: "Phox" });
	const evidence = found.evidence.find((one) => one.kind === "Theme");
	assert.equal(evidence.text, "/wp-content/themes/phox/");
	assert.equal(
		evidence.where.from,
		"https://hostingrip.com/wp-content/themes/phox/style.css",
	);
});

test("a theme with no known name shows its folder as found", () => {
	const found = wordpress("https://techcrunch.com/", [
		"/wp-content/themes/tc-24/dist/app.js",
	]);
	assert.deepEqual(found.theme, { name: "tc-24" });
	// a folder that shares its name with something every object has
	assert.deepEqual(
		wordpress("https://a.dev/", ["/wp-content/themes/constructor/a.js"]).theme,
		{ name: "constructor" },
	);
});

test("a child theme names its parent, from the body's classes", () => {
	assert.deepEqual(
		wordpress(
			"https://inmaricopa.com/",
			["/wp-content/themes/hello-elementor/style.css"],
			"home wp-theme-hello-elementor wp-child-theme-hello-elementor-child",
		).theme,
		{ name: "hello-elementor-child", parent: "Hello Elementor" },
	);
	// with no file of the theme's among those loaded
	assert.deepEqual(
		wordpress(
			"https://agrarmonitor.de/",
			[],
			"wp-theme-neve wp-child-theme-neve-child",
		).theme,
		{ name: "neve-child", parent: "Neve" },
	);
});

test("without those classes, from its style.css or its name", () => {
	const files = [
		"/wp-content/themes/salient/a.js",
		"/wp-content/themes/salient/b.js",
		"/wp-content/themes/kochava/style.css",
	];
	assert.deepEqual(
		wordpress(
			"https://example.com/",
			files,
			"",
			"/*\nTheme Name: Kochava\nTemplate: salient\n*/",
		).theme,
		{ name: "kochava", parent: "Salient" },
	);
	// two folders that don't say which is whose claim no parent
	assert.deepEqual(wordpress("https://example.com/", files).theme, {
		name: "Salient",
	});
	assert.deepEqual(
		wordpress("https://example.com/", [
			"/wp-content/themes/generatepress_child/style.css",
		]).theme,
		{ name: "generatepress_child", parent: "GeneratePress" },
	);
});

test("a second folder is a child's parent only when a name says so", () => {
	const theme = (...folders) =>
		wordpress(
			"https://example.com/",
			folders.map((folder) => `/wp-content/themes/${folder}/a.css`),
		).theme;
	assert.deepEqual(theme("dada-register-child", "dada"), {
		name: "dada-register-child",
		parent: "dada",
	});
	// the child is still the theme, though the other folder has more files
	assert.deepEqual(
		wordpress("https://example.com/", [
			"/wp-content/themes/buddyboss-theme/a.css",
			"/wp-content/themes/buddyboss-theme/b.css",
			"/wp-content/themes/cow-buddyboss-child/a.css",
		]).theme,
		{ name: "cow-buddyboss-child" },
	);
});

test("a folder is spelled as its files spell it, not as the class does", () => {
	assert.deepEqual(
		wordpress(
			"https://ridgewaysprayers.co.uk/",
			["/wp-content/themes/ANR%20DIGITAL/style.css"],
			"wp-theme-Divi wp-child-theme-ANRDIGITAL",
		).theme,
		{ name: "ANR DIGITAL", parent: "Divi" },
	);
	// WordPress VIP's extra folder, for a parent that loads no file too
	assert.deepEqual(
		wordpress(
			"https://www.hollywoodreporter.com/",
			["/wp-content/themes/vip/pmc-hollywoodreporter-2021/icon.png"],
			"wp-theme-vippmc-core-v2 wp-child-theme-vippmc-hollywoodreporter-2021",
		).theme,
		{
			name: "pmc-hollywoodreporter-2021",
			parent: "pmc-core-v2",
			custom: true,
		},
	);
	// a broken escape is kept as it is
	assert.equal(
		wordpress("https://a.dev/", ["/wp-content/themes/50%/a.css"]).theme.name,
		"50%",
	);
});

test("a theme named after its site is a custom one, a known theme never", () => {
	const custom = (url, folder) =>
		wordpress(url, [`/wp-content/themes/${folder}/a.css`]).theme.custom;
	assert.ok(custom("https://tourdesuisse.ch/", "tourdesuisse.ch"));
	assert.ok(custom("https://www.metro.co.uk/", "metro"));
	assert.ok(custom("https://bit.ly/", "bitly-theme"));
	assert.ok(!custom("https://astra.com/", "astra"));
	// a short name inside another word is no sign of it
	assert.ok(!custom("https://ors.at/", "sponsors"));
	assert.ok(!custom("https://example.co.uk/", "co"));
});

test("a file from another WordPress site is not this site's theme", () => {
	assert.equal(
		wordpress("https://a.dev/", [
			"https://other.com/wp-content/themes/astra/1.js",
			"https://other.com/wp-content/themes/astra/2.js",
			"/wp-content/themes/mine/a.js",
		]).theme.name,
		"mine",
	);
});

test("WordPress without a trace of its theme names none", () => {
	const found = wordpress("https://openexo.com/", ["/wp-includes/js/a.js"]);
	assert.ok(found);
	assert.ok(!("theme" in found));
});

test("a Shopify store's theme comes with its version and Theme Store id", () => {
	const found = shopify("https://gym-side.de/", {
		schema_name: "Focal",
		schema_version: "10.0.0",
		theme_store_id: "714",
	});
	assert.deepEqual(found.theme, { name: "Focal", version: "10.0.0" });
	assert.deepEqual(
		found.evidence
			.filter((one) => one.kind === "Theme")
			.map(({ text, value }) => [text, value]),
		[
			["window.Shopify.theme.schema_name", "Focal"],
			["window.Shopify.theme.theme_store_id", "714"],
		],
	);
});

test("a Shopify theme without a Theme Store id isn't custom by that alone", () => {
	assert.deepEqual(
		shopify("https://hinatalife.com/", {
			schema_name: "Dawn",
			schema_version: "15.4.1",
		}).theme,
		{ name: "Dawn", version: "15.4.1" },
	);
	assert.deepEqual(
		shopify("https://kyliecosmetics.com/", {
			schema_name: "Kyliecosmetics",
			schema_version: "f5c459e",
		}).theme,
		{ name: "Kyliecosmetics", custom: true },
	);
	assert.ok(!("theme" in shopify("https://a.dev/", {})));
});

test("the theme is kept over several looks, the one with a parent first", () => {
	const early = wordpress("https://a.dev/", ["/wp-content/themes/neve/a.js"]);
	const late = wordpress(
		"https://a.dev/",
		[],
		"wp-theme-neve wp-child-theme-neve-child",
	);
	const both = { name: "neve-child", parent: "Neve" };
	const themeOf = (...looks) =>
		merge(
			looks.map((one) => [one]),
			technologies,
			categories,
		)[0].theme;
	assert.deepEqual(themeOf(early, late), both);
	assert.deepEqual(themeOf(late, early), both);
	assert.deepEqual(themeOf(early), { name: "Neve" });
});

test("the theme reads as text in the popup and in Markdown", () => {
	const tech = {
		name: "WordPress",
		category: "CMS",
		website: "https://wordpress.org",
		version: "6.9",
		theme: { name: "wordstream", parent: "Divi", custom: true },
	};
	assert.deepEqual(themeLines(tech), [
		"Custom theme: wordstream",
		"Parent theme: Divi",
	]);
	assert.deepEqual(themeLines({}), []);
	assert.ok(
		markdown("a.dev", [tech]).endsWith(
			"- CMS: [WordPress](https://wordpress.org) 6.9 (Custom theme: wordstream, Parent theme: Divi)",
		),
	);
});

test("the known themes are looked up in lower case", () => {
	assert.equal(Object.keys(wordpressThemes).length, 50);
	for (const name of [...Object.keys(wordpressThemes), ...shopifyThemes])
		assert.equal(name, name.toLowerCase());
});
