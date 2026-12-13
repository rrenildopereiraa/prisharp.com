export default {
	id: "tailwind-plus",
	name: "Tailwind Plus",
	website: "https://tailwindcss.com/plus",
	category: "Component library",
	brand: "tailwind",
	icon: "tailwind",
	implies: ["tailwind"],
	signals: [
		{
			dom: "el-dropdown, el-menu, el-dialog, el-popover, el-tab-group, el-select, el-autocomplete, el-command-palette, el-disclosure, el-copyable",
		},
		{ resource: /@tailwindplus\/elements/ },
	],
};
