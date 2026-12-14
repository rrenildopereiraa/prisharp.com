export default {
	id: "aem-operational-telemetry",
	name: "AEM Operational Telemetry",
	website: "https://www.aem.live/developer/operational-telemetry",
	category: "Monitoring",
	icon: "adobe",
	// the real use monitoring of Adobe's Edge Delivery Services
	signals: [{ resource: /\/\/rum\.hlx\.page\/\.rum\/@adobe\/helix-rum-js/ }],
};
