export default {
	id: "google-programmable-search",
	name: "Programmable Search Engine",
	website: "https://programmablesearchengine.google.com",
	category: "Search engine",
	brand: "google",
	icon: "google",
	signals: [
		{ js: "module$exports$cse$search" },
		{ resource: /\/\/cse\.google\.com\/cse\.js/ },
	],
};
