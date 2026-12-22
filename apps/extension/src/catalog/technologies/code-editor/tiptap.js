export default {
	id: "tiptap",
	name: "Tiptap",
	website: "https://tiptap.dev",
	npm: "@tiptap/core",
	category: "Code editor",
	implies: ["prosemirror"],
	signals: [
		{ dom: ".tiptap.ProseMirror" },
		// the styles it adds once an editor starts
		{ dom: "style[data-tiptap-style]" },
	],
};
