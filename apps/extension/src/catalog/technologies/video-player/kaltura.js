export default {
	id: "kaltura",
	name: "Kaltura",
	website: "https://corp.kaltura.com",
	category: "Video player",
	signals: [
		{
			resource: /\/\/(?:cdnapisec|cdnapi|cdnsecakmi|cdnbakmi)\.kaltura\.com\//,
		},
		{ js: "kWidget.embed" },
		{ js: "KalturaPlayer.KalturaPlayer" },
	],
};
