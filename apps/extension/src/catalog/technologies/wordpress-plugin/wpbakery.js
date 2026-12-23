export default {
	id: "wpbakery",
	name: "WPBakery",
	website: "https://wpbakery.com",
	category: "WordPress plugin",
	implies: ["wordpress"],
	signals: [
		// its version, in a class it writes on the page's body
		{ html: /\bjs-comp-ver-(\d+(?:\.\d+)+)(?<=<body[^>]*)/ },
		{ dom: "body.wpb-js-composer" },
		// its own files, not the libraries it ships beside them
		{ resource: /\/plugins\/js_composer\/assets\/[^?#]*\/js_composer[\w.-]*/ },
		// its name now and its name before. "Visual Composer Website Builder" is
		// another product.
		{
			meta: [
				"generator",
				/^Powered by (?:WPBakery Page Builder|Visual Composer) - /,
			],
		},
	],
};
