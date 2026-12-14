export default {
	id: "tradingview-widgets",
	name: "TradingView Widgets",
	website: "https://www.tradingview.com/widget/",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/\/s3\.tradingview\.com\/(?:external-embedding\/embed-widget-|tv\.js)|\/\/www\.tradingview-widget\.com\/embed-widget\//,
		},
	],
};
