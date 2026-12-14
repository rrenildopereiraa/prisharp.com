export default {
	id: "mediaelement",
	name: "MediaElement.js",
	website: "https://github.com/mediaelement/mediaelement",
	npm: "mediaelement",
	category: "Video player",
	// WordPress ships it for its audio and video players
	signals: [
		{
			resource:
				/\/mediaelement(?:-and-player|player(?:-legacy)?)(?:\.min)?\.(?:js|css)/,
		},
		{ js: "mejs.version" },
	],
};
