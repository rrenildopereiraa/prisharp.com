export default {
	id: "configcat",
	name: "ConfigCat",
	website: "https://configcat.com",
	category: "A/B testing",
	signals: [
		{ resource: /\/configcat-js@[\w.]+\/|\/\/cdn-global\.configcat\.com\// },
	],
};
