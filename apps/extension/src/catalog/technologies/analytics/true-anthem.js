export default {
	id: "true-anthem",
	name: "True Anthem",
	website: "https://www.trueanthem.com",
	category: "Analytics",
	// it posts a publisher's articles to social media and measures them
	signals: [
		{
			resource: /\/\/tru\.am\/scripts\/|\/\/static\.trueanthem\.com\/scripts\//,
		},
	],
};
