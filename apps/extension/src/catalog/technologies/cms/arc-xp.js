export default {
	id: "arc-xp",
	name: "Arc XP",
	website: "https://www.arcxp.com",
	category: "CMS",
	signals: [
		// the headers its delivery network adds to every page
		{ header: ["x-arc-request-id", /./] },
		{ header: ["x-arc-edgecontroller", /./] },
	],
};
