export default {
	id: "telegram-widgets",
	name: "Telegram Widgets",
	website: "https://core.telegram.org/widgets",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/\/telegram\.org\/js\/telegram-widget\.js|\/\/oauth\.telegram\.org\/embed\//,
		},
		{ js: "Telegram.getWidgetInfo" },
	],
};
