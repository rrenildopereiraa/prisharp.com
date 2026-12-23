export default {
	id: "apollo-client",
	name: "Apollo Client",
	website: "https://www.apollographql.com/docs/react",
	npm: "@apollo/client",
	category: "JS library",
	signals: [
		// the client, left for its developer tools
		{ js: "__APOLLO_CLIENT__.version", version: true },
		{ js: "__APOLLO_CLIENT__.cache" },
		// the cache a server hands over, as an object or as text. A site can
		// leave the name with nothing of a cache in it.
		{ js: "__APOLLO_STATE__.ROOT_QUERY" },
		{ js: "__APOLLO_STATE__", value: /"ROOT_QUERY"/ },
	],
};
