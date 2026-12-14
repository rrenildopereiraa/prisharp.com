export default {
	id: "smash-balloon",
	name: "Smash Balloon",
	website: "https://smashballoon.com",
	category: "WordPress plugin",
	// its social feed plugins for Instagram, Facebook, X, YouTube and TikTok
	signals: [
		{
			resource:
				/\/wp-content\/plugins\/(?:instagram-feed|custom-facebook-feed|custom-twitter-feeds|feeds-for-youtube|feeds-for-tiktok)(?:-pro)?\//,
		},
	],
};
