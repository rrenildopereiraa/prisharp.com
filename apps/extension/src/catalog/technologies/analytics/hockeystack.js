export default {
	id: "hockeystack",
	name: "HockeyStack",
	website: "https://www.hockeystack.com",
	category: "Analytics",
	signals: [
		{
			resource:
				/\/hockeystack@[\w.]+\/hockeystack\.min\.js|\/\/cdn\.hockeystack\.com\//,
		},
		{ js: "HockeyStack.trackSession" },
	],
};
