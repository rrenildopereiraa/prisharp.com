export default {
	id: "kapa",
	name: "Kapa.ai",
	website: "https://www.kapa.ai",
	category: "Customer support",
	signals: [
		{ resource: /\/\/widget\.kapa\.ai\/kapa-[\w-]+\.bundle\.js/ },
		{ js: "Kapa.setSourceGroupIDs" },
	],
};
