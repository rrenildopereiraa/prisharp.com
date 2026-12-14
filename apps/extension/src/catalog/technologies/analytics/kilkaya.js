export default {
	id: "kilkaya",
	name: "Kilkaya",
	website: "https://kilkaya.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/cl\.k5a\.io\/\w+\.module\.js/ },
		{ js: "kilkaya.cfg" },
	],
};
