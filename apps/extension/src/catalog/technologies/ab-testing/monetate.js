export default {
	id: "monetate",
	name: "Monetate",
	website: "https://monetate.com",
	category: "A/B testing",
	signals: [
		{ resource: /\/\/[\w-]+\.monetate\.net\/js\// },
		{ js: "monetateT" },
	],
};
