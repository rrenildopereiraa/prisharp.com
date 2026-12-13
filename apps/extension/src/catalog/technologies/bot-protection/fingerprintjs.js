export default {
	id: "fingerprintjs",
	name: "FingerprintJS",
	website: "https://fingerprint.com",
	category: "Bot protection",
	// the page-view id and the flags its agent keeps on window
	signals: [
		{ jsPrefix: "__fpjs_" },
		// the open-source library before version 3
		{ js: "Fingerprint2.VERSION", version: true },
	],
};
