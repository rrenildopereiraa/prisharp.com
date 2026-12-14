export default {
	id: "piano-analytics",
	name: "Piano Analytics",
	website: "https://piano.io/product/analytics",
	category: "Analytics",
	// its tag, once AT Internet's
	signals: [
		{
			resource:
				/\/\/tag\.aticdn\.net\/(?:piano-analytics\.js|[\w-]+\/smarttag\.js)/,
		},
		{ js: "pianoAnalytics.pianoAnalytics" },
		{ js: "pianoAnalytics.setConfiguration" },
		// AT Internet's own tracker
		{ js: "ATInternet.Tracker" },
		// AT Internet's older tag, still on its old address
		{ resource: /\/\/logs\d+\.xiti\.com\/hit\.xiti/ },
	],
};
