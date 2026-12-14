export default {
	id: "yahoo-connectid",
	name: "Yahoo ConnectID",
	website: "https://www.advertising.yahooinc.com",
	category: "Ads & tags",
	icon: "yahoo-ads",
	signals: [
		{
			resource: /\/\/connectid\.analytics\.yahoo\.com\/connectId(?:-gpt)?\.js/,
		},
		{ js: "connectId.getIds" },
	],
};
