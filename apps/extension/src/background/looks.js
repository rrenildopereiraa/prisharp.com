// What Prisharp has found on each tab's page so far, kept for the session, so
// a second look a few seconds after load, and the popup's own look, add to
// the first instead of replacing it. Only each technology's id, version,
// theme and evidence are kept; nothing is sent anywhere.

const key = (tabId) => `found:${tabId}`;

/** Keeps what was found on a tab's page. */
export const remember = (tabId, url, found) =>
	chrome.storage?.session
		?.set({
			[key(tabId)]: {
				url,
				found: found.map(({ id, version, theme, evidence }) => ({
					id,
					version,
					theme,
					evidence,
				})),
			},
		})
		.catch(() => {});

/** What was found on this page in this tab, or nothing for another page. */
export async function recall(tabId, url) {
	const saved = (await chrome.storage?.session?.get(key(tabId)))?.[key(tabId)];
	return saved?.url === url ? saved.found : [];
}

/** Forgets a tab's findings, when it loads another page or closes. */
export const drop = (tabId) =>
	chrome.storage?.session?.remove(key(tabId)).catch(() => {});
