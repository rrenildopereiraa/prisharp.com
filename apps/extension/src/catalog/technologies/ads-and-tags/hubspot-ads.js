export default {
	id: "hubspot-ads",
	name: "HubSpot Ads",
	website: "https://www.hubspot.com/products/marketing/ads",
	category: "Ads & tags",
	icon: "hubspot",
	// the pixels of the ad accounts a site has linked to HubSpot
	signals: [{ resource: /\/\/js\.hsadspixel\.net\/pixels\.js/ }],
};
