export default {
	id: "mathjax",
	name: "MathJax",
	website: "https://www.mathjax.org",
	npm: "mathjax",
	category: "JS library",
	signals: [
		{ js: "MathJax.version", version: true },
		// v2, before MathJax.version
		{ js: "MathJax.Hub" },
	],
};
