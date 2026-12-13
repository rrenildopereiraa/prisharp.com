export default {
	id: "cookie-script",
	name: "Cookie-Script",
	website: "https://cookie-script.com",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn\.cookie-script\.com\/s\// },
		{ js: "CookieScript.instance" },
	],
};
