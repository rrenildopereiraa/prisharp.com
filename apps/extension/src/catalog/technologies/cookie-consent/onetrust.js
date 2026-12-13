export default {
	id: "onetrust",
	name: "OneTrust",
	website: "https://www.onetrust.com",
	category: "Cookie consent",
	signals: [
		{ resource: /cdn\.cookielaw\.org\/|otSDKStub\.js|otBannerSdk\.js/ },
		// the function OneTrust calls once a visitor chooses
		{ js: "OptanonWrapper" },
	],
};
