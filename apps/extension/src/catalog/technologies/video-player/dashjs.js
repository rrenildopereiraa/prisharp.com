export default {
	id: "dashjs",
	name: "dash.js",
	website: "https://dashif.org/dash.js/",
	npm: "dashjs",
	category: "Video player",
	signals: [
		{ js: "dashjs.MediaPlayer" },
		{ resource: /\/dash\.all(?:\.debug)?(?:\.min)?\.js/ },
	],
};
