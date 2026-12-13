export default {
	id: "convert",
	name: "Convert",
	website: "https://www.convert.com",
	category: "A/B testing",
	signals: [
		{ resource: /\/\/cdn-\d+\.convertexperiments\.com\/(?:v1\/)?js\// },
		{ js: "convert.executeExperiment" },
	],
};
