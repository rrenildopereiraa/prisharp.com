export default {
	// Plesk, the hosting control panel, adds PleskLin or PleskWin to
	// `x-powered-by`, or sends it in a header of its own. Alone it says nothing
	// about PHP.
	id: "plesk",
	name: "Plesk",
	website: "https://www.plesk.com",
	category: "Hosting platform",
	signals: [
		{ header: ["x-powered-by", /(?:^|[\s,])Plesk(?:Lin|Win)\b/] },
		{ header: ["x-powered-by-plesk", /Plesk/] },
	],
};
