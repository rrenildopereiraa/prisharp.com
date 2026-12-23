export default {
	id: "rocket-loader",
	name: "Cloudflare Rocket Loader",
	website:
		"https://developers.cloudflare.com/speed/optimization/content/rocket-loader/",
	category: "JS library",
	brand: "cloudflare",
	icon: "cloudflare",
	implies: ["cloudflare"],
	// Cloudflare serves it from the site's own address, in a folder it shares
	// with its other scripts, such as the one that decodes email addresses
	signals: [
		{
			resource:
				/\/cdn-cgi\/scripts\/[^?#]*cloudflare-static\/rocket-loader(?:\.min)?\.js/,
		},
	],
};
