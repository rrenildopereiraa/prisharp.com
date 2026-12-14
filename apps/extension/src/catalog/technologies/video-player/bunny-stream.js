export default {
	id: "bunny-stream",
	name: "Bunny Stream",
	website: "https://bunny.net/stream/",
	category: "Video player",
	brand: "bunny",
	icon: "bunny-fonts",
	signals: [
		{ resource: /\/\/(?:vz-[\w-]+\.b-cdn\.net|iframe\.mediadelivery\.net)\// },
	],
};
