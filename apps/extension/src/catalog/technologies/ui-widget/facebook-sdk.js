export default {
	id: "facebook-sdk",
	name: "Facebook SDK for JavaScript",
	website: "https://developers.facebook.com/documentation/javascript",
	category: "UI widget",
	icon: "meta",
	// the SDK that draws Like buttons, comments and embedded posts, and runs Facebook Login
	signals: [
		{
			resource:
				/\/\/connect\.facebook\.net\/[a-z]{2}_[A-Z]{2}\/(?:sdk|all)(?:\/debug)?\.js/,
		},
		{ js: "FB.XFBML" },
	],
};
