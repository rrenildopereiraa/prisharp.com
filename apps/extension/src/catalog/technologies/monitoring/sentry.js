export default {
	id: "sentry",
	name: "Sentry",
	website: "https://sentry.io",
	category: "Monitoring",
	signals: [
		{ js: "__SENTRY__" },
		{ resource: /browser\.sentry-cdn\.com|\.ingest\.(?:\w+\.)?sentry\.io/ },
		// what its build plugins and SDK leave on the page
		{ js: "_sentryDebugIds" },
		{ js: "SENTRY_RELEASE.id" },
		{ js: "_sentryModuleMetadata" },
		// its Loader Script, and Raven, its older SDK
		{ resource: /\/\/js\.sentry-cdn\.com\/\w+\.min\.js/ },
		{ js: "Raven.config" },
	],
};
