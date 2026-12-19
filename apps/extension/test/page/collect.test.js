// `collect` in a real page: what it reads of the page's cookies.

import assert from "node:assert/strict";
import { afterAll as after, beforeAll as before, test } from "vite-plus/test";
import { chromium } from "playwright";
import { collect } from "../../src/page/collect.js";
import { probes } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";

let browser;
let page;
before(async () => {
	browser = await chromium.launch();
	page = await browser.newPage();
	await page.route("https://example.test/", (route) =>
		route.fulfill({ contentType: "text/html", body: "<title>t</title>" }),
	);
	await page.goto("https://example.test/");
	await page.evaluate(() => {
		document.cookie = "_abck=SECRET-VALUE-1; path=/";
		document.cookie = "session=SECRET-VALUE-2; path=/";
		// a cookie with no "=" is all value and no name
		document.cookie = "SECRET-VALUE-3";
	});
});
after(async () => browser?.close());

test("collect keeps cookie names and never their values", async () => {
	const result = await page.evaluate(collect, probes(technologies));
	assert.deepEqual(result.cookies.toSorted(), ["_abck", "session"]);
	assert.ok(!JSON.stringify(result).includes("SECRET-VALUE"));
});
