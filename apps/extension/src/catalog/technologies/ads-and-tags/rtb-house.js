export default {
	id: "rtb-house",
	name: "RTB House",
	website: "https://www.rtbhouse.com",
	category: "Ads & tags",
	signals: [
		// the tag an advertiser puts on its site
		{ resource: /\/\/tags\.creativecdn\.com\/\w+\.js/ },
		{ js: "rtbhEvents" },
		// the ids it shares through Google Ad Manager when a site turns that on
		{
			resource:
				/\/\/[\w-]+\.creativecdn\.com\/encrypted-signals\/encrypted-tag-g\.js/,
		},
	],
};
