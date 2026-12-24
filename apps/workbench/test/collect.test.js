// The collector runs inside a page, so it's tested in a real browser.

import assert from "node:assert/strict";
import { chromium } from "playwright";
import { test } from "vite-plus/test";
import { collect } from "extension/collect";
import { probes } from "extension/detect";
import { technologies } from "extension/technologies";

test("a mark left on an element shows with the element's tag and nothing more", async () => {
	const browser = await chromium.launch();
	try {
		const page = await browser.newPage();
		await page.setContent("<head></head><body><p>Hello</p></body>");
		await page.evaluate(() => {
			document.head.__reactFiber$abc = {};
		});
		const { where } = await page.evaluate(collect, probes(technologies));
		const { match, after } = where.domKey["__reactFiber$"];
		assert.equal(match + after, "__reactFiber$abc on <head>");
	} finally {
		await browser.close();
	}
}, 30_000);
