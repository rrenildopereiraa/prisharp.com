export default {
	id: "integral-ad-science",
	name: "Integral Ad Science",
	website: "https://integralads.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/(?:static|cdn)\.adsafeprotected\.com\/iasPET\.\d+\.js/ },
		{ js: "__iasPET.queue" },
	],
};
