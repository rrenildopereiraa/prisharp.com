// The toolbar icon, for every tab: the number of technologies on the page,
// worked out here, in the browser, the same way the popup does it. Nothing is
// sent anywhere. Prisharp holds access to every site for this, so the count
// is there before anyone clicks.
//
// A page it can't read, such as the Chrome Web Store, gets a red cross and no
// popup. A blank tab, a new tab or one of the browser's own pages gets
// nothing: the browser doesn't show Prisharp their address, and there is
// nothing on them to read.

import { collect } from "../page/collect.js";
import { detect, probes } from "../engine/detect.js";
import { categories, technologies } from "../catalog/catalog.js";
import {
	POPUP,
	blocked,
	forget,
	idle,
	loading,
	repaint,
	show,
} from "./badge.js";

/** Whether a tab holds a page Prisharp can try to read. */
const readable = (url) => /^https?:/.test(url ?? "");

/** Reads a tab the way the popup does and puts the count on its icon. */
async function count(tab) {
	if (!tab?.id) return;
	if (!readable(tab.url)) {
		await idle(tab.id).catch(() => {});
		return;
	}
	let page;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: collect,
			args: [probes(technologies)],
		});
		page = result.result;
	} catch {
		page = null;
	}
	// the tab may have moved on while the page was read
	const now = await chrome.tabs.get(tab.id).catch(() => null);
	if (now?.url !== tab.url) return;
	if (!page) {
		await blocked(tab.id).catch(() => {});
		return;
	}
	await show(tab.id, detect(page, technologies, categories).length).catch(
		() => {},
	);
}

const countAll = async () => {
	for (const tab of await chrome.tabs.query({})) void count(tab);
};

chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
	if (change.status === "loading") {
		// while it loads, the popup reads the page itself
		void loading(tabId, readable(tab.url) ? POPUP : "").catch(() => {});
	}
	if (change.status === "complete") void count(tab);
});

chrome.tabs.onRemoved?.addListener((tabId) => void forget(tabId));

// Firefox runs this as a page, which sees its theme turn light or dark; in
// Chrome, background.js hears it from the offscreen page.
globalThis
	.matchMedia?.("(prefers-color-scheme: dark)")
	.addEventListener("change", () => void repaint());

// The tabs already open loaded before Prisharp was there to see them, or
// before the browser started it again.
chrome.runtime.onInstalled.addListener(() => void countAll());
chrome.runtime.onStartup?.addListener(() => void countAll());
