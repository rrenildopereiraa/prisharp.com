import react from "@vitejs/plugin-react";
import stylecent from "@stylecent/vite";
import { strToU8, zipSync } from "fflate";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite-plus";
import { brands, categories, technologies } from "extension/technologies";
import { icons as logoFiles } from "extension/icons";
import { CHROME_ONLY, firefox, SHIPPED, shipped } from "extension/firefox";
import { icons as simpleMarks } from "./src/marks";
import { marquee, typed } from "./src/slices";
import { slug } from "./src/slug";
import { ABOUT } from "./src/technologies/about";
import { lines } from "./src/technologies/colors";
import { COMPANIES } from "./src/technologies/companies";
import { named, numbers, read, rows } from "./src/technologies/numbers";
import { examples } from "./src/technologies/pattern";
import { CHANGELOG, releases, SINCE, type Since } from "./scripts/since";

const extension = fileURLToPath(new URL("../extension", import.meta.url));

const walk = (path: string): string[] =>
	statSync(path).isDirectory()
		? readdirSync(path).flatMap((name) => walk(join(path, name)))
		: [path];

const shippedFiles = () =>
	Object.fromEntries(
		SHIPPED.flatMap((entry) => walk(join(extension, entry)))
			.map((file) => relative(extension, file).split("\\").join("/"))
			.filter(shipped)
			.map((file) => [file, readFileSync(join(extension, file))]),
	);

const zipExtension = () => zipSync(shippedFiles());

/** The Firefox build: the same files with its own manifest, as `pnpm zip` packs it. */
const zipFirefox = () => {
	const files: Record<string, Uint8Array> = Object.fromEntries(
		Object.entries(shippedFiles()).filter(
			([file]) => !CHROME_ONLY.includes(file),
		),
	);
	files["manifest.json"] = strToU8(
		`${JSON.stringify(firefox(MANIFEST), null, "\t")}\n`,
	);
	return zipSync(files);
};

const MANIFEST = JSON.parse(
	readFileSync(join(extension, "manifest.json"), "utf8"),
);

/** The extension's version, as the store upload is named. */
const VERSION: string = MANIFEST.version;

/** The downloads' names, with the version in them. */
const ZIP = `prisharp-chrome-${VERSION}.zip`;
const FIREFOX_ZIP = `prisharp-firefox-${VERSION}.zip`;

/**
 * Serves and builds the extension ready to load: for Chromium under its
 * versioned name and under /prisharp-<version>.zip and /prisharp.zip, which
 * older links point to, and
 * for Firefox under its own name.
 */
const download = (): Plugin => {
	const zips: [string[], () => Uint8Array][] = [
		[[ZIP, `prisharp-${VERSION}.zip`, "prisharp.zip"], zipExtension],
		[[FIREFOX_ZIP], zipFirefox],
	];
	return {
		name: "prisharp-download",
		configureServer(server) {
			for (const [names, build] of zips) {
				for (const name of names) {
					server.middlewares.use(`/${name}`, (_request, response) => {
						response.setHeader("content-type", "application/zip");
						response.end(build());
					});
				}
			}
		},
		generateBundle() {
			for (const [names, build] of zips) {
				const source = build();
				for (const fileName of names) {
					this.emitFile({ type: "asset", fileName, source });
				}
			}
		},
	};
};

const CATALOG = "virtual:catalog";

/** The docs' pages under /docs/, each its own HTML entry. "" is /docs/ itself. */
const DOC_PAGES = ["", "browsers", "technologies", "permissions"];

const clip = (text: string, max = 60) => {
	const line = text.replace(/\s+/g, " ").trim();
	return line.length > max ? `${line.slice(0, max - 1)}…` : line;
};
// a regex source, readable: without its escapes
const plain = (source: string) => source.replace(/\\(.)/g, "$1");

type Signal = {
	js?: string;
	jsPrefix?: string;
	domKey?: string;
	attrPrefix?: string;
	dom?: string;
	classes?: string[];
	meta?: [string, RegExp];
	header?: [string, RegExp];
	script?: RegExp;
	resource?: RegExp;
	css?: RegExp;
	html?: RegExp;
	url?: RegExp;
	label?: string;
	weight?: number;
};

/**
 * What a signal looks for, in the words the popup shows evidence in: the
 * kind of trace and the trace. The site has no page to read, so no values.
 * Dev-server files and findings made of other findings are left out.
 */
function evidence(signal: Signal): { kind: string; text: string }[] {
	const pattern = (value: RegExp) => signal.label ?? clip(plain(value.source));
	if (signal.js) return [{ kind: "Global", text: `window.${signal.js}` }];
	if (signal.jsPrefix) return [{ kind: "Global", text: `${signal.jsPrefix}…` }];
	if (signal.domKey) return [{ kind: "Element", text: `${signal.domKey}…` }];
	if (signal.attrPrefix) {
		return [{ kind: "Attribute", text: `${signal.attrPrefix}…` }];
	}
	if (signal.dom) return [{ kind: "Element", text: clip(signal.dom) }];
	if (signal.classes) {
		return [{ kind: "Classes", text: signal.classes.slice(0, 3).join(" ") }];
	}
	if (signal.meta) {
		const [name] = signal.meta;
		return [{ kind: "Meta tag", text: `<meta name="${name}">` }];
	}
	if (signal.header) {
		const [name] = signal.header;
		return [{ kind: "Header", text: name }];
	}
	if (signal.script) return [{ kind: "Script", text: pattern(signal.script) }];
	if (signal.resource) {
		return [{ kind: "Resource", text: pattern(signal.resource) }];
	}
	if (signal.css) return [{ kind: "Stylesheet", text: pattern(signal.css) }];
	if (signal.html) return [{ kind: "HTML", text: pattern(signal.html) }];
	if (signal.url) return [{ kind: "URL", text: pattern(signal.url) }];
	return [];
}

/** Every technology, without its fingerprints, in the shape the site reads. */
function entries(all = false) {
	const names = new Map(technologies.map((tech) => [tech.id, tech.name]));
	const brandNames = new Map(brands.map((brand) => [brand.id, brand.name]));
	const list = technologies.map((tech) => ({
		id: tech.id,
		name: tech.name,
		icon: tech.icon,
		category: tech.category,
		brand: tech.brand && brandNames.get(tech.brand),
		website: tech.website,
		implies: (tech.implies ?? []).map((id) => names.get(id) ?? id),
		evidence: (tech.signals as Signal[])
			.flatMap((signal) =>
				evidence(signal).map((line) =>
					all && (signal.weight ?? 100) < 100 ? { ...line, weak: true } : line,
				),
			)
			.slice(0, all ? undefined : 3),
	}));
	// one with no trace of its own, like Laravel, shows what brings it in
	for (const entry of list) {
		if (entry.evidence.length > 0) continue;
		const by = technologies
			.filter((tech) => tech.implies?.includes(entry.id))
			.map((tech) => tech.name);
		entry.evidence = [{ kind: "Comes with", text: by.join(", ") }];
	}
	return list;
}

/** The release each technology first shipped in; none if it's only in the dev build. */
function shippedIn() {
	const firsts: Since = JSON.parse(readFileSync(SINCE, "utf8"));
	return new Map(
		Object.entries(firsts).flatMap(([version, ids]) =>
			ids.map((id) => [id, version] as const),
		),
	);
}

/** The technologies in no release yet, for the docs' "Recently added". */
function unreleased() {
	const added = shippedIn();
	return technologies.filter((tech) => !added.has(tech.id));
}

const hasLogo = (icon: string) => icon in logoFiles;

/**
 * Imports for these logos, each with its dark variant, and the map to them.
 * With `no-inline` in the query, each stays a file however small it is.
 */
function logoModule(icons: string[], query = "url") {
	const files = [...new Set(icons)]
		.filter(hasLogo)
		.flatMap((icon) =>
			(logoFiles as Record<string, boolean>)[icon]
				? [icon, `${icon}-dark`]
				: [icon],
		);
	const imports = files.map(
		(file, index) =>
			`import logo${index} from ${JSON.stringify(`${extension}/assets/icons/tech/${file}.svg?${query}`)};`,
	);
	const logos = files.map(
		(file, index) => `${JSON.stringify(file)}: logo${index}`,
	);
	return { imports, logos: `{ ${logos.join(", ")} }` };
}

/**
 * The landing page's module: the count, the heading's names with their
 * evidence, the marquee's marks, and the logo files those need, and nothing
 * else, so the page doesn't grow with the catalog.
 */
function landing() {
	const list = entries();
	const named = typed(list);
	const marks = marquee(list, hasLogo).map(({ id, name, icon }) => ({
		id,
		name,
		icon: icon ?? id,
	}));
	// the marquee draws a Simple Icons mark when it has one, else the logo
	const pictured = [
		...named.map((tech) => tech.icon ?? tech.id),
		...marks.filter((mark) => !(mark.id in simpleMarks)).map((m) => m.icon),
	];
	const { imports, logos } = logoModule(pictured);
	return [
		...imports,
		`export const count = ${list.length};`,
		`export const zip = ${JSON.stringify(`/${ZIP}`)};`,
		`export const firefoxZip = ${JSON.stringify(`/${FIREFOX_ZIP}`)};`,
		`export const permissions = ${JSON.stringify(MANIFEST.permissions)};`,
		`export const firefoxPermissions = ${JSON.stringify(firefox(MANIFEST).permissions)};`,
		`export const hostPermissions = ${JSON.stringify(MANIFEST.host_permissions ?? [])};`,
		`export const categoryCounts = ${JSON.stringify(categories.map((name) => [name, list.filter((tech) => tech.category === name).length]))};`,
		`export const recentCount = ${unreleased().length};`,
		`export const typed = ${JSON.stringify(named)};`,
		`export const marks = ${JSON.stringify(marks)};`,
		`export const logos = ${logos};`,
	].join("\n");
}

/**
 * The docs' technologies page: every technology with all of its evidence and
 * the categories in the popup's order, so the list can't fall out of date.
 * Each category's logos are a module of their own, loaded as it comes into
 * view, so the page doesn't wait for all of them. Each technology carries the
 * release it first shipped in, none if it's only in the dev build so far, and
 * the stores carry the changelog's latest release.
 */
function docs() {
	const added = shippedIn();
	const store = releases(readFileSync(CHANGELOG, "utf8")).at(-1);
	return [
		`export const catalog = ${JSON.stringify(entries(true).map((tech) => ({ ...tech, since: added.get(tech.id), page: hasPage(tech.id) ? addressOf(tech.name) : undefined })))};`,
		`export const store = ${JSON.stringify(store)};`,
		...LOADERS,
		`export const recentLogos = ${loader(RECENT)};`,
	].join("\n");
}

/** What the crawl of popular sites counted, written by `pnpm crawl --report`. */
const COUNTS = fileURLToPath(
	new URL("../workbench/crawl/counts.json", import.meta.url),
);
const SHOWN = fileURLToPath(
	new URL("../workbench/crawl/shown.json", import.meta.url),
);
const RANKING = fileURLToPath(
	new URL("../workbench/crawl/sites.json", import.meta.url),
);

/** Whether it has a page of its own. One is called `constructor`, so not `in`. */
const hasPage = (id: string) => Object.hasOwn(ABOUT, id);

/** The address of a technology's own page. It stays once published. */
const addressOf = (name: string) => `/technologies/${slug(name)}/`;

/**
 * What tells a technology is there, as its page says it: each fingerprint as
 * the text it matches, and a header or a meta tag with the value it's known by.
 */
function traces(id: string) {
	const signals: Signal[] = technologies.find((tech) => tech.id === id)
		?.signals as Signal[];
	return signals.flatMap((signal) =>
		evidence(signal).flatMap((line) => {
			const weak = (signal.weight ?? 100) < 100 ? { weak: true } : {};
			const matched =
				signal.script ?? signal.resource ?? signal.css ?? signal.html;
			const value = (signal.header ?? signal.meta)?.[1];
			const known = value && examples(value)[0];
			const texts = signal.label
				? [line.text]
				: matched
					? examples(matched)
					: [
							!known
								? line.text
								: signal.meta
									? line.text.replace(">", ` content="${known}">`)
									: `${line.text}: ${known}`,
						];
			return texts.map((text) => ({ ...line, text, ...weak }));
		}),
	);
}

/**
 * The numbers each page draws, out of what every site of the crawl showed.
 * Worked out once: each page's module and its list of sites read them.
 */
const COLORS = fileURLToPath(
	new URL("./src/technologies/colors.json", import.meta.url),
);
/** A technology with no logo to take a color from. */
const NO_LOGO = ["#7a8092"];

/** The colors of a page's lines, by technology, its own chosen first. */
function lineColors(id: string, peers: string[]) {
	const logos: Record<string, string[]> = JSON.parse(
		readFileSync(COLORS, "utf8"),
	);
	const icons = new Map(technologies.map((tech) => [tech.id, tech.icon]));
	const order = [id, ...peers.filter((peer) => peer !== id)];
	const colors = lines(
		order.map((peer) => {
			const icon = icons.get(peer) ?? peer;
			return { light: logos[icon] ?? NO_LOGO, dark: logos[`${icon}-dark`] };
		}),
	);
	return Object.fromEntries(order.map((peer, at) => [peer, colors[at]]));
}

let measured: ReturnType<typeof measure> | undefined;
function measure() {
	const sites = read(JSON.parse(readFileSync(SHOWN, "utf8")));
	const pages = new Map(
		Object.keys(ABOUT).map((id) => [
			id,
			numbers(id, sites, technologies, Object.keys(COMPANIES)),
		]),
	);
	return { sites, pages };
}
const numbersOf = (id: string) => {
	measured ??= measure();
	const page = measured.pages.get(id);
	if (!page) throw new Error(`${id} has no page`);
	return { page, sites: measured.sites };
};

/** The technologies with a page of their own, with their counts, most used first. */
function techPages() {
	const { sites, sample } = JSON.parse(readFileSync(COUNTS, "utf8"));
	const { url } = JSON.parse(readFileSync(RANKING, "utf8"));
	const all: number[] = Object.values(sites.counts);
	const list = entries(true)
		.filter((tech) => hasPage(tech.id))
		.map((tech) => {
			const top: number = sites.counts[tech.id] ?? 0;
			return {
				...tech,
				path: addressOf(tech.name),
				evidence: traces(tech.id),
				about: ABOUT[tech.id],
				top,
				small: sample.counts[tech.id] ?? 0,
				rank: all.filter((count) => count > top).length + 1,
			};
		})
		.sort((a, b) => b.top - a.top);
	// every technology the pages' numbers name, for its name and logo
	const known = new Map(technologies.map((tech) => [tech.id, tech]));
	const tools = Object.fromEntries(
		[...new Set(list.flatMap(({ id }) => [id, ...named(numbersOf(id).page)]))]
			.map((id) => known.get(id))
			.filter((tech) => tech !== undefined)
			.map((tech) => [
				tech.id,
				{ name: tech.name, icon: tech.icon ?? tech.id },
			]),
	);
	const { imports, logos } = logoModule(
		Object.values(tools).map((tool) => tool.icon),
		"url&no-inline",
	);
	const loaders = (module: string) =>
		`{ ${list.map(({ id }) => `${JSON.stringify(id)}: () => import(${JSON.stringify(`${module}${id}`)})`).join(", ")} }`;
	// the page says when and how many, and the counts are on each technology
	const visits = (list: object) => ({ ...list, counts: undefined });
	return [
		...imports,
		`export const pages = ${JSON.stringify(list)};`,
		`export const crawl = ${JSON.stringify({ url, sites: visits(sites), sample: visits(sample) })};`,
		`export const logos = ${logos};`,
		`export const tools = ${JSON.stringify(tools)};`,
		`export const numbers = ${loaders(NUMBERS)};`,
		`export const siteLists = ${loaders(SITES)};`,
	].join("\n");
}

/** One page's sites, loaded when it opens a list of them. */
function siteList(id: string) {
	const { page, sites } = numbersOf(id);
	const list = rows(page, sites);
	return [
		`export const ids = ${JSON.stringify(list.ids)};`,
		`export const sites = ${JSON.stringify(list.sites)};`,
	].join("\n");
}

/** The logo files of one category, or of the recently added, by file name. */
function listLogos(name: string) {
	const list =
		name === RECENT
			? unreleased()
			: technologies.filter(
					(tech) => tech.category === categories[Number(name)],
				);
	const icons = list.map((tech) => tech.icon ?? tech.id);
	const { imports, logos } = logoModule(icons);
	return [...imports, `export const logos = ${logos};`].join("\n");
}

const ALL = `${CATALOG}/all`;
const DOCS = `${CATALOG}/docs`;
const TECH_PAGES = `${CATALOG}/pages`;
const NUMBERS = `${TECH_PAGES}/numbers/`;
const SITES = `${TECH_PAGES}/sites/`;
const LOGOS = `${DOCS}/logos/`;
const RECENT = "recent";
const MODULES = [CATALOG, ALL, DOCS, TECH_PAGES];
const FOLDERS = [LOGOS, NUMBERS, SITES];

/** Code that loads one list's logos, by the category's place or by name. */
const loader = (name: string | number) =>
	`() => import(${JSON.stringify(`${LOGOS}${name}`)}).then((m) => m.logos)`;
/** The categories in the popup's order, and what loads each one's logos. */
const LOADERS = [
	`export const categories = ${JSON.stringify(categories)};`,
	`export const logoLoaders = [${categories.map((_, index) => loader(index)).join(", ")}];`,
];

const catalog = (): Plugin => ({
	name: "prisharp-catalog",
	// the build writes each technology's page from one HTML file; the dev server
	// answers their addresses with it
	configureServer(server) {
		server.middlewares.use((request, _response, next) => {
			if (/^\/technologies\/[\w-]+\/?(?:\?|$)/.test(request.url ?? "")) {
				request.url = "/technologies/index.html";
			}
			next();
		});
	},
	resolveId: (id) =>
		MODULES.includes(id) || FOLDERS.some((folder) => id.startsWith(folder))
			? `\0${id}`
			: undefined,
	load(id) {
		if (id === `\0${CATALOG}`) return landing();
		if (id === `\0${ALL}`) {
			return [
				`export const catalog = ${JSON.stringify(entries().map((tech) => ({ ...tech, page: hasPage(tech.id) ? addressOf(tech.name) : undefined })))};`,
				...LOADERS,
			].join("\n");
		}
		if (id === `\0${DOCS}`) return docs();
		if (id === `\0${TECH_PAGES}`) return techPages();
		if (id.startsWith(`\0${NUMBERS}`)) {
			const { page } = numbersOf(id.slice(NUMBERS.length + 1));
			const colors = lineColors(
				id.slice(NUMBERS.length + 1),
				page.peers.map((peer) => peer.id),
			);
			return `export const page = ${JSON.stringify({ ...page, colors })};`;
		}
		if (id.startsWith(`\0${SITES}`)) {
			return siteList(id.slice(SITES.length + 1));
		}
		if (id.startsWith(`\0${LOGOS}`)) {
			return listLogos(id.slice(LOGOS.length + 1));
		}
	},
});

export default defineConfig({
	resolve: {
		alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
	},
	plugins: [react(), stylecent(), catalog(), download()],
	build: {
		rollupOptions: {
			input: {
				main: fileURLToPath(new URL("./index.html", import.meta.url)),
				privacy: fileURLToPath(
					new URL("./privacy/index.html", import.meta.url),
				),
				media: fileURLToPath(new URL("./media/index.html", import.meta.url)),
				technologies: fileURLToPath(
					new URL("./technologies/index.html", import.meta.url),
				),
				...Object.fromEntries(
					DOC_PAGES.map((page) => [
						`docs-${page || "index"}`,
						fileURLToPath(
							new URL(
								`./docs/${page ? `${page}/` : ""}index.html`,
								import.meta.url,
							),
						),
					]),
				),
			},
		},
	},
});
