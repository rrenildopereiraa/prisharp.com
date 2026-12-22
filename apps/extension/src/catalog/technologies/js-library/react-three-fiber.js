export default {
	id: "react-three-fiber",
	name: "React Three Fiber",
	website: "https://r3f.docs.pmnd.rs",
	npm: "@react-three/fiber",
	category: "JS library",
	implies: ["threejs"],
	signals: [
		// the start of its own errors: words in a script, so half the evidence
		{
			script: /R3F: (?:Cannot set|Hooks can only be used within the Canvas)/,
			label: "R3F's errors in its code",
			weight: 50,
		},
		// a canvas Three.js draws in, which any site with Three.js has: half
		// the evidence too
		{ dom: "canvas[data-engine^='three.js']", weight: 50 },
	],
};
