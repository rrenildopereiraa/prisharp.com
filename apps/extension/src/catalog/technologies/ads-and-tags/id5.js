export default {
	id: "id5",
	name: "ID5",
	website: "https://id5.io",
	category: "Ads & tags",
	// its ID library, from its own CDN or as Google Ad Manager's secure signal
	signals: [
		{
			resource:
				/\/\/cdn\.(?:id5-sync\.com|delivrfy\.cloud)\/api\/[\d.]+\/(?:id5-api|id5PrebidModule|esp)\.js/,
		},
		{ js: "ID5.version" },
	],
};
