export default {
	id: "aniview",
	name: "Aniview",
	website: "https://aniview.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/(?:player|play)\.aniview\.com\/script\// },
		{ js: "aniview.storage" },
	],
};
