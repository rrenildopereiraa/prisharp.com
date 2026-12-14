export default {
	id: "pubmatic",
	name: "PubMatic",
	website: "https://pubmatic.com",
	category: "Ads & tags",
	signals: [
		// OpenWrap, its header bidding wrapper, as a site loads it
		{
			resource: /\/\/ads\.pubmatic\.com\/AdServer\/js\/pwt\/\d+\/\d+\/pwt\.js/,
		},
		{ js: "PWT.versionDetails" },
		// the ids it shares through Google Ad Manager when a site turns that on
		{ resource: /\/\/ads\.pubmatic\.com\/AdServer\/js\/google-esp\.js/ },
	],
};
