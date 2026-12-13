export default {
	id: "typo3",
	name: "TYPO3",
	website: "https://typo3.org",
	category: "CMS",
	signals: [
		{ meta: ["generator", /^TYPO3 (?:CMS|([\d.]+))/] },
		{ resource: /\/typo3(?:conf|temp)\// },
	],
};
