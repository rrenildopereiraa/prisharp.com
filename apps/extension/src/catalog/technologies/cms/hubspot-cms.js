export default {
	id: "hubspot-cms",
	name: "HubSpot CMS",
	website: "https://www.hubspot.com/products/cms",
	category: "CMS",
	brand: "hubspot",
	icon: "hubspot",
	signals: [
		{ meta: ["generator", /^HubSpot$/] },
		// the page it served, by its id. `x-hs-portal-id` alone comes with
		// answers that are not a page of its own.
		{ header: ["x-hs-content-id", /./] },
	],
};
