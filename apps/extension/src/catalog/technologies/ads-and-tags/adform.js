export default {
	id: "adform",
	name: "Adform",
	website: "https://site.adform.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/[\w.]*adform\.net\/banners\/scripts\/st\/trackpoint/ },
		{ js: "_adftrack" },
	],
};
