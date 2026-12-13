export default {
	id: "google-csa",
	name: "AdSense for Search",
	website: "https://support.google.com/adsense/answer/9879",
	category: "Ads & tags",
	brand: "google",
	icon: "googleadsense",
	signals: [
		{ js: "_googCsa" },
		{
			resource: /\/\/www\.google\.com\/adsense\/search\/(?:ads|async-ads)\.js/,
		},
	],
};
