export default {
	id: "pinterest-widgets",
	name: "Pinterest Widgets",
	website:
		"https://developers.pinterest.com/docs/web-features/add-ons-overview/",
	category: "UI widget",
	icon: "pinterest",
	// the Save button and embedded pins and boards
	signals: [
		{ resource: /\/\/assets\.pinterest\.com\/js\/pinit/ },
		{ js: "PinUtils.pinOne" },
	],
};
