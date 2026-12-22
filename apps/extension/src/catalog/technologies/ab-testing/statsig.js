export default {
	id: "statsig",
	name: "Statsig",
	website: "https://statsig.com",
	category: "A/B testing",
	// the global its client registers itself on
	signals: [{ js: "__STATSIG__" }],
	// Affirm's pay-over-time widget carries a client of its own, which says
	// nothing about the shop: the widget's file, or Affirm's key on the client
	unless: [
		{ resource: /\/\/cdn1(?:-sandbox)?\.affirm\.com\/js\/v2\/affirm\.js/ },
		{
			js: "__STATSIG__.firstInstance._sdkKey",
			value: /^client-BLeunOm46BdfZXjMSze5uyovKdEpzUhn7N21W2D4jiC$/,
		},
	],
};
