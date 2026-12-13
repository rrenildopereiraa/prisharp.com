export default {
	id: "openresty",
	name: "OpenResty",
	website: "https://openresty.org",
	category: "Web server",
	signals: [{ header: ["server", /^openresty(?:\/([\d.]+))?/i] }],
};
