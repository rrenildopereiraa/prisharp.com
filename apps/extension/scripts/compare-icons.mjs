// Lays every logo beside the icon its project's own website shows today, on
// the light and the dark panel, so one that changed can be seen. Run
// `pnpm icons:compare` before a release, then open the page it names. It reads
// each website once, and changes no logo.

import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import { technologies } from "../src/catalog/catalog.js";
import { icons } from "../src/catalog/icons.js";

const LOGOS = new URL("../assets/icons/tech/", import.meta.url);
const OUT = new URL("../node_modules/.cache/icons.html", import.meta.url);
const AT_ONCE = 32;

const visit = (url) =>
	fetch(url, {
		headers: { "user-agent": "Mozilla/5.0 (X11; Linux x86_64) Chrome/143" },
		signal: AbortSignal.timeout(9000),
	});

/** The addresses of a page's icons, the sharpest kind first. */
const listed = (html, base) =>
	[...html.matchAll(/<link\b[^>]*>/gi)]
		.map(([tag]) => ({
			rel: /rel=["']?([^"'>]+)/i.exec(tag)?.[1] ?? "",
			href: /href=["']?([^"'\s>]+)/i.exec(tag)?.[1],
		}))
		.filter(({ rel, href }) => href && /icon/i.test(rel) && !/mask/i.test(rel))
		.map(({ rel, href }) => ({
			url: new URL(href.replaceAll("&amp;", "&"), base).href,
			rank: /\.svg/i.test(href) ? 2 : /apple/i.test(rel) ? 1 : 0,
		}))
		.sort((a, b) => b.rank - a.rank)
		.map(({ url }) => url);

async function current(website) {
	try {
		const page = await visit(website);
		const found = listed(await page.text(), page.url);
		for (const url of [...found, new URL("/favicon.ico", page.url).href]) {
			const file = await visit(url).catch(() => undefined);
			const type = file?.headers.get("content-type") ?? "";
			if (!file?.ok || type.includes("html")) continue;
			const data = Buffer.from(await file.arrayBuffer()).toString("base64");
			return `data:${type || "image/x-icon"};base64,${data}`;
		}
	} catch {
		// a site that doesn't answer shows an empty box
	}
}

const rows = new Map();
for (const { id, icon = id, name, website } of technologies) {
	if (website && icon in icons && !rows.has(icon))
		rows.set(icon, { icon, name, website });
}
const queue = [...rows.values()];
await Promise.all(
	Array.from({ length: AT_ONCE }, async () => {
		for (let row = queue.shift(); row; row = queue.shift())
			row.now = await current(row.website);
	}),
);

const image = (src) => (src ? `<img src="${src}" alt="">` : "<i></i>");
const panel = (dark) =>
	[...rows.values()]
		.map(({ icon, name, website, now }) => {
			const file = new URL(`${icon}${dark ? "-dark" : ""}.svg`, LOGOS);
			const ours = existsSync(file) ? file : new URL(`${icon}.svg`, LOGOS);
			return `<a href="${website}">${image(ours.href)}${image(now)}${name}</a>`;
		})
		.join("\n");

await mkdir(new URL(".", OUT), { recursive: true });
await writeFile(
	OUT,
	`<!doctype html><meta charset="utf-8"><title>Logos</title>
<style>
body { margin: 0; font: 13px sans-serif; }
section { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 6px; padding: 12px; }
.dark { background: #1b1b1d; }
a { display: flex; align-items: center; gap: 8px; color: #777; text-decoration: none; }
img, i { width: 36px; height: 36px; object-fit: contain; }
</style>
<p>Prisharp's logo, then the one on the project's website.</p>
<section>${panel(false)}</section>
<section class="dark">${panel(true)}</section>
`,
);
const missing = [...rows.values()].filter(({ now }) => !now).length;
console.log(
	`${rows.size} logos, ${missing} with no icon read from the website. Open ${pathToFileURL(fileURLToPath(OUT)).href}`,
);
