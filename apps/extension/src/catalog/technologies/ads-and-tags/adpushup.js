export default {
	id: "adpushup",
	name: "AdPushup",
	website: "https://www.adpushup.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/cdn\.adpushup\.com\/\d+\/adpushup\.js/ },
		{ js: "adpushup.que" },
	],
};
