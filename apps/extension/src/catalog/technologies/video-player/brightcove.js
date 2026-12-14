export default {
	id: "brightcove",
	name: "Brightcove",
	website: "https://www.brightcove.com",
	category: "Video player",
	// the player a site's account publishes, minified or not, and its
	// Experiences, a page of players that loads from live.js
	signals: [
		{
			resource:
				/\/\/players\.brightcove\.net\/\d+\/(?:\w+_\w+\/index(?:\.min)?\.js|experience_\w+\/live\.js)/,
		},
	],
};
