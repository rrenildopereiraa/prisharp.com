export default {
	id: "profitwell",
	name: "ProfitWell",
	website: "https://www.paddle.com/profitwell-metrics",
	category: "Analytics",
	signals: [
		{ resource: /\/\/public\.profitwell\.com\/js\/profitwell\.js/ },
		{ js: "profitwell.isLoaded" },
	],
};
