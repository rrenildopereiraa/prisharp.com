export default {
	id: "algolia-insights",
	name: "Algolia Insights",
	website: "https://www.algolia.com/doc/guides/sending-events/getting-started/",
	category: "Analytics",
	brand: "algolia",
	icon: "algolia",
	signals: [
		// the name its loader stores its function under
		{ js: "AlgoliaAnalyticsObject" },
		{ resource: /\/search-insights@(\d+\.\d+\.\d+)\// },
	],
};
