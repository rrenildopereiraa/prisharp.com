export default {
	id: "stencil",
	name: "Stencil",
	website: "https://stenciljs.com",
	npm: "@stencil/core",
	category: "UI framework",
	signals: [
		// what its runtime keeps on each component's element: the way back to
		// its state, and the name of the component that drew it
		{ domKey: "__stencil__getHostRef", exact: true },
		{ domKey: "s-hn", exact: true },
	],
};
