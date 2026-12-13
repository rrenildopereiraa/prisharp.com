export default {
	id: "freshchat",
	name: "Freshchat",
	website: "https://www.freshworks.com/live-chat-software/",
	category: "Customer support",
	signals: [
		{ resource: /\/\/[\w-]+\.freshchat\.com\/js\/widget\.js/ },
		{ js: "fcWidget.isInitialized" },
	],
};
