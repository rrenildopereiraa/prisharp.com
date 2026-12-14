export default {
	id: "nitro",
	name: "Nitro",
	website: "https://nitropay.com",
	category: "Ads & tags",
	// once NitroPay, whose name its tag still uses
	signals: [
		{ resource: /\/\/s\.nitropay\.com\/ads-\d+\.js/ },
		{ js: "nitroAds.createAd" },
	],
};
