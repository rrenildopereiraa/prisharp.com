export default {
	id: "cnzz",
	name: "CNZZ",
	website: "https://www.umeng.com",
	category: "Analytics",
	// its script; `_czc`, its queue, is also one of the names Convert's script
	// sets on every page, so it isn't read
	signals: [{ resource: /\/\/(?:[\w-]+\.)*cnzz\.com\// }],
};
