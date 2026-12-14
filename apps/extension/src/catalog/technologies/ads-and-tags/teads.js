export default {
	id: "teads",
	name: "Teads",
	website: "https://www.teads.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/a\.teads\.tv\/(?:page\/\d+\/tag|analytics\/tag\.js)/ },
		{ resource: /\/\/p\.teads\.tv\/teads-fellow\.js/ },
		{ js: "teads.pubsub" },
	],
};
