export default {
	id: "tengine",
	name: "Tengine",
	website: "https://tengine.taobao.org",
	category: "Web server",
	signals: [{ header: ["server", /^Tengine(?:\/([\d.]+))?/i] }],
};
