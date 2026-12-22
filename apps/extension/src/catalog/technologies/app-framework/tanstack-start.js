export default {
	id: "tanstack-start",
	name: "TanStack Start",
	website: "https://tanstack.com/start",
	npm: "@tanstack/react-start",
	category: "App framework",
	brand: "tanstack",
	icon: "tanstack",
	implies: ["tanstack-router"],
	signals: [
		// the options its client sets on every page; `__TSR_ROUTER__` and
		// `$_TSR` are TanStack Router's own, with or without Start
		{ js: "__TSS_START_OPTIONS__" },
	],
};
