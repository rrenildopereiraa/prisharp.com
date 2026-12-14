export default {
	id: "piwik-pro",
	name: "Piwik PRO",
	website: "https://piwik.pro",
	category: "Analytics",
	// its tag manager, from the site's own container
	signals: [
		{ resource: /\/\/[\w-]+\.(?:containers\.)?piwik\.pro\/ppms\.js/ },
		{ js: "ppms.tm" },
	],
};
