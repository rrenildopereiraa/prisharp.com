export default {
	id: "digiteka",
	name: "Digiteka",
	website: "https://www.digiteka.com",
	category: "Video player",
	// its player, still served from Ultimedia, its former name
	signals: [
		{
			resource:
				/\/\/www\.ultimedia\.com\/(?:js|widgets|deliver)\/|\/\/videofeed\.digiteka\.com\//,
		},
	],
};
