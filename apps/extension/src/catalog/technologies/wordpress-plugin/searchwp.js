export default {
	id: "searchwp",
	name: "SearchWP",
	website: "https://searchwp.com",
	category: "WordPress plugin",
	signals: [
		{ resource: /\/plugins\/searchwp(?:-live-ajax-search)?\// },
		{ js: "searchwp.searchForms" },
	],
};
