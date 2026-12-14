export default {
	id: "discord-widget",
	name: "Discord Widget",
	website: "https://docs.discord.com/developers/resources/guild",
	category: "UI widget",
	signals: [
		{ resource: /\/\/discord(?:app)?\.com\/widget\?id=\d+/ },
	],
};
