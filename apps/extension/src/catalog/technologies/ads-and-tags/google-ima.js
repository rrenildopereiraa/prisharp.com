export default {
	id: "google-ima",
	name: "Google Interactive Media Ads",
	website: "https://developers.google.com/interactive-media-ads",
	category: "Ads & tags",
	icon: "google",
	// the IMA SDK, for ads in a video player
	signals: [
		{
			resource: /\/\/imasdk\.googleapis\.com\/js\/sdkloader\/ima3(?:_dai)?\.js/,
		},
	],
};
