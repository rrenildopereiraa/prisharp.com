export default {
	id: "ipapi",
	name: "ipapi",
	website: "https://ipapi.co",
	category: "Backend",
	signals: [
		// the lookup a page makes to place its visitor by IP address
		{ resource: /\/\/ipapi\.co\/(?:[\d.:a-f]+\/)?json/ },
	],
};
