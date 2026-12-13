export default {
	id: "tencent-edgeone",
	name: "Tencent EdgeOne",
	website: "https://edgeone.ai",
	category: "CDN",
	signals: [
		{ header: ["eo-log-uuid", /./] },
		{ header: ["eo-cache-status", /./] },
	],
};
