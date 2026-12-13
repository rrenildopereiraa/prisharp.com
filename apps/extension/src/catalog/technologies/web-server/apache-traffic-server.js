export default {
	id: "apache-traffic-server",
	name: "Apache Traffic Server",
	website: "https://trafficserver.apache.org",
	category: "Web server",
	icon: "apache",
	signals: [{ header: ["server", /^ATS(?:\/([\d.]+))?$/] }],
};
