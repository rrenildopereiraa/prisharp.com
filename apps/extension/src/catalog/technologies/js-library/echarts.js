export default {
	id: "echarts",
	name: "Apache ECharts",
	website: "https://echarts.apache.org",
	npm: "echarts",
	category: "JS library",
	signals: [
		{ js: "echarts.version", version: true },
		// the number it gives each chart it draws
		{ dom: "[_echarts_instance_]" },
	],
};
