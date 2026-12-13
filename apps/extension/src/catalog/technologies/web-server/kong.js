export default {
	id: "kong",
	name: "Kong",
	website: "https://konghq.com",
	category: "Web server",
	signals: [
		// the gateway's own timing, on each answer it passes on
		{ header: ["x-kong-proxy-latency", /^\d+$/] },
		{ header: ["x-kong-upstream-latency", /^\d+$/] },
	],
};
