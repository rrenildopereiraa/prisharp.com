export default {
	id: "statuspage",
	name: "Statuspage",
	website: "https://www.atlassian.com/software/statuspage",
	category: "Monitoring",
	signals: [
		// a page asking its own status page whether all is well
		{ resource: /\/\/\w+\.statuspage\.io\/api\/v2\// },
	],
};
