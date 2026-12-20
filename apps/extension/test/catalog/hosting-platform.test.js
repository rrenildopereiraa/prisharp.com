import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

test("GoDaddy, from its site builder's tag and CDN", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(
		found({
			meta: {
				generator: "Starfield Technologies; Go Daddy Website Builder 8.0.0000",
			},
		}),
		["GoDaddy"],
	);
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com/isteam/ip/abc/logo.png"] }),
		["GoDaddy"],
	);
	// a wsimg path on someone else's host is not GoDaddy's CDN
	assert.deepEqual(
		found({ resources: ["https://img1.wsimg.com.example.com/a.png"] }),
		[],
	);
});

test("GitHub Pages shows for the sites GitHub hosts, not github.com", () => {
	const headers = { server: "GitHub.com" };
	const found = (url) => names(detect(page({ url, headers }), technologies));
	assert.deepEqual(found("https://pages.github.io/docs/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://mantine.dev/"), ["GitHub Pages"]);
	assert.deepEqual(found("https://github.com/"), []);
	assert.deepEqual(found("https://gist.github.com/x"), []);
});

test("hosts, from the headers they send", () => {
	for (const { headers, name } of [
		{ headers: { via: "1.1 vegur" }, name: "Heroku" },
		{ headers: { via: "2.0 heroku-router" }, name: "Heroku" },
		{ headers: { via: "1.1 spaces-router (616cf2ff3f21)" }, name: "Heroku" },
		{ headers: { "x-deno-trace-id": "0953fe7b" }, name: "Deno Deploy" },
		{ headers: { "x-platform-router": "lwdpat4ar5ou" }, name: "Platform.sh" },
		{ headers: { "x-kinsta-cache": "HIT" }, name: "Kinsta" },
		{ headers: { "x-railway-edge": "ord1" }, name: "Railway" },
	]) {
		const found = names(detect(page({ headers }), technologies));
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("WP Engine, Pantheon and Plesk, from the headers they send", () => {
	const found = (headers) => names(detect(page({ headers }), technologies));
	// as amnesty.org, wpengine.com, aclu.org, bdsps.org and plesk.com send them
	assert.deepEqual(found({ "x-powered-by": "WP Engine" }), ["WP Engine"]);
	assert.deepEqual(found({ "x-powered-by": "WP Engine Headless Platform" }), [
		"WP Engine",
	]);
	assert.deepEqual(
		found({ "x-pantheon-styx-hostname": "styx-us-a-766cdc7884-ftl7d" }),
		["Pantheon"],
	);
	assert.deepEqual(found({ "x-powered-by-plesk": "PleskWin" }), ["Plesk"]);
	assert.deepEqual(found({ "x-powered-by": "PHP/8.3.38\nPleskLin" }), [
		"PHP 8.3.38",
		"Plesk",
	]);
	// the words alone, elsewhere, are none of them
	assert.deepEqual(found({ "x-powered-by": "Not WP Engine" }), []);
	assert.deepEqual(found({ "x-powered-by": "MyPleskLinux" }), []);
	assert.deepEqual(found({ "x-styx-req-id": "eaae4131" }), []);
});
