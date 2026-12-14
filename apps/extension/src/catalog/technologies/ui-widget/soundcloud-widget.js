export default {
	id: "soundcloud-widget",
	name: "SoundCloud Widget",
	website: "https://developers.soundcloud.com/docs/api/html5-widget",
	category: "UI widget",
	signals: [
		{ resource: /\/\/w\.soundcloud\.com\/player/ },
		{ js: "SC.Widget.Events" },
	],
};
