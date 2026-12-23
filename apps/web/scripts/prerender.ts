// Writes each page's text into its built HTML, so a reader that doesn't run
// JavaScript sees it, and writes sitemap.xml and llms.txt. `pnpm build` runs it
// last. It stops the build when a page comes out empty.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const server: typeof import("../src/prerender") = await import(
	new URL("../node_modules/.prerender/prerender.js", import.meta.url).href
);

const ROOT = '<div id="root"></div>';
/** Fewer words than this, and a page didn't draw. */
const LEAST = 40;

for (const path of server.paths) {
	const file = at(`../dist${path}index.html`);
	const built = readFileSync(file, "utf8");
	if (!built.includes(ROOT)) throw new Error(`${path} has no empty root`);
	const html = server.html(path);
	const words = html
		.replace(/<(svg|style|script)\b.*?<\/\1>/gs, " ")
		.replace(/<[^>]+>/g, " ")
		.split(/\s+/)
		.filter(Boolean).length;
	if (words < LEAST) throw new Error(`${path} has only ${words} words`);
	writeFileSync(
		file,
		built.replace(ROOT, () => `<div id="root">${html}</div>`),
	);
	console.log(`${path} ${words} words`);
}

writeFileSync(
	at("../dist/sitemap.xml"),
	`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${server.paths.map((path) => `\t<url><loc>https://prisharp.com${path}</loc></url>`).join("\n")}
</urlset>
`,
);
writeFileSync(at("../dist/llms.txt"), server.llms());
