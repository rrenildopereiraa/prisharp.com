export default {
	id: "google-reader-revenue-manager",
	name: "Google Reader Revenue Manager",
	website: "https://developers.google.com/news/reader-revenue",
	category: "Paywall",
	icon: "google",
	// once Subscribe with Google, whose name its scripts still use
	signals: [{ resource: /\/\/news\.google\.com\/swg\/js\/v1\// }],
};
