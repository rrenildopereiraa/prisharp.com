export default {
	id: "coralogix",
	name: "Coralogix",
	website: "https://coralogix.com",
	category: "Monitoring",
	signals: [
		// its browser SDK for real user monitoring
		{ js: "CoralogixRum.captureError" },
	],
};
