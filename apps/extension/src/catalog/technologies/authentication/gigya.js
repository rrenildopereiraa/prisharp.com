export default {
	id: "gigya",
	name: "SAP Customer Data Cloud",
	website: "https://www.sap.com/products/crm/customer-data-management.html",
	category: "Authentication",
	signals: [
		// once Gigya, whose name it still uses
		{ resource: /\/\/cdns(?:\.\w+)?\.gigya\.com\/js\/gigya\.js/ },
		{ js: "gigya.isGigya" },
	],
};
