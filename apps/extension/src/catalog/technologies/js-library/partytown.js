export default {
	id: "partytown",
	name: "Partytown",
	website: "https://partytown.qwik.dev",
	npm: "@qwik.dev/partytown",
	category: "JS library",
	signals: [
		// the scripts it moves to a worker, before and after it runs them
		{ dom: "script[type^='text/partytown']" },
		// its settings: the calls it passes on to the worker
		{ js: "partytown.forward" },
		{ resource: /\/~partytown\/(?:debug\/)?(?:partytown|proxy)/ },
	],
};
