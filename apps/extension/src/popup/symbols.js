// Tabler Icons (MIT), the icon set prisharp.com draws with, outlined on a
// 24px grid. Paths from @tabler/icons.

export const paths = {
	back: ["M5 12l14 0", "M5 12l6 6", "M5 12l6 -6"],
	forward: ["M9 6l6 6l-6 6"],
	down: ["M6 9l6 6l6 -6"],
	check: ["M5 12l5 5l10 -10"],
	settings: [
		"M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
		"M4 6l8 0",
		"M16 6l4 0",
		"M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
		"M4 12l2 0",
		"M10 12l10 0",
		"M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0",
		"M4 18l11 0",
		"M19 18l1 0",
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
