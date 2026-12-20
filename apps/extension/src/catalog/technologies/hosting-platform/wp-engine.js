export default {
	// WP Engine names itself in `x-powered-by`, on its WordPress hosting and on
	// its Headless Platform.
	id: "wp-engine",
	name: "WP Engine",
	website: "https://wpengine.com",
	category: "Hosting platform",
	signals: [{ header: ["x-powered-by", /^WP Engine\b/] }],
};
