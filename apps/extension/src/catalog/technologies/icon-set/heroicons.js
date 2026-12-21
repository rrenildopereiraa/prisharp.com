export default {
	id: "heroicons",
	name: "Heroicons",
	website: "https://heroicons.com",
	npm: "@heroicons/react",
	category: "Icon set",
	brand: "tailwind",
	// @heroicons/react and @heroicons/vue write data-slot="icon" on every
	// <svg>, and the SVGs copied from heroicons.com carry it too
	signals: [{ dom: "svg[data-slot='icon'][aria-hidden='true']" }],
};
