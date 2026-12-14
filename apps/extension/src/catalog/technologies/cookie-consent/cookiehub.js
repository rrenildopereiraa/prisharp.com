export default {
	id: "cookiehub",
	name: "CookieHub",
	website: "https://www.cookiehub.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn\.cookiehub\.(?:eu|net)\/c2\// },
		{ js: "cookiehub.hasConsented" },
	],
};
