export default {
	id: "altmetric",
	name: "Altmetric",
	website: "https://www.altmetric.com",
	category: "UI widget",
	// its badges, which show the attention a paper gets
	signals: [
		{ resource: /\/\/embed\.altmetric\.com\// },
		{ js: "_altmetric.api_uri" },
	],
};
