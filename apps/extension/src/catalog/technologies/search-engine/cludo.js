export default {
	id: "cludo",
	name: "Cludo",
	website: "https://www.cludo.com",
	category: "Search engine",
	signals: [
		{ resource: /\/\/customer\.cludo\.com\// },
		{ js: "Cludo.getPublicSettings" },
	],
};
