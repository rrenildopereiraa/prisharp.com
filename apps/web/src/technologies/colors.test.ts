import { numbers, pages } from "virtual:catalog/pages";
import { icons } from "extension/icons";
import { expect, it } from "vite-plus/test";
import {
	APART,
	contrast,
	distance,
	LEAST_CONTRAST,
	lines,
	PAPER,
} from "./colors";
import logos from "./colors.json";

const pair = (css: string) => css.match(/#[\da-f]{6}/g) as [string, string];

it("has the colors of every logo", () => {
	expect(
		Object.keys(logos)
			.filter((id) => !id.endsWith("-dark"))
			.sort(),
	).toEqual(Object.keys(icons).sort());
});

it("keeps a logo's own color where it can be seen", () => {
	expect(pair(lines([{ light: ["#7e13f8"] }])[0])[0]).toBe("#7e13f8");
	// black can't be seen on the dark page, nor white on the light one
	expect(pair(lines([{ light: ["#000000"] }])[0])[0]).toBe("#000000");
	expect(pair(lines([{ light: ["#000000"] }])[0])[1]).not.toBe("#000000");
	expect(pair(lines([{ light: ["#ffffff"] }])[0])[0]).not.toBe("#ffffff");
});

it("draws a logo's version for dark pages in its own color", () => {
	const [vercel] = lines([{ light: ["#000000"], dark: ["#ffffff"] }]);
	expect(pair(vercel)).toEqual(["#000000", "#ffffff"]);
});

it("takes a logo's next color when its first is taken", () => {
	const [, second] = lines([
		{ light: ["#246fdb"] },
		{ light: ["#2f6fe0", "#ff4b3e"] },
	]);
	expect(pair(second)[0]).toBe("#ff4b3e");
});

it("draws every line in a color that is seen, and told from the others", async () => {
	for (const tech of pages) {
		const { page } = await numbers[tech.id]();
		const colors = page.peers.map((peer) => pair(page.colors[peer.id]));
		for (const [at, theme] of (["light", "dark"] as const).entries()) {
			const drawn = colors.map((color) => color[at]);
			for (const [i, color] of drawn.entries()) {
				expect(
					contrast(color, PAPER[theme]),
					`${tech.name} ${theme}`,
				).toBeGreaterThan(LEAST_CONTRAST[theme] - 0.05);
				for (const other of drawn.slice(i + 1))
					expect(
						distance(color, other),
						`${tech.name} ${theme}: ${drawn.join(" ")}`,
					).toBeGreaterThan(APART * 0.92);
			}
		}
	}
});
