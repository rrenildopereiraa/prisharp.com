export default {
	id: "adcash",
	name: "Adcash",
	website: "https://adcash.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/acscdn\.com\/script\// },
		{ js: "aclib.isSandboxed" },
	],
};
