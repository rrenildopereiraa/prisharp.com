/** What each permission in the manifest is for. A test keeps this whole. */
export const USES: Record<string, string> = {
	activeTab: "Read the tab you're on when you click the icon.",
	scripting: "Run Prisharp's reader in each page you open.",
	storage:
		"Keep each tab's count, and what was found there, while the browser is open.",
	offscreen: "Match the toolbar icon to light or dark mode. Reads nothing.",
};
