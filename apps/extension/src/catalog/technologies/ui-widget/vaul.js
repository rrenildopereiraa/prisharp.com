export default {
	id: "vaul",
	name: "Vaul",
	website: "https://vaul.emilkowal.ski",
	npm: "vaul",
	category: "UI widget",
	signals: [
		// a drawer it has drawn, and the page it scales behind one
		{
			dom: "[data-vaul-drawer], [data-vaul-overlay], [data-vaul-drawer-wrapper]",
		},
	],
};
