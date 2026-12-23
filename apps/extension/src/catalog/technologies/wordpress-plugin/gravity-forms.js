export default {
	id: "gravity-forms",
	name: "Gravity Forms",
	website: "https://www.gravityforms.com",
	category: "WordPress plugin",
	icon: "gravityforms",
	implies: ["wordpress"],
	signals: [
		{
			resource: /\/plugins\/gravityforms\/[^?]+\?ver=(\d+(?:\.\d+)+)(?:&|$)/,
		},
		{ resource: /\/plugins\/gravityforms\// },
		// its own add-ons, which do nothing without it
		{
			resource:
				/\/plugins\/gravityforms(?:recaptcha|turnstile|googleanalytics)\//,
		},
	],
};
