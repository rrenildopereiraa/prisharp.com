export default {
	id: "sirdata",
	name: "Sirdata",
	website: "https://www.sirdata.io",
	category: "Cookie consent",
	// ABconsent, its consent banner
	signals: [
		{ resource: /\/\/(?:cache|choices)\.consentframework\.com\/js\/pa\// },
		{ js: "Sddan.cmp" },
	],
};
