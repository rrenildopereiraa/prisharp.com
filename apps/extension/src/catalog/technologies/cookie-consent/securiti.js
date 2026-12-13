export default {
	id: "securiti",
	name: "Securiti",
	website: "https://securiti.ai",
	category: "Cookie consent",
	signals: [
		{ resource: /\/\/cdn-prod\.securiti\.ai\/consent\// },
		{ js: "SecuritiSDK" },
	],
};
