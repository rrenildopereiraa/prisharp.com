export default {
	id: "brightspot",
	name: "Brightspot",
	website: "https://brightspot.com",
	category: "CMS",
	signals: [
		{
			resource: /\/\/[\w.-]*brightspot(?:cdn)?\.[\w.-]+\/(?:dims\d|resource)\//,
		},
	],
};
