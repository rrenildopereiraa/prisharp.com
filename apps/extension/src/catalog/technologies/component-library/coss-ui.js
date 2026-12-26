export default {
	id: "coss-ui",
	name: "coss ui",
	website: "https://coss.com/ui",
	category: "Component library",
	implies: ["react", "base-ui"],
	requires: ["tailwind"],
	signals: [
		// a class on its filled and outlined buttons, there at rest
		{ dom: "[class*='data-[slot=button-loading-indicator]']" },
		// slot names only coss ui writes. Its `input-control`, `sheet-panel`
		// and `tooltip-positioner` are other kits' names too.
		{
			dom: "[data-slot='card-frame'], [data-slot='toast-viewport-anchored'], [data-slot='toast-portal-anchored']",
		},
		// the same names in its components' code
		{
			script:
				/["'`]data-slot["'`]\s*:\s*["'`](?:button-loading-indicator|card-frame|toast-(?:viewport|portal)-anchored)["'`]/,
			label: "its slot names in its code",
		},
	],
};
