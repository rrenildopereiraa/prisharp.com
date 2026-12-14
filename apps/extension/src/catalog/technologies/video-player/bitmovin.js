export default {
	id: "bitmovin",
	name: "Bitmovin",
	website: "https://bitmovin.com",
	category: "Video player",
	signals: [
		{ js: "bitmovin.player.Player" },
		{ resource: /\/\/cdn\.bitmovin\.com\/player\// },
	],
};
