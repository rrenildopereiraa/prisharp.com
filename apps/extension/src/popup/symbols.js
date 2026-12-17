// Tabler Icons (MIT), the icon set prisharp.com draws with, outlined on a
// 24px grid. Paths from @tabler/icons.

export const paths = {
	back: ["M5 12l14 0", "M5 12l6 6", "M5 12l6 -6"],
	check: ["M5 12l5 5l10 -10"],
	forward: ["M9 6l6 6l-6 6"],
	selector: ["M8 9l4 -4l4 4", "M16 15l-4 4l-4 -4"],
	close: ["M18 6l-12 12", "M6 6l12 12"],
	list: [
		"M9 6l11 0",
		"M9 12l11 0",
		"M9 18l11 0",
		"M5 6l0 .01",
		"M5 12l0 .01",
		"M5 18l0 .01",
	],
	markdown: [
		"M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2z",
		"M7 15v-6l2 2l2 -2v6",
		"M14 13l2 2l2 -2m-2 2v-6",
	],
	contrast: [
		"M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0",
		"M12 17a5 5 0 0 0 0 -10v10",
	],
	sun: [
		"M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0",
		"M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7",
	],
	moon: [
		"M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z",
	],
	settings: [
		"M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065",
		"M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",
	],
};

/** How each icon is drawn, as SVG attributes, the same in the popup and on prisharp.com. */
export const stroke = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": "1.75",
	"stroke-linecap": "round",
	"stroke-linejoin": "round",
};

const NS = "http://www.w3.org/2000/svg";

// An icon as inline SVG, colored by `currentColor` and hidden from assistive
// technology: the control around it carries the name.
export function symbol(name, classes = "") {
	const svg = document.createElementNS(NS, "svg");
	for (const [key, value] of Object.entries(stroke)) {
		svg.setAttribute(key, value);
	}
	svg.setAttribute("aria-hidden", "true");
	svg.setAttribute("class", classes);
	for (const d of paths[name]) {
		const path = document.createElementNS(NS, "path");
		path.setAttribute("d", d);
		svg.append(path);
	}
	return svg;
}
