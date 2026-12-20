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
import { detect, merge, probes } from "../engine/detect.js";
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
import { drop, recall, remember } from "./looks.js";

/** How long after a page loads it is read a second time. */
export const LATER = 5000;

/** The second read waiting for each tab, by tab id. */
const timers = new Map();

/** Calls off a tab's second read, as when it loads another page or closes. */
const stop = (tabId) => {
	clearTimeout(timers.get(tabId));
	timers.delete(tabId);
};

/** Whether a tab holds a page Prisharp can try to read. */
const readable = (url) => /^https?:/.test(url ?? "");

/** Reads a tab's page, or `null` when the browser keeps Prisharp out. */
async function look(tab) {
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: collect,
			args: [probes(technologies)],
		});
		return result.result;
	} catch {
		return null;
	}
}

/** Reads a tab the way the popup does and puts the count on its icon. */
async function count(tab, again = true) {
	if (!tab?.id) return;
	if (!readable(tab.url)) {
		await idle(tab.id).catch(() => {});
		return;
	}
	const page = await look(tab);
	// the tab may have moved on while the page was read
	const now = await chrome.tabs.get(tab.id).catch(() => null);
	if (now?.url !== tab.url) return;
	if (!page) {
		await blocked(tab.id).catch(() => {});
		return;
	}
	const found = merge(
		[await recall(tab.id, tab.url), detect(page, technologies, categories)],
		technologies,
		categories,
	);
	await remember(tab.id, tab.url, found);
	await show(tab.id, found.length).catch(() => {});
	// much of a page arrives after it loads: read it once more
	if (again) {
		stop(tab.id);
		const timer = setTimeout(() => {
			timers.delete(tab.id);
			void count(tab, false).catch(() => {});
		}, LATER);
		timer.unref?.();
		timers.set(tab.id, timer);
	}
}

const countAll = async () => {
	for (const tab of await chrome.tabs.query({})) void count(tab);
};

chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
	if (change.status === "loading") {
		// while it loads, the popup reads the page itself
		void loading(tabId, readable(tab.url) ? POPUP : "").catch(() => {});
		stop(tabId);
		void drop(tabId);
	}
	if (change.status === "complete") void count(tab);
});

chrome.tabs.onRemoved?.addListener((tabId) => {
	stop(tabId);
	void forget(tabId);
	void drop(tabId);
});

// Firefox runs this as a page, which sees its theme turn light or dark; in
// Chrome, background.js hears it from the offscreen page.
globalThis
	.matchMedia?.("(prefers-color-scheme: dark)")
	.addEventListener("change", () => void repaint());

// The tabs already open loaded before Prisharp was there to see them, or
// before the browser started it again.
chrome.runtime.onInstalled.addListener(() => void countAll());
chrome.runtime.onStartup?.addListener(() => void countAll());
