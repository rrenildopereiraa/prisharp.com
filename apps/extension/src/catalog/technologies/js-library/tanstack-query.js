export default {
	id: "tanstack-query",
	name: "TanStack Query",
	website: "https://tanstack.com/query",
	npm: "@tanstack/react-query",
	category: "JS library",
	brand: "tanstack",
	icon: "tanstack",
	signals: [
		// the names its documentation gives the client its developer tools
		// read, and the state a server hands over
		{ js: "__TANSTACK_QUERY_CLIENT__.getQueryData" },
		{ js: "__REACT_QUERY_CLIENT__.queryCache" },
		{ js: "__REACT_QUERY_STATE__.queries" },
	],
};
