export default {
	id: "dailymotion",
	name: "Dailymotion",
	website: "https://www.dailymotion.com",
	category: "Video player",
	signals: [
		{ resource: /\/\/geo\.dailymotion\.com\/(?:player|libs\/player|static)\// },
		{ resource: /\/\/www\.dailymotion\.com\/embed\/video\// },
	],
};
