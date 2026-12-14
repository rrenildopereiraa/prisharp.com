export default {
	id: "elfsight",
	name: "Elfsight",
	website: "https://elfsight.com",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/\/(?:static|apps)\.elfsight\.com\/(?:platform|p)\/platform\.js/,
		},
		{ js: "eapps.platform" },
	],
};
