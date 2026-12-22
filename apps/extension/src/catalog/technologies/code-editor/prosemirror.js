export default {
	id: "prosemirror",
	name: "ProseMirror",
	website: "https://prosemirror.net",
	npm: "prosemirror-view",
	category: "Code editor",
	signals: [
		// what it keeps on each part of the document it draws
		{ domKey: "pmViewDesc", exact: true },
		// the styles Tiptap adds for it, before an editor is drawn
		{ dom: "style[data-tiptap-style]" },
	],
};
