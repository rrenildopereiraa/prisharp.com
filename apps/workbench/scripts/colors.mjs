// Reads the colors of every technology's logo, most of it first, for the charts
// on prisharp.com, and writes them to apps/web/src/technologies/colors.json:
//
//   pnpm colors   (after a logo is added or changed)
//
// A logo is drawn small and its pixels are sorted by hue. One with next to no
// color, such as Next.js's, has one gray. A logo's version for dark pages has
// colors of its own, as `<id>-dark`.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const ICONS = at("../../extension/assets/icons/tech/");
const FILE = at("../../web/src/technologies/colors.json");

/** Runs in the page: a logo's colors, as hex, the one it has most of first. */
async function read({ source, dark }) {
	const SIZE = 64;
	const image = new Image();
	image.src = source;
	await image.decode();
	const canvas = new OffscreenCanvas(SIZE, SIZE);
	const context = canvas.getContext("2d");
	context.drawImage(image, 0, 0, SIZE, SIZE);
	const { data } = context.getImageData(0, 0, SIZE, SIZE);
	const hues = Array.from({ length: 24 }, () => [0, 0, 0, 0]);
	const gray = [0, 0, 0, 0];
	for (let i = 0; i < data.length; i += 4) {
		if (data[i + 3] < 200) continue;
		const [r, g, b] = data.slice(i, i + 3);
		const most = Math.max(r, g, b);
		const spread = most - Math.min(r, g, b);
		let into = gray;
		if (spread > 40 && spread / most > 0.2) {
			const hue =
				most === r
					? ((g - b) / spread + 6) % 6
					: most === g
						? (b - r) / spread + 2
						: (r - g) / spread + 4;
			into = hues[Math.floor(hue * 4) % 24];
		} else if (dark ? most < 40 : most > 235) continue; // the paper, not the mark
		[r, g, b, 1].forEach((value, k) => (into[k] += value));
	}
	const all = [...hues, gray].reduce((sum, one) => sum + one[3], 0);
	if (all === 0) return [dark ? "#000000" : "#ffffff"];
	const hex = ([r, g, b, n]) =>
		`#${[r, g, b]
			.map((v) =>
				Math.round(v / n)
					.toString(16)
					.padStart(2, "0"),
			)
			.join("")}`;
	// a gradient spans several hues next to each other: its peak stands for it
	const peaks = hues
		.map((one, k) => ({
			one,
			sum: one[3] + hues[(k + 1) % 24][3] + hues[(k + 23) % 24][3],
			peak: one[3] >= hues[(k + 1) % 24][3] && one[3] > hues[(k + 23) % 24][3],
		}))
		.filter(({ peak, sum }) => peak && sum >= all * 0.06)
		.sort((a, b) => b.sum - a.sum)
		.slice(0, 3)
		.map(({ one }) => hex(one));
	return peaks.length > 0 ? peaks : [hex(gray)];
}

const browser = await chromium.launch();
const page = await browser.newPage();
const files = readdirSync(ICONS)
	.filter((file) => file.endsWith(".svg"))
	.sort();
const colors = {};
for (const file of files) {
	const svg = readFileSync(`${ICONS}${file}`).toString("base64");
	colors[file.slice(0, -4)] = await page.evaluate(read, {
		source: `data:image/svg+xml;base64,${svg}`,
		dark: file.endsWith("-dark.svg"),
	});
}
await browser.close();
writeFileSync(FILE, `${JSON.stringify(colors, null, "\t")}\n`);
console.log(`Wrote the colors of ${files.length} logos.`);
