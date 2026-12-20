export default {
	// Styx is Pantheon's edge, which names the host that answered.
	id: "pantheon",
	name: "Pantheon",
	website: "https://pantheon.io",
	category: "Hosting platform",
	signals: [{ header: ["x-pantheon-styx-hostname", /./] }],
};
