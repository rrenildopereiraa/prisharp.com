export default {
	id: "monotype-fonts",
	name: "Monotype Fonts",
	website: "https://www.monotype.com/fonts",
	category: "Font service",
	signals: [
		// Fonts.com projects, and the newer kits
		{ resource: /\/\/fast\.fonts\.net\/(?:t|jsapi)\// },
		{ resource: /\/\/cdn\.fonts\.net\/kit\// },
	],
};
