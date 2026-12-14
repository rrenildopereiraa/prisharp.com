export default {
	id: "segment",
	name: "Segment",
	website: "https://segment.com",
	category: "Analytics",
	// analytics.js, and the settings it fetches for its source
	signals: [
		{
			resource: /\/\/cdn\.segment\.com\/(?:analytics\.js\/v1|v1\/projects)\//,
		},
		// the chunks of its own build of analytics.js, also when a site serves it
		// from its own domain. Not `__SEGMENT_INSPECTOR__` or
		// `analytics.addIntegrationMiddleware`: Customer.io's copy of
		// analytics.js sets those too
		{ js: "webpackChunk_segment_analytics_next" },
		{ resource: /\/\/cdn\.segment\.com\/analytics-next\/bundles\// },
	],
};
