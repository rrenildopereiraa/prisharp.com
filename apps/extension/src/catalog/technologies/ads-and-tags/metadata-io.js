export default {
	id: "metadata-io",
	name: "Metadata.io",
	website: "https://metadata.io",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/cdn\.metadata\.io\/site-(?:script|insights)\.js/ },
		{ js: "Metadata.siteScript" },
	],
};
