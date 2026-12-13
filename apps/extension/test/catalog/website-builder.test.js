import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page, finds } from "../helpers.js";

test("OutSystems, from its runtime scripts", () => {
	const resources = [
		"https://app.example.com/MyApp/scripts/OutSystemsReactView.js?abc",
	];
	assert.deepEqual(names(detect(page({ resources }), technologies)), [
		"OutSystems",
	]);
});

test("Tilda from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Tilda",
			page: { resources: ["https://static.tildacdn.com/img/tildafavicon.ico"] },
		},
	]);
});
