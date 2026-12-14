export default {
	id: "publift",
	name: "Publift",
	website: "https://www.publift.com",
	category: "Ads & tags",
	// Fuse, its ad platform
	signals: [
		{ resource: /\/\/cdn\.fuseplatform\.net\// },
		{ js: "fusetag.que" },
	],
};
