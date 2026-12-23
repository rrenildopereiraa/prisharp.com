/**
 * The color of each line of a chart: its technology's own, from its logo, made
 * darker or lighter only as far as it takes to see it on the page and to tell
 * it from the others.
 */

/** A color in OKLab, where a distance is about how different two look. */
type Lab = [lightness: number, a: number, b: number];

const linear = (v: number) =>
	v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const gamma = (v: number) =>
	v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;

const rgb = (hex: string) =>
	[1, 3, 5].map((at) => linear(parseInt(hex.slice(at, at + 2), 16) / 255));

const lab = (hex: string): Lab => {
	const [r, g, b] = rgb(hex);
	const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
	const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
	const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
};

const hex = ([L, a, b]: Lab) => {
	const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
	const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
	const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
	return `#${[
		4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
		-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
		-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
	]
		.map((v) => Math.round(255 * gamma(Math.min(1, Math.max(0, v)))))
		.map((v) => v.toString(16).padStart(2, "0"))
		.join("")}`;
};

const luminance = (color: string) => {
	const [r, g, b] = rgb(color);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (one: string, other: string) => {
	const [dark, light] = [luminance(one), luminance(other)].sort(
		(a, b) => a - b,
	);
	return (light + 0.05) / (dark + 0.05);
};
export const distance = (one: string, other: string) => {
	const [a, b] = [lab(one), lab(other)];
	return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
};

/** What the charts are drawn on, and the least a line stands out from it. */
export const PAPER = { light: "#ffffff", dark: "#161921" };
export const LEAST_CONTRAST = { light: 2, dark: 3 };
/** Two lines closer than this look like the same color. */
export const APART = 0.13;

/** A color as near its own lightness as can be seen on the paper. */
function seen(color: string, theme: keyof typeof PAPER) {
	const step = theme === "light" ? -0.01 : 0.01;
	const [L, a, b] = lab(color);
	let at = L;
	let now = color;
	while (
		contrast(now, PAPER[theme]) < LEAST_CONTRAST[theme] &&
		at >= 0 &&
		at <= 1
	) {
		at += step;
		now = hex([at, a, b]);
	}
	return now;
}

/** How far a color can move from its logo's: lighter or darker, and in hue. */
const SHADES = [-0.4, -0.3, -0.25, -0.2, -0.15, -0.1, 0, 0.1, 0.15, 0.2, 0.25];
const TURNS = [-0.8, -0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6, 0.8];

/** The colors around a logo's own, the nearest first. */
function around(own: string, theme: keyof typeof PAPER) {
	const [L, a, b] = lab(own);
	const colors = TURNS.flatMap((turn) =>
		SHADES.map((by) =>
			seen(
				hex([
					Math.min(0.95, Math.max(0.15, L + by)),
					a * Math.cos(turn) - b * Math.sin(turn),
					a * Math.sin(turn) + b * Math.cos(turn),
				]),
				theme,
			),
		),
	);
	return [...new Set(colors)]
		.map((color) => ({ color, far: distance(color, own) }))
		.sort((one, other) => one.far - other.far)
		.map(({ color }) => color);
}

function pick(logos: string[][], theme: keyof typeof PAPER) {
	const picked: string[] = [];
	for (const logo of logos) {
		const room = (color: string) =>
			Math.min(...picked.map((other) => distance(color, other)));
		const own = logo.map((color) => seen(color, theme));
		const free = (color: string) => room(color) >= APART;
		let color = own.find(free);
		if (!color) {
			// the logo's colors are taken: the nearest that is free, or else the
			// one with the most room
			const near = around(own[0], theme);
			color =
				near.find(free) ??
				near
					.map((one) => ({ one, room: room(one) }))
					.reduce((best, now) => (now.room > best.room ? now : best)).one;
		}
		picked.push(color);
	}
	return picked;
}

/** A logo's colors, most of it first, and those of its version for dark pages. */
export type Logo = { light: string[]; dark?: string[] };

/**
 * A color for each logo of a chart, as CSS with one for each theme. The first
 * ones choose first, so a chart starts with its page's own technology.
 */
export function lines(logos: Logo[]) {
	const light = pick(
		logos.map((logo) => logo.light),
		"light",
	);
	const dark = pick(
		logos.map((logo) => logo.dark ?? logo.light),
		"dark",
	);
	return logos.map((_, at) => `light-dark(${light[at]}, ${dark[at]})`);
}
