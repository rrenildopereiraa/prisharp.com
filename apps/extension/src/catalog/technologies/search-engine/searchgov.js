export default {
	id: "searchgov",
	name: "SearchGov",
	website: "https://digital.gov/guides/search",
	category: "Search engine",
	// the US government's search engine for its own sites, once named USASearch
	signals: [
		{ resource: /search\.usa\.gov\/(?:javascripts\/)?remote\.loader\.js/ },
		{ js: "usasearch_config.siteHandle" },
	],
};
