import type { SkulletConfig } from "skullet/react";

/**
 * How the docs' loading skeletons look: the page's ink, faint, with square
 * corners like the site's tiles and cards. A slow shimmer, which holds still
 * under reduced motion.
 */
export const SKELETON: NonNullable<SkulletConfig["theme"]> = {
	light: { base: "rgb(16 18 24 / 0.07)", highlight: "rgb(255 255 255 / 0.6)" },
	dark: {
		base: "rgb(238 240 245 / 0.07)",
		highlight: "rgb(238 240 245 / 0.06)",
	},
	animation: "shimmer",
	speed: "slow",
	radius: "0px",
};

/**
 * How many rows of the list fit on the screen, at their 40px least, under the
 * 400px over it. The skeletons draw only these: skullet measures and animates
 * every piece it draws, and a category of 166 held the page still for over half
 * a second.
 */
export const screenRows = () =>
	Math.max(8, Math.ceil((window.innerHeight - 400) / 40));
