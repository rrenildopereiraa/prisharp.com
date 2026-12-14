export default {
	id: "epsilon",
	name: "Epsilon",
	website: "https://www.epsilon.com/us",
	category: "Ads & tags",
	// its Publisher Common ID and CORE ID scripts, from Conversant's old address
	signals: [
		{
			resource:
				/\/\/secure\.cdn\.fastclick\.net\/js\/(?:pubcid|cnvr-coreid|cnvr-launcher)\//,
		},
	],
};
