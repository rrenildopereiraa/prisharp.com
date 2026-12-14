export default {
	id: "unify",
	name: "Unify",
	website: "https://www.unifygtm.com",
	category: "Analytics",
	signals: [
		{ resource: /\/\/tag\.unifyintent\.com\/v1\// },
		{ js: "unify._eventBuffers" },
	],
};
