export default {
	id: "x-for-websites",
	name: "X for Websites",
	website: "https://docs.x.com/x-for-websites/overview",
	category: "UI widget",
	icon: "x",
	// the script that draws embedded posts, timelines and buttons
	signals: [
		{ resource: /\/\/platform\.(?:twitter|x)\.com\/widgets\.js/ },
		{ js: "twttr.widgets" },
	],
};
