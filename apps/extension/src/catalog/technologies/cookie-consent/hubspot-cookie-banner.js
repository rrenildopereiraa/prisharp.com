export default {
	id: "hubspot-cookie-banner",
	name: "HubSpot Cookie Banner",
	website:
		"https://knowledge.hubspot.com/privacy-and-consent/customize-your-cookie-tracking-settings-and-privacy-policy-alert",
	category: "Cookie consent",
	icon: "hubspot",
	signals: [{ resource: /\/\/js\.hs-banner\.com\/(?:v2\/)?\d+\/banner\.js/ }],
};
