export default {
	id: "tolstoy-comments",
	name: "Tolstoy Comments",
	website: "https://tolstoycomments.com",
	category: "Comments",
	signals: [
		{ resource: /\/\/web\.tolstoycomments\.com\/sitejs\// },
		{ js: "tolstoycomments.settings" },
	],
};
