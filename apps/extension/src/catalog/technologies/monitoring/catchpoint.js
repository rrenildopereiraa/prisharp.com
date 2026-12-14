export default {
	id: "catchpoint",
	name: "Catchpoint",
	website: "https://www.catchpoint.com",
	category: "Monitoring",
	// its real user monitoring script
	signals: [
		{ resource: /\/\/g\.3gl\.net\/jp\/\d+\/[\w.]+\/InitialLoadScript\.js/ },
	],
};
