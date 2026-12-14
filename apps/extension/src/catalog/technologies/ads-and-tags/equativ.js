export default {
	id: "equativ",
	name: "Equativ",
	website: "https://www.equativ.com",
	category: "Ads & tags",
	// once Smart AdServer, whose name its tag still sets
	signals: [
		{
			resource:
				/\/\/ced(?:-ns)?\.sascdn\.com\/(?:tag\/\d+|diff\/js)\/smart\.js/,
		},
		{ js: "SmartAdServer" },
	],
};
