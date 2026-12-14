export default {
	id: "shaka-player",
	name: "Shaka Player",
	website: "https://github.com/shaka-project/shaka-player",
	npm: "shaka-player",
	category: "Video player",
	signals: [
		{ js: "shaka.Player" },
		{ resource: /\/shaka-player\.(?:compiled|ui)/ },
	],
};
