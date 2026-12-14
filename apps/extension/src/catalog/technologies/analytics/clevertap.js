export default {
	id: "clevertap",
	name: "CleverTap",
	website: "https://clevertap.com",
	category: "Analytics",
	signals: [
		{ resource: /\/js\/clevertap\.min\.js|\/\/[\w-]+\.clevertap-prod\.com\// },
	],
};
