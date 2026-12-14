export default {
	id: "xandr",
	name: "Xandr",
	website: "https://learn.microsoft.com/en-us/xandr/",
	category: "Ads & tags",
	icon: "microsoft",
	// its seller tag, AST, and its universal pixel
	signals: [
		{
			resource: /\/\/(?:acdn\.adnxs\.com|adsdk\.microsoft\.com)\/ast\/ast\.js/,
		},
		{ resource: /\/\/acdn\.adnxs\.com\/dmp\/up\/pixie\.js/ },
		{ js: "apntag.anq" },
	],
};
