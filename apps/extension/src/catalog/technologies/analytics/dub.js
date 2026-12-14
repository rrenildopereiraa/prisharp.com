export default {
	id: "dub",
	name: "Dub",
	website: "https://dub.co",
	category: "Analytics",
	// its script for conversion tracking
	signals: [
		{ resource: /\/\/www\.dubcdn\.com\/analytics\/script/ },
		{ js: "_dubAnalytics" },
	],
};
