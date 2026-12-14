export default {
	id: "amazon-ads",
	name: "Amazon Ads",
	website: "https://advertising.amazon.com",
	category: "Ads & tags",
	brand: "amazon",
	signals: [
		{ resource: /c\.amazon-adsystem\.com\// },
		// the tag of its Publisher Services
		{ js: "apstag.fetchBids" },
		{ resource: /\/\/client\.aps\.amazon-adsystem\.com\/publisher\.js/ },
	],
};
