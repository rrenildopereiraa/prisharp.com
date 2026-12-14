export default {
	id: "innovid",
	name: "Innovid",
	website: "https://www.innovid.com",
	category: "Ads & tags",
	// its container tag, and the TV tag of TVSquared, which it bought
	signals: [
		{ resource: /\/\/s-static\.innovid\.com\/container-tag\// },
		{ resource: /\/\/[\w.-]+\.tvsquared\.com\/tv2track\.js/ },
	],
};
