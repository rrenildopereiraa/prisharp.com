export default {
	id: "sparteo",
	name: "Sparteo",
	website: "https://www.sparteo.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/sync\.sparteo\.com\/crossfire\.js/ },
		{ resource: /\/\/www\.flashb\.id\/assets\/js\/hbdbrk_/ },
		{ js: "sparteo.getPrebidServerStatus" },
	],
};
