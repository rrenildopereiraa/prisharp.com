export default {
	id: "usablenet",
	name: "UsableNet",
	website: "https://usablenet.com",
	category: "Accessibility",
	signals: [
		{ resource: /\/\/\w+\.usablenet\.com\/pt\// },
		{ js: "usableNetAssistiveLoaded" },
	],
};
