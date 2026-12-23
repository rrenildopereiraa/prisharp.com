export default {
	id: "baidu-tongji",
	name: "Baidu Tongji",
	website: "https://tongji.baidu.com",
	category: "Analytics",
	// its tracking script, under its name now or the one before. The `_hmt`
	// queue is not its own: Convert's script sets one on every site it's on.
	signals: [{ resource: /\/\/hm\.baidu\.com\/hm?\.js/ }],
};
