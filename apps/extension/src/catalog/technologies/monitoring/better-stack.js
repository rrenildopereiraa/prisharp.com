export default {
	id: "better-stack",
	name: "Better Stack",
	website: "https://betterstack.com",
	category: "Monitoring",
	signals: [
		{ resource: /\/\/betterstack\.net\/b\.js/ },
		// its settings, on a site that serves its script from its own address
		{ js: "betterstack._config" },
	],
};
