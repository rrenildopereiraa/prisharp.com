export default {
	id: "io-technologies",
	name: "IO Technologies",
	website: "https://public.iotechnologies.com",
	category: "Analytics",
	// once onthe.io, whose address its script keeps
	signals: [{ resource: /\/\/(?:cdn|tt)\.onthe\.io\// }, { js: "_io_config" }],
};
