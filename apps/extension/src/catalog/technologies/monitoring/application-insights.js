export default {
	id: "application-insights",
	name: "Application Insights",
	website:
		"https://learn.microsoft.com/azure/azure-monitor/app/app-insights-overview",
	category: "Monitoring",
	brand: "microsoft",
	icon: "azure",
	signals: [
		{ js: "appInsights.startTrackEvent" },
		{ js: "appInsights.config.instrumentationKey" },
		{ resource: /js\.monitor\.azure\.com\/scripts\/b\/ai\./ },
	],
};
