export default {
	id: "varioqub",
	name: "Varioqub",
	website: "https://varioqub.ru",
	category: "A/B testing",
	signals: [
		{ resource: /\/\/abt\.s3\.yandex\.net\/expjs\// },
		{ js: "ymab.inited" },
	],
};
