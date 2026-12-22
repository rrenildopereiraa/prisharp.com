import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("A/B testing tools, from their snippets", () => {
	finds([
		{
			name: "Optimizely",
			page: { resources: ["https://cdn.optimizely.com/js/26942930964.js"] },
		},
		{ name: "Optimizely", page: { js: { "optimizely.initialized": true } } },
		{ name: "VWO", page: { js: { _vwo_acc_id: "1271785" } } },
		{
			name: "VWO",
			page: {
				resources: ["https://dev.visualwebsiteoptimizer.com/j.php?a=1271785"],
			},
		},
		{
			name: "GrowthBook",
			version: "2.2.0",
			page: { js: { "_growthbook.version": "2.2.0" } },
		},
		{
			name: "GrowthBook",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/@growthbook/growthbook/dist/bundles/auto.min.js",
				],
			},
		},
	]);
	// the images of Optimizely's content platform are not its A/B testing
	const resources = ["https://images3.cmp.optimizely.com/Zz03NDNh"];
	assert.ok(
		!names(detect(page({ resources }), technologies)).includes("Optimizely"),
	);
});

test("LaunchDarkly, from where its client reads a visitor's flags", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://app.launchdarkly.com/sdk/evalx/691f98ebed094f09c14ffbeb/contexts/eyJraW5k",
				],
			},
		},
		{
			name: "LaunchDarkly",
			page: {
				resources: [
					"https://clientstream.launchdarkly.com/eval/691f98ebed094f09c14ffbeb/eyJraW5k",
				],
			},
		},
	]);
	// its docs and marketing site are not its client
	const found = names(
		detect(
			page({ resources: ["https://launchdarkly.com/docs/sdk/client-side"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Kameleoon, from its engine and the API it sets", () => {
	finds([
		{
			name: "Kameleoon",
			page: { resources: ["https://otv7gal6z6.kameleoon.io/engine.js"] },
		},
		{ name: "Kameleoon", page: { js: { "Kameleoon.API.Core": true } } },
	]);
	// a page that only links to its site, or names a global alike
	const found = names(
		detect(
			page({
				resources: ["https://www.kameleoon.com/en/blog"],
				js: { kameleoonQueue: true },
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Kameleoon"));
});

// bolt.new bundles the SDK, and its page lists too many requests for the
// browser to keep the one to LaunchDarkly
test("LaunchDarkly from its SDK's error names in a site's code", () => {
	finds([
		{
			name: "LaunchDarkly",
			page: {
				script: scripts(
					"Mt=e(`LaunchDarklyUnexpectedResponseError`),Nt=e(`LaunchDarklyInvalidEnvironmentIdError`),Lt=e(`LaunchDarklyInvalidUserError`)",
				),
			},
		},
	]);
	const found = names(
		detect(
			page({ script: scripts('const blog="LaunchDarkly feature flags"') }),
			technologies,
		),
	);
	assert.ok(!found.includes("LaunchDarkly"));
});

test("Unleash, from where its frontend SDK reads a visitor's flags", () => {
	finds([
		{
			name: "Unleash",
			page: {
				resources: [
					"https://eu.app.unleash-hosted.com/eukk0056/api/frontend/?sessionId=1",
				],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: ["https://unleash.artsy.net/api/frontend?sessionId=8e8d6d"],
			},
		},
		{
			name: "Unleash",
			page: {
				resources: [
					"https://www.telia.se/.api/sitewide-unleash-edge/api/proxy?sessionId=1",
				],
			},
		},
	]);
	// a picture and a page with the word in their names, and Unleash's own site
	const found = names(
		detect(
			page({
				resources: [
					"https://media.example.com/i/Arcana-Unleashed-Banner-Desktop.jpg",
					"https://www.hellowork.com/fr-fr/unleash/hw_web_classic_serp_migration/b80e8e88",
					"https://www.getunleash.io/apple-touch-icon.png",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Unleash"));
});

// getepic.com and nfl.com load its SDK, which sets `window.flagsmith`
test("Flagsmith from the global its SDK registers", () => {
	finds([{ name: "Flagsmith", page: { js: { "flagsmith.getFlags": true } } }]);
	// a site's own setting that only names it
	const found = names(
		detect(
			page({ js: { flagsmithHost: "https://flagsmith.example.com" } }),
			technologies,
		),
	);
	assert.ok(!found.includes("Flagsmith"));
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Convert",
			page: {
				resources: [
					"https://cdn-4.convertexperiments.com/js/1004798-10047264.js",
				],
			},
		},
		{
			name: "Insider",
			page: {
				resources: ["https://alodokter.api.useinsider.com/ins.js?id=10005708"],
			},
		},
		{
			name: "Zoho PageSense",
			page: {
				resources: [
					"https://cdn-in.pagesense.io/js/7nbagtjv/a63a3daff87f4d33b6cffbe7a949ff5f.js",
				],
			},
		},
	]);
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Varioqub",
			page: { resources: ["https://abt.s3.yandex.net/expjs/latest/exp.js"] },
		},
		{
			name: "Monetate",
			page: {
				resources: [
					"https://se.monetate.net/js/2/a-24f48522/p/adidas.us/custom.js",
				],
			},
		},
	]);
});

test("Statsig from its client, but not the one inside Affirm's widget", () => {
	const statsig = (overrides) =>
		names(detect(page(overrides), technologies)).includes("Statsig");
	const key = "__STATSIG__.firstInstance._sdkKey";
	assert.ok(
		statsig({
			js: {
				__STATSIG__: true,
				[key]: "client-P1rPx0qCePYh8uvPAHpIxoJ3PTiKIbrto2nhpxbj4hC",
			},
		}),
	);
	// razer.com, before the widget has started its client
	assert.ok(
		!statsig({
			js: { __STATSIG__: true },
			resources: ["https://cdn1.affirm.com/js/v2/affirm.js"],
		}),
	);
	// eufy.com, where the widget's file is not among the page's resources
	assert.ok(
		!statsig({
			js: {
				__STATSIG__: true,
				[key]: "client-BLeunOm46BdfZXjMSze5uyovKdEpzUhn7N21W2D4jiC",
			},
		}),
	);
});
