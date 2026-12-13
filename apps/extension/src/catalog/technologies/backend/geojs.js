export default {
	id: "geojs",
	name: "GeoJS",
	website: "https://www.geojs.io",
	category: "Backend",
	signals: [
		// the lookup a page makes to place its visitor by IP address
		{ resource: /\/\/get\.geojs\.io\/v1\/ip\// },
	],
};
