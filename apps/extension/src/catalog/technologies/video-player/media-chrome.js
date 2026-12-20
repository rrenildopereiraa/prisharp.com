export default {
	id: "media-chrome",
	name: "Media Chrome",
	website: "https://www.media-chrome.org",
	npm: "media-chrome",
	category: "Video player",
	signals: [
		// the settings it keeps in localStorage, by the names it gives them:
		// words in a script, so half the evidence
		{
			script: /["'`]media-chrome-pref-(?:muted|volume|subtitles-lang)["'`]/,
			label: "its stored settings in its code",
			weight: 50,
		},
		// its element, and the package on a public CDN
		{ dom: "media-controller" },
		{ resource: /\/media-chrome@\d/ },
	],
};
