export default {
	id: "ionicons",
	name: "Ionicons",
	website: "https://ionic.io/ionicons",
	npm: "ionicons",
	category: "Icon set",
	signals: [
		// the web component of Ionicons 4 and later
		{ dom: "ion-icon" },
		// its files, from a CDN or the site itself
		{
			resource:
				/\/ionicons(?:@\d[\w.-]*)?\/dist\/|\/ionicons(?:\.min)?\.(?:css|js|ttf|woff2?|eot)(?:[?#]|$)/,
		},
		// the icon font of Ionicons 2, declared in its stylesheet: words a
		// site's own stylesheet can hold, so half the evidence
		{
			css: /@font-face\s*\{\s*font-family:\s*["']?Ionicons["']?\s*;/,
			weight: 50,
		},
	],
};
