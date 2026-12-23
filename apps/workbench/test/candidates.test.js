import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { technologies } from "extension/technologies";
import {
	claims,
	rank,
	registrable,
	unclaimed,
	verdict,
} from "../scripts/candidates.mjs";

// a small catalog, as the technologies' files write it
const catalog = [
	{
		id: "userflow",
		name: "Userflow",
		website: "https://www.userflow.com",
		category: "Product tours",
		signals: [{ resource: /\/\/js\.userflow\.com\// }],
	},
	{
		id: "wordpress",
		name: "WordPress",
		website: "https://wordpress.org",
		category: "CMS",
		signals: [
			{ meta: ["generator", /^WordPress ([\d.]+)/] },
			{ resource: /\/wp-content\/plugins\/woocommerce\// },
		],
	},
	{
		id: "kameleoon",
		name: "Kameleoon",
		website: "https://www.kameleoon.com",
		category: "A/B testing",
		signals: [{ js: "Kameleoon.API.Core" }],
	},
	{
		id: "nginx",
		name: "Nginx",
		website: "https://nginx.org",
		category: "Web server",
		signals: [{ header: ["server", /^nginx(?:\/([\d.]+))?/] }],
	},
];

const record = {
	host: "shop.co.uk",
	url: "https://www.shop.co.uk/",
	headers: {
		server: "nginx/1.27.0",
		"x-powered-by": "Fresh 2.1",
		"x-shopware-cache-id": "abc",
		"cache-control": "no-store",
	},
	resources: [
		"https://www.shop.co.uk/app.js",
		"https://static.shop.co.uk/logo.svg",
		"https://js.userflow.com/userflow.js",
		"https://app.userflow.com/widget.js",
		"https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js",
		"https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js",
		"https://www.shop.co.uk/wp-content/plugins/woocommerce/a.js",
		"https://www.shop.co.uk/wp-content/plugins/wp-rocket/b.js",
		"https://t.newtracker.io/t.js",
	],
	meta: { generator: "Ghost 5.8" },
	globals: {
		Kameleoon: { API: { Core: true } },
		NewTracker: true,
		require: true,
		0: true,
		onload: true,
	},
	html: '<link href="/wp-content/plugins/elementor/x.css">',
};

const pairs = (found) => found.map(({ kind, name }) => `${kind}: ${name}`);

test("a host's registered domain keeps a country's second level", () => {
	assert.equal(registrable("cdn.shop.co.uk"), "shop.co.uk");
	assert.equal(registrable("a.b.example.com"), "example.com");
	assert.equal(registrable("loja.com.br"), "loja.com.br");
	assert.equal(registrable("example.io"), "example.io");
});

test("a saved site's unclaimed names, each once", () => {
	const found = pairs(unclaimed(record, claims(catalog)));
	assert.deepEqual(found.sort(), [
		"generator: Ghost",
		"global: NewTracker",
		"header: x-powered-by: Fresh",
		"header: x-shopware-cache-id",
		"host: newtracker.io",
		"package: gsap",
		"package: swiper",
		"wordpress-plugin: elementor",
		"wordpress-plugin: wp-rocket",
	]);
});

test("what the catalog claims, the site's own hosts and its vendors' are left out", () => {
	const found = pairs(unclaimed(record, claims(catalog))).join("\n");
	// a resource a signal matches, and another host of the same vendor
	assert.doesNotMatch(found, /userflow/);
	// a plugin a signal names
	assert.doesNotMatch(found, /woocommerce/);
	// a header a signal reads, and one every site sends
	assert.doesNotMatch(found, /server|cache-control/);
	// a global a signal reads, and the ones a bundler or the browser leaves
	assert.doesNotMatch(found, /Kameleoon|require|global: 0|onload/);
	assert.doesNotMatch(found, /shop\.co\.uk/);
});

test("plugins and Shopify apps are listed though their platform claims every file under its folder", () => {
	const platforms = [
		{
			id: "wordpress",
			signals: [{ resource: /\/wp-(content|includes)\// }],
		},
		{ id: "shopify", signals: [{ resource: /cdn\.shopify\.com/ }] },
		{
			id: "woocommerce",
			signals: [{ resource: /\/wp-content\/plugins\/woocommerce\// }],
		},
		{
			id: "judgeme",
			signals: [{ resource: /cdn\.shopify\.com\/extensions\/[^/]+\/judgeme-/ }],
		},
	];
	const app = (name) =>
		`https://cdn.shopify.com/extensions/01a288eb-e5e9-7299-8173-ba81f3673d83/${name}/assets/loader.js`;
	const site = {
		host: "shop.com",
		url: "https://shop.com/",
		resources: [
			"https://shop.com/wp-content/plugins/woocommerce/a.js",
			"https://shop.com/wp-content/plugins/wordfence/b.js",
			app("judgeme-907"),
			app("size-chart-12"),
			app(`form-builder-382-${"d55ab078".repeat(8)}`),
			"https://cdn.shopify.com/s/files/1/a.js",
		],
		html: '<link href="/wp-content/plugins/tablepress/x.css">',
	};
	const found = unclaimed(site, claims(platforms));
	assert.deepEqual(pairs(found).sort(), [
		"shopify-app: form-builder",
		"shopify-app: size-chart",
		"wordpress-plugin: tablepress",
		"wordpress-plugin: wordfence",
	]);
	// always seen with its platform, and still a candidate of its own
	const sites = Array.from({ length: 20 }, (_, index) => ({
		host: `site${index}.com`,
		found: index < 4 ? found : [],
		ids: index < 4 ? ["wordpress", "shopify"] : [],
	}));
	assert.ok(rank(sites).every((row) => row.with === undefined));
});

test("a plugin the catalog finds from one of its files is left out, whichever others load", () => {
	const wpbakery = technologies.find((tech) => tech.id === "wpbakery");
	const wordpress = technologies.find((tech) => tech.id === "wordpress");
	const folder = "https://js_composer.com/wp-content/plugins/js_composer";
	const site = (resources, html = "") =>
		pairs(
			unclaimed(
				{ host: "a.com", url: "https://a.com/", resources, html },
				claims([wordpress, wpbakery]),
			),
		).filter((name) => name.startsWith("wordpress-plugin"));
	const own = `${folder}/assets/css/js_composer.min.css?ver=8.1`;
	const shared = `${folder}/assets/lib/flexslider/flexslider.min.js`;
	assert.deepEqual(site([shared, own]), []);
	assert.deepEqual(site([shared], `<link href="${own}">`), []);
	assert.deepEqual(site([shared]), ["wordpress-plugin: js_composer"]);
});

test("a shared domain is named by its host, and consent and helper globals are left out", () => {
	const site = {
		host: "news.com",
		url: "https://news.com/",
		resources: [
			"https://d2abc.cloudfront.net/tag.js",
			"https://maps.googleapis.com/maps/api/js",
		],
		globals: {
			__tcfapi: true,
			__gpp_stub: true,
			_slicedToArray: true,
			$jscomp$lookupPolyfilledValue: true,
			DOMPurify: true,
		},
	};
	assert.deepEqual(pairs(unclaimed(site, claims(catalog))).sort(), [
		"global: DOMPurify",
		"host: d2abc.cloudfront.net",
		"host: maps.googleapis.com",
	]);
});

test("candidates are counted across sites and those on one site left out", () => {
	const perSite = [
		{ host: "a.com", found: [{ kind: "host", name: "x.io", example: "1" }] },
		{
			host: "b.com",
			found: [
				{ kind: "host", name: "x.io", example: "2" },
				{ kind: "global", name: "Once", example: "3" },
			],
		},
	];
	const rows = rank(perSite);
	assert.equal(rows.length, 1);
	assert.equal(rows[0].name, "x.io");
	assert.deepEqual(rows[0].sites, ["a.com", "b.com"]);
	assert.equal(rows[0].examples.length, 2);
});

test("a candidate that always comes with a rare technology is given as its own", () => {
	const perSite = Array.from({ length: 100 }, (_, index) => ({
		host: `site${index}.com`,
		found:
			index < 5
				? [
						{ kind: "global", name: "OptanonWrapper", example: "" },
						{ kind: "host", name: "new.io", example: "" },
					]
				: [],
		// OneTrust on 5 sites in 100, React on half of them
		ids: [
			...(index < 5 ? ["onetrust"] : []),
			...(index % 2 === 0 ? ["react"] : []),
		],
	}));
	perSite[1].found.pop();
	perSite[3].found.pop();
	perSite[10].found.push({ kind: "host", name: "new.io", example: "" });
	perSite[12].found.push({ kind: "host", name: "new.io", example: "" });
	const rows = rank(perSite);
	assert.equal(
		rows.find((row) => row.name === "OptanonWrapper").with,
		"onetrust",
	);
	// with React on all four of its sites, which chance alone would explain
	assert.equal(rows.find((row) => row.name === "new.io").with, undefined);
});

test("a candidate mostly with a technology, many times its usual share, is given as its own", () => {
	// an ad tag on 10 sites in 100, and a global on 10, 7 of them the same
	const perSite = Array.from({ length: 100 }, (_, index) => ({
		host: `site${index}.com`,
		found:
			index >= 3 && index < 13
				? [{ kind: "global", name: "ggeac", example: "" }]
				: [],
		ids: index < 10 ? ["google-publisher-tag"] : [],
	}));
	const [row] = rank(perSite);
	assert.equal(row.with, "google-publisher-tag");
	// with it on 6 of 10 sites, under the 65% asked for, it stays a candidate
	perSite[9].ids = [];
	assert.equal(rank(perSite)[0].with, undefined);
});

test("a global the browser has on most pages is left out", () => {
	const perSite = Array.from({ length: 20 }, (_, index) => ({
		host: `site${index}.com`,
		found: [{ kind: "global", name: "CookieStore", example: "" }],
	}));
	assert.equal(rank(perSite).length, 0);
});

const tracker = {
	id: "newtracker",
	name: "NewTracker",
	website: "https://www.newtracker.io",
	category: "Analytics",
	signals: [{ resource: /\/\/t\.newtracker\.io\// }, { html: /NewTracker/ }],
};
const [resource, text] = tracker.signals;
const hit = (host, signals, urls = []) => ({
	host,
	signals,
	urls,
	resources: urls,
});

test("a technology found from its own files on two other sites passes", () => {
	const result = verdict(
		tracker,
		[
			hit("a.com", [resource], ["https://t.newtracker.io/t.js"]),
			hit("b.com", [resource], ["https://t.newtracker.io/t.js"]),
		],
		catalog,
	);
	assert.equal(result.pass, true, result.problems.join("; "));
	assert.equal(result.confirmed, 2);
});

test("its own website doesn't count toward the two sites", () => {
	const result = verdict(
		tracker,
		[
			hit("newtracker.io", [resource], ["https://t.newtracker.io/t.js"]),
			hit("a.com", [resource], ["https://t.newtracker.io/t.js"]),
		],
		catalog,
	);
	assert.equal(result.pass, false);
	assert.match(result.problems[0], /found on 1 site other than its own/);
});

test("a site where only a word in the page's text matched is sent to a live check", () => {
	const result = verdict(
		tracker,
		[
			hit("a.com", [resource], ["https://t.newtracker.io/t.js"]),
			hit("b.com", [resource], ["https://t.newtracker.io/t.js"]),
			hit("c.com", [text]),
		],
		catalog,
	);
	assert.equal(result.pass, false);
	assert.deepEqual(result.unconfirmed, ["c.com"]);
	assert.match(result.problems.join(), /check it live/);
});

test("a match in a page's text counts when the site loads the vendor's files", () => {
	const result = verdict(
		tracker,
		[
			{
				...hit("a.com", [text]),
				resources: ["https://cdn.newtracker.io/x.js"],
			},
			{
				...hit("b.com", [text]),
				resources: ["https://cdn.newtracker.io/x.js"],
			},
		],
		catalog,
	);
	assert.equal(result.pass, true, result.problems.join("; "));
});

test("a file another technology already claims fails the check", () => {
	const loose = {
		id: "userflow-tours",
		name: "Userflow Tours",
		website: "https://tours.example",
		category: "Product tours",
		signals: [{ resource: /userflow\.js/ }],
	};
	const url = "https://js.userflow.com/userflow.js";
	const result = verdict(
		loose,
		[hit("a.com", loose.signals, [url]), hit("b.com", loose.signals, [url])],
		catalog,
	);
	assert.equal(result.pass, false);
	assert.match(
		result.problems.join(),
		/another technology already claims: Userflow/,
	);
});

test("a WordPress plugin's file isn't an overlap with WordPress, which it implies", () => {
	const plugin = {
		id: "woo-extra",
		name: "Woo Extra",
		website: "https://wooextra.example",
		category: "WordPress plugin",
		implies: ["wordpress"],
		signals: [{ resource: /\/wp-content\/plugins\/woocommerce\// }],
	};
	const url = "https://a.com/wp-content/plugins/woocommerce/a.js";
	const result = verdict(
		plugin,
		[hit("a.com", plugin.signals, [url]), hit("b.com", plugin.signals, [url])],
		catalog,
	);
	assert.equal(result.overlaps.length, 0);
});

test("a tool's own file that a site serves from its CMS's folders isn't an overlap", () => {
	const consent = {
		id: "consentco",
		name: "ConsentCo",
		website: "https://consentco.example",
		category: "Cookie consent",
		signals: [{ resource: /otSDKStub\.js/ }],
	};
	// WordPress's signal claims every file under /wp-content/
	const cms = [{ ...catalog[1], signals: [{ resource: /\/wp-content\// }] }];
	const url = "https://a.com/wp-content/themes/a/otSDKStub.js";
	const result = verdict(
		consent,
		[
			hit("a.com", consent.signals, [url]),
			hit("b.com", consent.signals, [url]),
		],
		cms,
	);
	assert.equal(result.overlaps.length, 0);
	assert.equal(result.pass, true, result.problems.join("; "));
});

test("a generator keeps a digit that is part of its name", () => {
	const typo3 = { ...record, meta: { generator: "TYPO3 CMS" } };
	assert.match(
		pairs(unclaimed(typo3, claims(catalog))).join("\n"),
		/generator: TYPO3 CMS/,
	);
	const ghost = { ...record, meta: { generator: "Ghost v5.8" } };
	assert.match(
		pairs(unclaimed(ghost, claims(catalog))).join("\n"),
		/generator: Ghost$/m,
	);
});
