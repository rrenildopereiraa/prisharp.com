export default {
	id: "admicro",
	name: "Admicro",
	website: "https://admicro.vn",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/[\w.]*admicro\.vn\/(?:cms|core)\// },
		{ js: "admicroAD.unit" },
	],
};
