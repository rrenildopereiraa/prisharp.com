export default {
	id: "liveintent",
	name: "LiveIntent",
	website: "https://www.liveintent.com",
	category: "Ads & tags",
	// LiveConnect, its ID tag
	signals: [
		{ resource: /\/\/[bd]-code\.liadm\.com\// },
		{ js: "liQ_instances" },
	],
};
