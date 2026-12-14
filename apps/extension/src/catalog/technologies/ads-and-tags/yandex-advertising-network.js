export default {
	id: "yandex-advertising-network",
	name: "Yandex Advertising Network",
	website: "https://yandex.com/adv",
	category: "Ads & tags",
	icon: "yandex-metrica",
	signals: [
		{ resource: /\/\/yandex\.ru\/ads\/system\/(?:context|header-bidding)\.js/ },
		{ js: "Ya.Context" },
	],
};
