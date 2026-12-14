export default {
	id: "mmenu",
	name: "mmenu.js",
	website: "https://mmenujs.com",
	npm: "mmenu-js",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/(?:jquery\.)?mmenu(?:-light|dom_\w+|\.all)?(?:\.min)?\.(?:js|css)/,
		},
		{ js: "Mmenu" },
	],
};
