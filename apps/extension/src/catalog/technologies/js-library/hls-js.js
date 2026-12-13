export default {
	id: "hls-js",
	name: "hls.js",
	website: "https://github.com/video-dev/hls.js",
	npm: "hls.js",
	category: "JS library",
	signals: [
		{ js: "Hls.Events.MEDIA_ATTACHED" },
		{ js: "Hls.version", version: true },
	],
};
