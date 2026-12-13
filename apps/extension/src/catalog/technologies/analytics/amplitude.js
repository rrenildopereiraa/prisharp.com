export default {
	id: "amplitude",
	name: "Amplitude",
	website: "https://amplitude.com",
	category: "Analytics",
	signals: [
		{
			resource:
				/cdn\.amplitude\.com\/(?:libs|script)\/|\/\/api(?:2|\.eu)?\.amplitude\.com\//,
		},
		// the stores its SDKs and Experiment share on the page
		{ js: "analyticsConnectorInstances" },
		{ js: "experimentInstances" },
	],
};
