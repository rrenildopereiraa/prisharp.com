export default {
	id: "bloomreach-discovery",
	name: "Bloomreach Discovery",
	website: "https://www.bloomreach.com",
	category: "Search engine",
	icon: "bloomreach",
	// its pixel, which feeds what shoppers do back to its search
	signals: [
		{ resource: /\/\/cdns?\.(?:brcdn|brsrvr)\.com\/v1\/br-trk-\d+\.js/ },
	],
};
