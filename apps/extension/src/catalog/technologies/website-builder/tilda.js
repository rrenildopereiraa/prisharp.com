export default {
	id: "tilda",
	name: "Tilda",
	website: "https://tilda.cc",
	category: "Website builder",
	signals: [
		{ resource: /\/\/(?:static|stat|geo)\.tilda(?:cdn|api)\.(?:com|net)\// },
		{ js: "Tilda.sendEventToStatistics" },
	],
};
