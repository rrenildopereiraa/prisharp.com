export default {
	id: "mediawiki",
	name: "MediaWiki",
	website: "https://www.mediawiki.org",
	category: "CMS",
	icon: "mediawiki",
	signals: [
		{ meta: ["generator", /^MediaWiki ([\d.]+)/] },
		{ js: "mw.config" },
	],
};
