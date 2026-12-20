export default {
	id: "iconify",
	name: "Iconify",
	website: "https://iconify.design",
	npm: "iconify-icon",
	category: "Icon set",
	signals: [
		// the API it fetches icon data from, and its scripts
		{ resource: /\/\/(?:api|code)\.iconify\.design\// },
		// its web component, and the <svg> its older script writes
		{ dom: "iconify-icon, svg.iconify" },
	],
};
