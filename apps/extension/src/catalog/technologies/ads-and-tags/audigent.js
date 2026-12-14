export default {
	id: "audigent",
	name: "Audigent",
	website: "https://audigent.com",
	category: "Ads & tags",
	// Hadron, its ID, and the audiences it sends to the page
	signals: [
		{ resource: /\/\/cdn\.hadronid\.net\/hadron\.js/ },
		{ resource: /\/\/[ap]\w*\.ad\.gt\/api\/v1\// },
		{ js: "hadron.js_version" },
	],
};
