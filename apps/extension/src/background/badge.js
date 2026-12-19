// What the toolbar icon shows for a tab, shared by the popup and the
// background, which keeps it up to date (see count.js): how many technologies
// the page uses in a circle in the upper right of the mark, a red cross when the
// page can't be read, or the mark alone. The circle is drawn into the icon (see
// icon.js).
//
// Each tab's tag is kept for the session, so the icons can be drawn again when
// the browser turns light or dark.

import { icon } from "./icon.js";

/** The popup the icon opens, as the manifest names it. */
export const POPUP = "src/popup/popup.html";

/** What the tag says: nothing when nothing was found. */
export const badge = (count) =>
	count === 0 ? "" : count > 99 ? "99+" : String(count);

/** The tag on a page Prisharp can't read, drawn as a red cross. */
export const CROSS = "x";

const DARK = "(prefers-color-scheme: dark)";
const key = (tabId) => `tag:${tabId}`;

/** Whether the toolbar is dark: as the background last saw it, or as here. */
export async function dark() {
	const { dark } = (await chrome.storage?.session?.get("dark")) ?? {};
	return dark ?? globalThis.matchMedia?.(DARK).matches ?? false;
}

/** Draws a tab's icon with a tag, or with none for "". */
export async function tag(tabId, label) {
	const imageData = await icon(label, (await dark()) ? "dark" : "light");
	if (imageData) {
		await chrome.action.setBadgeText({ tabId, text: "" });
		await chrome.action.setIcon({ tabId, imageData });
		return;
	}
	// a browser that can't draw it gets the plain badge
	await chrome.action.setBadgeBackgroundColor({
		tabId,
		color: label === CROSS ? "#e5484d" : "#2b44ff",
	});
	await chrome.action.setBadgeText({
		tabId,
		text: label === CROSS ? "×" : label,
	});
}

async function paint(tabId, label, popup) {
	await chrome.action.setPopup?.({ tabId, popup });
	await chrome.storage?.session?.set({ [key(tabId)]: label });
	await tag(tabId, label);
}

/** Puts the count on a tab's icon, which opens the popup. */
export const show = (tabId, count) => paint(tabId, badge(count), POPUP);

/** A page that can't be read: a red cross, and no popup to open. */
export const blocked = (tabId) => paint(tabId, CROSS, "");

/** A blank tab or the browser's own page: the mark alone, and no popup. */
export const idle = (tabId) => paint(tabId, "", "");

/** A page still loading: the mark alone until it's read. */
export const loading = (tabId, popup) => paint(tabId, "", popup);

/** Draws every tab's icon again, after the toolbar turns light or dark. */
export async function repaint() {
	const saved = (await chrome.storage?.session?.get(null)) ?? {};
	for (const [name, label] of Object.entries(saved)) {
		if (!name.startsWith("tag:")) continue;
		const tabId = Number(name.slice(4));
		await tag(tabId, label).catch(() =>
			chrome.storage.session.remove(name).catch(() => {}),
		);
	}
}

/** Forgets a closed tab's tag. */
export const forget = (tabId) =>
	chrome.storage?.session?.remove(key(tabId)).catch(() => {});
