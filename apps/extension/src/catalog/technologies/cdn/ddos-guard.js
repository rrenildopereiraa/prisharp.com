export default {
	id: "ddos-guard",
	name: "DDoS-Guard",
	website: "https://ddos-guard.net",
	category: "CDN",
	signals: [{ header: ["server", /^ddos-guard/i] }],
};
