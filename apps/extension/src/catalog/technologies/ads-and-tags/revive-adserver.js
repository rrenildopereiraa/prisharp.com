export default {
	id: "revive-adserver",
	name: "Revive Adserver",
	website: "https://www.revive-adserver.com",
	category: "Ads & tags",
	signals: [
		{ js: "reviveAsync" },
		// its async tag, named for the site's own copy of Revive
		{ dom: "ins[data-revive-zoneid]" },
	],
};
