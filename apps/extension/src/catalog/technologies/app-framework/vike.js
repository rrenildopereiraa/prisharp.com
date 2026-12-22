export default {
	id: "vike",
	name: "Vike",
	website: "https://vike.dev",
	npm: "vike",
	category: "App framework",
	signals: [
		// the page's data, under its name and the one it had before,
		// vite-plugin-ssr
		{
			dom: "script#vike_pageContext, script#vite-plugin-ssr_pageContext",
		},
	],
};
