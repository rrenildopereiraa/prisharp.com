export default {
	id: "cookie-control",
	name: "Cookie Control",
	website: "https://cookiecontrol.com",
	category: "Cookie consent",
	// by CIVIC; Cookiebot's script also sets a CookieControl name, so only the file is read
	signals: [
		{ resource: /\/\/cc\.cdn\.civiccomputing\.com\/\d+\/cookieControl/ },
	],
};
