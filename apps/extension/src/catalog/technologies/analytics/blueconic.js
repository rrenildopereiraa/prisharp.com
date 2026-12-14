export default {
	id: "blueconic",
	name: "BlueConic",
	website: "https://www.blueconic.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/[\w-]+\.blueconic\.net\/(?:[\w-]+\.js|DG\/)/ },
		{ js: "blueConicClient.profile" },
	],
};
