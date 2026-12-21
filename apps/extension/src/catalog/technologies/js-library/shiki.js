export default {
	id: "shiki",
	name: "Shiki",
	website: "https://shiki.style",
	npm: "shiki",
	category: "JS library",
	signals: [
		// the code blocks it writes, with the class it names them by
		{ dom: "pre.shiki" },
		// the colors of each theme, set on every token when it renders
		// light and dark themes at once
		{ dom: "span[style*='--shiki-']" },
	],
};
