export default {
	id: "aditude",
	name: "Aditude",
	website: "https://www.aditude.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/(?:edge|raven-static)\.aditude\.io\// },
		{ js: "tude.refreshAdsViaDivMappings" },
	],
};
