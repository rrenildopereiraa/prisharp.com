export default {
	id: "addsearch",
	name: "AddSearch",
	website: "https://www.addsearch.com",
	category: "Search engine",
	signals: [
		{
			resource: /\/\/addsearch\.com\/js\/|\/addsearch-(?:search-ui|js-client)@/,
		},
		{ js: "AddSearchClient" },
	],
};
