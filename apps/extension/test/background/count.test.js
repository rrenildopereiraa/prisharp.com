import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { POPUP, badge } from "../../src/background/badge.js";
import { firefox } from "../../scripts/firefox.mjs";
import { page } from "../helpers.js";

const manifest = JSON.parse(
	readFileSync(new URL("../../manifest.json", import.meta.url), "utf8"),
);

test("the count is always on: Prisharp holds access to every site", () => {
	assert.deepEqual(manifest.host_permissions, ["<all_urls>"]);
	assert.equal(manifest.optional_host_permissions, undefined);
	assert.ok(!manifest.permissions.includes("tabs"));
	// each tab's tag, kept so the icon can be drawn again in light or dark
	assert.ok(manifest.permissions.includes("storage"));
});

test("the badge shows the count, and nothing when none was found", () => {
	assert.equal(badge(0), "");
	assert.equal(badge(7), "7");
	assert.equal(badge(99), "99");
	assert.equal(badge(140), "99+");
});

test("Firefox keeps the count in a background script of its own", () => {
	const gecko = firefox(manifest);
	assert.deepEqual(gecko.background, {
		scripts: ["src/background/count.js"],
		type: "module",
	});
	assert.deepEqual(gecko.host_permissions, ["<all_urls>"]);
	assert.ok(!gecko.permissions.includes("offscreen"));
});

// Node can't draw the tag into the icon, so this browser gets Chrome's own
// badge, which shows the same text.
// A browser with tabs open before Prisharp was installed: two sites, the
// Chrome Web Store, which no extension may read, and a new tab, whose address
// the browser doesn't show.
test("installed, each open tab gets its count, a red cross, or nothing", async () => {
	const listeners = {};
	const on = (name) => ({
		addListener: (listener) => {
			listeners[name] = listener;
		},
	});
	const tabs = [
		{ id: 1, url: "https://example.com/" },
		{ id: 2, url: "https://example.org/" },
		{ id: 3, url: "https://chromewebstore.google.com/" },
		{ id: 4 },
	];
	const badges = {};
	const popups = {};
	globalThis.chrome = {
		runtime: { onInstalled: on("installed"), onStartup: on("startup") },
		tabs: {
			query: async () => tabs,
			get: async (id) => tabs.find((tab) => tab.id === id),
			onUpdated: on("updated"),
		},
		scripting: {
			executeScript: async ({ target }) => {
				const { url } = tabs.find((tab) => tab.id === target.tabId);
				if (url.includes("chromewebstore")) throw new Error("blocked");
				return [
					{ result: page({ url, headers: { "x-vercel-id": "iad1::abc" } }) },
				];
			},
		},
		action: {
			setPopup: async ({ tabId, popup }) => {
				popups[tabId] = popup;
			},
			setBadgeBackgroundColor: async () => {},
			setBadgeTextColor: async () => {},
			setBadgeText: async ({ tabId, text }) => {
				badges[tabId] = text;
			},
		},
	};
	try {
		await import("../../src/background/count.js");
		await listeners.installed({ reason: "install" });
		await new Promise((resolve) => setTimeout(resolve, 50));
		assert.deepEqual(badges, { 1: "1", 2: "1", 3: "×", 4: "" });
		assert.deepEqual(popups, { 1: POPUP, 2: POPUP, 3: "", 4: "" });
	} finally {
		delete globalThis.chrome;
	}
});
