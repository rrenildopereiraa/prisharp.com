export default {
	id: "lexical",
	name: "Lexical",
	website: "https://lexical.dev",
	npm: "lexical",
	category: "Code editor",
	signals: [
		{ dom: "[data-lexical-editor]" },
		{ domKey: "__lexicalEditor", exact: true },
	],
};
