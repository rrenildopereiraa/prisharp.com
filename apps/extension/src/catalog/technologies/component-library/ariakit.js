export default {
	id: "ariakit",
	name: "Ariakit",
	website: "https://ariakit.com",
	npm: "@ariakit/react",
	category: "Component library",
	implies: ["react"],
	// WordPress builds Ariakit into its own components script, so a site that
	// loads that one, from WordPress or its Gutenberg plugin, has not chosen it.
	unless: [
		{
			resource:
				/\/wp-includes\/js\/dist\/components(?:\.min)?\.js|\/gutenberg\/build\/(?:scripts\/)?components\//,
		},
	],
	signals: [
		// what survives minifying, the names its dialogs mark the page with:
		// words in a script, so half the evidence
		{
			script: /__ariakit-dialog-/,
			label: "the names Ariakit's dialogs mark the page with",
			weight: 50,
		},
		// the attribute its dialogs carry, open or not: a name other libraries
		// could write too, so half the evidence
		{ attrPrefix: "data-dialog", weight: 50 },
	],
};
