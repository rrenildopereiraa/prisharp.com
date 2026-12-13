export default {
	id: "insider",
	name: "Insider",
	website: "https://useinsider.com",
	category: "A/B testing",
	signals: [
		{ resource: /\/\/[\w-]+\.api\.useinsider\.com\/ins\.js/ },
		{ js: "Insider.__external" },
	],
};
