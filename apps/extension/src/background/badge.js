// What the toolbar icon shows for a tab, shared by the popup and the
// background, which keeps it up to date (see count.js): how many technologies
// the page uses, a red cross when the page can't be read, or nothing.

/** The popup the icon opens, as the manifest names it. */
export const POPUP = "src/popup/popup.html";

/** What the badge says: nothing when nothing was found. */
export const badge = (count) =>
	count === 0 ? "" : count > 99 ? "99+" : String(count);

/** The badge on a page Prisharp can't read. */
export const CROSS = "×";

// The mark's own accent from prisharp.com, so the badge reads as Prisharp's,
// and a red for the cross.
const BACKGROUND = "#2b44ff";
const RED = "#e5484d";
const TEXT = "#ffffff";

async function paint(tabId, text, color, popup) {
	await chrome.action.setPopup?.({ tabId, popup });
	await chrome.action.setBadgeBackgroundColor({ tabId, color });
	await chrome.action.setBadgeTextColor?.({ tabId, color: TEXT });
	await chrome.action.setBadgeText({ tabId, text });
}

/** Puts the count on a tab's icon, which opens the popup. */
export const show = (tabId, count) =>
	paint(tabId, badge(count), BACKGROUND, POPUP);

/** A page that can't be read: a red cross, and no popup to open. */
export const blocked = (tabId) => paint(tabId, CROSS, RED, "");

/** A blank tab or the browser's own page: no badge and no popup. */
export const idle = (tabId) => paint(tabId, "", BACKGROUND, "");
