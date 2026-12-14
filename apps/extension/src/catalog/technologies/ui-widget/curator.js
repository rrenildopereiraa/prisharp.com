export default {
	id: "curator",
	name: "Curator",
	website: "https://curator.io",
	category: "UI widget",
	signals: [
		{ resource: /\/\/cdn\.curator\.io\// },
		{ js: "Curator.Events.FEED_LOADED" },
	],
};
