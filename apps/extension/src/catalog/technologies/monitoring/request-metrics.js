export default {
	id: "request-metrics",
	name: "Request Metrics",
	website: "https://requestmetrics.com",
	category: "Monitoring",
	signals: [
		{ resource: /\/\/cdn\.requestmetrics\.com\/agent\// },
		{ js: "RM.__agent" },
	],
};
