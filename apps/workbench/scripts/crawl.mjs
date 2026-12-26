// The crawl: a few thousand popular sites, visited once each, with what each
// page loaded saved on this machine, to find where a technology is used.
//
//   pnpm crawl                    visit every site in crawl/sites.json not yet saved
//         --list sample           the sites in crawl/sample.json instead
//   pnpm crawl --draw <csv>       draw crawl/sample.json from a full Tranco list:
//                                 1000 sites at random from ranks 100,001 to
//                                 1,000,000, the same ones for the same list
//   pnpm crawl --limit 100        only the first 100 sites of the list, to try it
//   pnpm crawl --retry            visit again the sites that didn't open last time
//   pnpm crawl --search <regex>   list the saved sites where the regex matches,
//                                 with the text around each match; give several
//                                 --search to look for each in one pass
//         --in <fields>           only in some fields, such as resources,scripts
//         --list sample           only the sites in crawl/sample.json, or with
//                                 --list sites only the top sites; both otherwise
//   pnpm crawl --report           run the catalog on every saved site, offline, and
//                                 write how many sites show each technology, to
//                                 crawl/README.md and crawl/counts.json, what
//                                 prisharp.com's pages need, to crawl/pages.json,
//                                 and which site shows which, to shown.json in
//                                 the private prisharp/crawl
//   pnpm crawl --report <id>      the sites that show one technology, with evidence
//   pnpm crawl --unknown          list what the saved sites load that no technology
//                                 claims, on 2 or more sites, most sites first:
//                                 third-party hosts, CDN packages, WordPress
//                                 plugins, generators, headers and globals
//         --min <n>               only what shows on n or more sites
//         --list sample           only the sites in crawl/sample.json, or with
//                                 --list sites only the top sites; both otherwise
//         --again                 rank again from what the last run of the same
//                                 list read, without reading every site
//   pnpm crawl --check <id>       the checks a new technology passes before it's
//                                 added: 2 sites other than its own, from either
//                                 list or one from each, found from a name it
//                                 gives itself, and no file another
//                                 technology already claims. Give several ids,
//                                 as a,b, to check a batch in one pass
//
// The sites are the top of a Tranco list, a public ranking kept in the
// repository so every crawl visits the same ones, and a sample of smaller
// sites drawn from lower in the same list. Each is visited once, as an
// ordinary browser would, and what it loaded goes to node_modules/.cache/crawl,
// never committed.
//
// A saved site keeps the raw page, not only what today's catalog asks for: its
// files, headers, the text of its scripts and stylesheets, its HTML, and the
// names of its globals, classes, attributes and element keys. So a technology
// added after the crawl is checked against every saved site without visiting
// any of them again.

import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";
import {
	isMainThread,
	parentPort,
	Worker,
	workerData,
} from "node:worker_threads";
import { gunzipSync, gzipSync } from "node:zlib";
import { collect } from "extension/collect";
import { detect, probes } from "extension/detect";
import { categories, technologies } from "extension/technologies";
import { claims, rank, unclaimed, verdict } from "./candidates.mjs";
import {
	once,
	SHOWN,
	shown,
	siteOf,
	STORE,
	unnamed,
	written,
} from "./shown.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));

export const PAGES = at("../node_modules/.cache/crawl/");
const SITES = "../crawl/sites.json";
const SAMPLE = "../crawl/sample.json";
const LISTS = { sites: SITES, sample: SAMPLE };
const REPORT = "../crawl/README.md";
const COUNTS = "../crawl/counts.json";
const USER_AGENT =
	"Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";

// how much of a page is kept, so thousands of sites fit on one disk
const LIMIT = {
	file: 1_000_000,
	files: 8_000_000,
	html: 1_000_000,
	names: 10_000,
	nodes: 60_000,
};

const pathOf = (host) => `${PAGES}${host}.json.gz`;

export const save = (host, record) =>
	writeFileSync(pathOf(host), gzipSync(JSON.stringify(record)));

export const load = (host) =>
	JSON.parse(gunzipSync(readFileSync(pathOf(host))).toString("utf8"));

/** The hosts of a list in crawl/, or none if it isn't there. */
const listed = (path) => (existsSync(at(path)) ? json(path).sites : []);

/**
 * The benchmark's holdout sites, which no signal may be written from: the
 * search, --unknown, --check and --report <id> never read them.
 */
export const holdout = () =>
	new Set(
		json("../bench/sites.json")
			.filter((site) => site.holdout)
			.map((site) => new URL(site.url).hostname.replace(/^www\./, "")),
	);

/**
 * The hosts of one list in crawl/, `sites` or `sample`, or every host given
 * when no list is named.
 */
export const inList = (hosts, list) => {
	if (list === undefined) return hosts;
	if (!Object.hasOwn(LISTS, list))
		throw new Error(
			`No list named "${list}": use ${Object.keys(LISTS).join(" or ")}.`,
		);
	const wanted = new Set(listed(LISTS[list]));
	return hosts.filter((host) => wanted.has(host));
};

/** The saved sites a new signal may come from: all but the holdout. */
const readable = (list) => {
	const hidden = holdout();
	return inList(saved(), list).filter((host) => !hidden.has(host));
};

/** Every saved site's host, those that opened and those that didn't. */
export const saved = () =>
	existsSync(PAGES)
		? readdirSync(PAGES)
				.filter((name) => name.endsWith(".json.gz"))
				.map((name) => name.slice(0, -".json.gz".length))
				.sort()
		: [];

// Runs inside the page: the names a technology could leave, whatever it is.
// `builtins` are the globals of an empty page, left out. Each global is kept
// as a tree a few levels deep, so a path such as `Kameleoon.API.Core` can be
// read again offline; its values are kept when they're short.
function names({ builtins, limit }) {
	const skip = new Set(builtins);
	let budget = limit.nodes;
	const keysOf = (value) => {
		const keys = new Set();
		for (
			let object = value;
			object && object !== Object.prototype && object !== Function.prototype;
			object = Object.getPrototypeOf(object)
		) {
			try {
				for (const key of Object.getOwnPropertyNames(object)) keys.add(key);
			} catch {
				break;
			}
			if (keys.size > 100) break;
		}
		for (const key of ["length", "name", "prototype", "caller", "arguments"])
			keys.delete(key);
		return [...keys].slice(0, 100);
	};
	// A value as a leaf: short values themselves, an object or function as
	// `true` until it is opened. `true` says it is there, with no version.
	const leaf = (value) => {
		if (value === null || value === undefined) return null;
		if (typeof value === "string") return value.slice(0, 200);
		if (typeof value === "number" || typeof value === "boolean") return value;
		return true;
	};
	const openable = (value) =>
		(typeof value === "object" || typeof value === "function") &&
		value !== null &&
		value !== window &&
		!(value instanceof Node);
	// Level by level across every global, so a heavy one can't use up the
	// budget before the others get their first levels. An object reached
	// twice, as jQuery is as `$`, shares one tree.
	const globals = {};
	const trees = new Map();
	let level = [];
	for (const name of Object.getOwnPropertyNames(window)) {
		if (skip.has(name)) continue;
		let value;
		try {
			value = window[name];
		} catch {
			continue;
		}
		globals[name] = leaf(value);
		if (openable(value)) level.push({ value, holder: globals, key: name });
	}
	for (let depth = 1; depth < 4 && level.length && budget > 0; depth++) {
		const deeper = [];
		for (const { value, holder, key } of level) {
			if (trees.has(value)) {
				holder[key] = trees.get(value);
				continue;
			}
			if (budget <= 0) break;
			const node = {};
			trees.set(value, node);
			holder[key] = node;
			for (const name of keysOf(value)) {
				if (budget-- <= 0) break;
				let child;
				try {
					child = value[name];
				} catch {
					continue;
				}
				node[name] = leaf(child);
				if (openable(child))
					deeper.push({ value: child, holder: node, key: name });
			}
		}
		level = deeper;
	}
	// as plain data: a shared tree copied where it's used, a loop cut short
	let copies = limit.nodes * 2;
	const copy = (node, above) => {
		if (node === null || typeof node !== "object") return node;
		if (above.has(node) || copies-- <= 0) return true;
		above.add(node);
		const out = {};
		for (const [key, value] of Object.entries(node))
			out[key] = copy(value, above);
		above.delete(node);
		return out;
	};
	const plainGlobals = copy(globals, new Set());

	const elements = [...document.querySelectorAll("*")].slice(0, 5000);
	const classes = new Set();
	const attributes = new Set();
	const keys = new Set();
	for (const element of elements) {
		for (const name of element.classList ?? []) classes.add(name);
		for (const name of element.getAttributeNames?.() ?? [])
			attributes.add(name);
		for (const key of Object.keys(element)) keys.add(key);
	}
	const cap = (set) => [...set].slice(0, limit.names);
	return {
		globals: plainGlobals,
		classes: cap(classes),
		attributes: cap(attributes),
		keys: cap(keys),
		html: document.documentElement.outerHTML.slice(0, limit.html),
	};
}

async function visit(context, host, builtins) {
	const page = await context.newPage();
	// the text of every script and stylesheet, as the browser received it
	const files = [];
	let total = 0;
	page.on("response", async (response) => {
		const type = response.request().resourceType();
		if (type !== "script" && type !== "stylesheet") return;
		try {
			const text = (await response.text()).slice(0, LIMIT.file);
			if (total + text.length > LIMIT.files) return;
			total += text.length;
			files.push({ url: response.url(), type, text });
		} catch {}
	});
	const response = await page.goto(`https://${host}/`, {
		waitUntil: "load",
		timeout: 30_000,
	});
	// analytics and chat widgets come a few seconds after the page loads
	await page.waitForTimeout(3000);
	const snapshot = await page.evaluate(collect, probes(technologies));
	const raw = await page.evaluate(names, { builtins, limit: LIMIT });
	const found = detect(snapshot, technologies, categories);
	return {
		host,
		url: page.url(),
		status: response?.status() ?? 0,
		date: new Date().toISOString().slice(0, 10),
		// the page's own response, which a HEAD request may not get all of; the
		// collector's, as the extension reads them, come first
		headers: { ...response?.headers(), ...snapshot.headers },
		resources: snapshot.resources,
		meta: snapshot.meta,
		metas: snapshot.metas,
		css: snapshot.css,
		files,
		...raw,
		// what the catalog read at the time, for its deeper paths and values
		probed: { js: snapshot.js, dom: snapshot.dom, script: snapshot.script },
		found: found.map(({ id, name, version }) => ({ id, name, version })),
	};
}

// The same draw every time from the same list: a small seeded generator,
// mulberry32, with the seed kept in crawl/sample.json.
export function random(seed) {
	let state = seed >>> 0;
	return () => {
		state = (state + 0x6d2b79f5) >>> 0;
		let t = state;
		t = Math.imul(t ^ (t >>> 15), t | 1);
		t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

export function draw(rows, { from, to, count, seed }) {
	const next = random(seed);
	const ranks = new Set();
	while (ranks.size < count)
		ranks.add(from + Math.floor(next() * (to - from + 1)));
	return [...ranks].sort((a, b) => a - b).map((rank) => rows[rank - 1]);
}

function drawSample(csv) {
	const rows = readFileSync(csv, "utf8")
		.trim()
		.split(/\r?\n/)
		.map((line) => line.split(",")[1]);
	const top = json(SITES);
	if (top.sites.some((host, index) => rows[index] !== host))
		throw new Error(`${csv} is not Tranco list ${top.list}`);
	const ranks = { from: 100_001, to: 1_000_000, count: 1000, seed: 14 };
	const sample = {
		source: top.source,
		list: top.list,
		url: top.url,
		generated: top.generated,
		ranks: [ranks.from, ranks.to],
		seed: ranks.seed,
		sites: draw(rows, ranks),
	};
	writeFileSync(at(SAMPLE), `${JSON.stringify(sample, null, "\t")}\n`);
	console.log(`Wrote ${SAMPLE.slice(3)}: ${sample.sites.length} sites.`);
}

async function crawl({ retry, limit, list }) {
	const { chromium } = await import("playwright");
	const sites = json(LISTS[list] ?? SITES).sites.slice(0, limit);
	mkdirSync(PAGES, { recursive: true });
	const done = new Set(saved());
	const todo = sites.filter((host) => {
		if (!done.has(host)) return true;
		return retry && load(host).error;
	});
	console.log(`${todo.length} of ${sites.length} sites to visit.`);

	const browser = await chromium.launch();
	const blank = await browser.newPage();
	const builtins = await blank.evaluate(() =>
		Object.getOwnPropertyNames(window),
	);
	await blank.close();

	let next = 0;
	let opened = 0;
	const worker = async () => {
		while (next < todo.length) {
			const index = next++;
			const host = todo[index];
			const context = await browser.newContext({
				userAgent: USER_AGENT,
				viewport: { width: 1280, height: 800 },
				ignoreHTTPSErrors: true,
			});
			try {
				const record = await Promise.race([
					visit(context, host, builtins),
					new Promise((_, reject) =>
						setTimeout(() => reject(new Error("took over 60 seconds")), 60_000),
					),
				]);
				save(host, record);
				opened++;
			} catch (error) {
				const message = String(error.message).split("\n")[0];
				save(host, { host, error: message, date: new Date().toISOString() });
			}
			await context.close().catch(() => {});
			if ((index + 1) % 50 === 0)
				console.log(
					`${index + 1} of ${todo.length} visited, ${opened} opened.`,
				);
		}
	};
	await Promise.all(Array.from({ length: 8 }, worker));
	await browser.close();
	console.log(`Done: ${opened} of ${todo.length} opened.`);
}

/** The fields of a saved site a search looks in, each as lines of text. */
export function fields(record, only) {
	const all = {
		resources: () => record.resources ?? [],
		headers: () =>
			Object.entries(record.headers ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		meta: () =>
			Object.entries(record.meta ?? {}).map(
				([name, value]) => `${name}: ${value}`,
			),
		globals: () => paths(record.globals ?? {}),
		classes: () => record.classes ?? [],
		attributes: () => record.attributes ?? [],
		keys: () => record.keys ?? [],
		html: () => [record.html ?? ""],
		css: () => [record.css ?? ""],
		scripts: () =>
			(record.files ?? []).map(({ url, text }) => `${url}\n${text}`),
	};
	return Object.fromEntries(
		Object.entries(all)
			.filter(([field]) => !only || only.includes(field))
			.map(([field, lines]) => [field, lines()]),
	);
}

// a global tree as one line per path, `Kameleoon.API.Core`, with its value
function paths(tree) {
	const lines = [];
	const stack = [[tree, ""]];
	while (stack.length) {
		const [node, prefix] = stack.pop();
		for (const [key, value] of Object.entries(node)) {
			const path = prefix ? `${prefix}.${key}` : key;
			if (value && typeof value === "object") {
				lines.push(path);
				stack.push([value, path]);
			} else if (typeof value === "string" || typeof value === "number") {
				lines.push(`${path} = ${value}`);
			} else {
				lines.push(path);
			}
		}
	}
	return lines;
}

/** Where a regex matches in a saved site: each field, and the text around it. */
export function search(record, regex, only) {
	const hits = [];
	for (const [field, lines] of Object.entries(fields(record, only))) {
		for (const line of lines) {
			const match = regex.exec(line);
			if (!match) continue;
			const start = Math.max(0, match.index - 40);
			hits.push({
				field,
				text: line
					.slice(start, match.index + match[0].length + 40)
					.replace(/\s+/g, " "),
			});
			// one hit per field is enough to tell where to look
			break;
		}
	}
	return hits;
}

// what `collect` reads for a value: a version when it is one, else `true`
const plain = (value) => {
	if (typeof value === "string" || typeof value === "number")
		return String(value);
	if (value && typeof value === "object") {
		const first = Object.values(value).find(
			(item) => typeof item === "string" || typeof item === "number",
		);
		// an array kept as a tree has its items under "0", "1"
		if ("0" in value && first !== undefined) return String(first);
	}
	return true;
};

const read = (tree, path) => {
	let value = tree;
	for (const key of path.split(".")) {
		if (value === null || typeof value !== "object" || !(key in value))
			return undefined;
		value = value[key];
	}
	return value;
};

/**
 * A snapshot of a saved site, as `collect` would have read it with today's
 * probes. `dom` answers the selectors, from the saved HTML.
 */
export function rebuild(record, wanted, dom = {}) {
	const globals = record.globals ?? {};
	const js = {};
	for (const path of wanted.js) {
		const value = record.probed?.js?.[path] ?? read(globals, path);
		if (value === undefined || value === null || value === false) continue;
		js[path] = record.probed?.js?.[path] ?? plain(value);
	}
	const names = Object.keys(globals);
	const keys = record.keys ?? [];
	const attributes = record.attributes ?? [];
	const classes = new Set(record.classes ?? []);
	const script = { ...record.probed?.script };
	for (const { source, flags } of wanted.script) {
		if (`${source}/${flags}` in script) continue;
		const regex = new RegExp(source, flags);
		for (const { type, text } of record.files ?? []) {
			if (type !== "script") continue;
			const match = regex.exec(text);
			if (!match) continue;
			script[`${source}/${flags}`] = match[1] ?? true;
			break;
		}
	}
	return {
		url: record.url,
		js,
		jsPrefix: wanted.jsPrefix.filter((prefix) =>
			names.some((name) => name.startsWith(prefix)),
		),
		dom: { ...dom, ...record.probed?.dom },
		domKey: [
			...wanted.domKey.filter((prefix) =>
				keys.some((key) => key.startsWith(prefix)),
			),
			...wanted.domKeyExact.filter((key) => keys.includes(key)),
		],
		attrPrefix: wanted.attrPrefix.filter((prefix) =>
			attributes.some((name) => name.startsWith(prefix)),
		),
		classes: wanted.classes.filter((name) => classes.has(name)),
		resources: record.resources ?? [],
		meta: record.meta ?? {},
		metas: record.metas ?? {},
		headers: record.headers ?? {},
		html: record.html ?? "",
		css: record.css ?? "",
		where: {},
		script,
		file: [],
	};
}

// A saved page's own Content-Security-Policy would lock the page it's read
// back in, for every site after it.
export const unlocked = (html) =>
	html.replace(/<meta[^>]+http-equiv=["']?content-security-policy[^>]*>/gi, "");

/**
 * The selectors, answered on a saved page's HTML in a browser page that runs
 * no script and loads nothing. Pass the same `reader` from site to site.
 */
export async function selectors(reader, html, wanted) {
	const read = async (page) => {
		await page.setContent(unlocked(html), {
			waitUntil: "domcontentloaded",
			timeout: 10_000,
		});
		return page.evaluate((list) => {
			const dom = {};
			for (const { selector, attr, prop } of list) {
				let element;
				try {
					element = document.querySelector(selector);
				} catch {}
				if (!element) continue;
				const value = attr ? element.getAttribute(attr) : true;
				dom[`${selector}|${attr ?? prop ?? ""}`] = value ?? true;
			}
			return dom;
		}, wanted.dom);
	};
	// a page that hangs or is left unusable is swapped for a new one, without
	// waiting on the old one to close
	const within = (page) =>
		Promise.race([
			read(page),
			new Promise((_, reject) =>
				setTimeout(() => reject(new Error("took over 15 seconds")), 15_000),
			),
		]);
	try {
		return await within(reader.page);
	} catch {
		reader.page.close().catch(() => {});
		reader.page = await reader.context.newPage();
		return within(reader.page).catch(() => ({}));
	}
}

/**
 * A browser page to read saved pages in, offline. The network is turned off
 * rather than each request stopped with a route: a page swapped out while a
 * stopped request is still pending makes Playwright throw outside any catch.
 */
export async function reader(chromium) {
	const browser = await chromium.launch();
	const context = await browser.newContext({
		javaScriptEnabled: false,
		offline: true,
	});
	return { browser, context, page: await context.newPage() };
}

// One share of the saved sites, read with the whole catalog: what each shows,
// the day it was visited, and the evidence for `id` when one is asked for.
async function reportShare(hosts, id) {
	const { chromium } = await import("playwright");
	const wanted = probes(technologies);
	const offline = await reader(chromium);
	const read = [];
	for (const host of hosts) {
		const record = load(host);
		if (record.error) continue;
		const dom = await selectors(offline, record.html ?? "", wanted);
		const found = detect(
			rebuild(record, wanted, dom),
			technologies,
			categories,
		);
		const tech = found.find((one) => one.id === id);
		read.push({
			host,
			site: siteOf(record),
			unnamed: unnamed(record),
			date: record.date.slice(0, 10),
			ids: found.map((one) => one.id),
			hit: tech && {
				version: tech.version,
				evidence: tech.evidence.map(({ kind, text }) => `${kind}: ${text}`),
			},
		});
	}
	await offline.browser.close();
	return read;
}

async function report(id) {
	// said before the sites are read, which takes minutes
	if (!id && !existsSync(STORE)) {
		throw new Error(
			`${STORE} is missing: run pnpm crawl:restore, which needs access to prisharp/crawl`,
		);
	}
	const here = new Set(saved());
	const hidden = id ? holdout() : new Set();
	const hosts = [...new Set([...listed(SITES), ...listed(SAMPLE)])].filter(
		(host) => here.has(host) && !hidden.has(host),
	);
	const read = (await shared({ task: "report", id }, undefined, hosts)).flat();
	// the technologies each saved site shows, then counted per list
	const shows = new Map(read.map((site) => [site.host, new Set(site.ids)]));
	const sites = new Map(read.map((site) => [site.host, site]));
	if (id) {
		const hits = new Map(read.map((site) => [site.host, site.hit]));
		const matched = hosts.filter((host) => hits.get(host));
		for (const host of matched) {
			const { version, evidence } = hits.get(host);
			console.log(
				`${host}${version ? ` (${version})` : ""}: ${evidence.join("; ")}`,
			);
		}
		console.log(`${matched.length} of ${shows.size} sites.`);
		return;
	}
	const table = (list) => {
		// each site once, though several addresses can lead to it
		const opened = once(list, sites);
		const has = opened.map((site) => new Set(site.ids));
		const rows = technologies
			.map((tech) => ({
				tech,
				count: has.filter((ids) => ids.has(tech.id)).length,
			}))
			.sort(
				(a, b) => b.count - a.count || a.tech.name.localeCompare(b.tech.name),
			);
		return {
			sites: opened,
			opened: opened.length,
			answered: list.filter((host) => sites.has(host)).length,
			days: opened.map((site) => site.date).sort(),
			counts: Object.fromEntries(
				rows
					.filter((row) => row.count > 0)
					.map(({ tech, count }) => [tech.id, count]),
			),
			none: rows.filter((row) => row.count === 0).length,
			lines: [
				"| Technology | Category | Sites |",
				"| --- | --- | --- |",
				...rows
					.filter((row) => row.count > 0)
					.map(
						({ tech, count }) =>
							`| ${tech.name} | ${tech.category} | ${count} |`,
					),
			],
		};
	};
	const { list, url } = json(SITES);
	const top = listed(SITES).filter((host) => here.has(host));
	const topTable = table(top);
	const lines = [
		"# Crawl",
		"",
		`How many of the sites in [\`sites.json\`](sites.json), the top ${listed(SITES).length} of Tranco list [${list}](${url}), show each technology, and below, how many of a sample of smaller sites from the same list. Written by \`pnpm crawl --report\` from the pages \`pnpm crawl\` saved; see [\`scripts/crawl.mjs\`](../scripts/crawl.mjs).`,
		"",
		`${topTable.answered} of ${top.length} addresses opened, and led to ${topTable.opened} different sites. Each site is counted once. Many of the top addresses are servers with no page of their own, such as CDNs and APIs. Only counts are written here. [\`pages.json\`](pages.json) has the numbers prisharp.com's technology pages draw, with up to 10 example sites for a technology, and \`pnpm crawl --report <id>\` lists the saved sites that show one, with the evidence.`,
		"",
	];
	// the same counts for a program to read, as prisharp.com does
	const plainCounts = ({ opened, days, counts }, sites) => ({
		sites,
		opened,
		from: days[0],
		to: days.at(-1),
		counts,
	});
	const data = { sites: plainCounts(topTable, top.length) };
	const sample = existsSync(at(SAMPLE)) ? json(SAMPLE) : undefined;
	if (sample) {
		const drawn = sample.sites.filter((host) => here.has(host));
		const sampleTable = table(drawn);
		data.sample = plainCounts(sampleTable, drawn.length);
		lines.push(
			"- [Top sites](#top-sites)",
			"- [Smaller sites](#smaller-sites)",
			"",
			"## Smaller sites",
			"",
			`${sample.sites.length} sites in [\`sample.json\`](sample.json), drawn at random from ranks ${sample.ranks[0].toLocaleString("en")} to ${sample.ranks[1].toLocaleString("en")} of the same list by \`pnpm crawl --draw\`, with seed ${sample.seed}. ${sampleTable.answered} of ${drawn.length} saved addresses opened, and led to ${sampleTable.opened} different sites.`,
			...(sample.cost
				? [
						"",
						`Measured before the run, on its first ${sample.cost.tried} sites: ${sample.cost.seconds} seconds with 8 sites at a time, and ${(sample.cost.bytesPerSite / 1e6).toFixed(2)} MB saved a site, so about ${Math.round(((sample.cost.seconds / sample.cost.tried) * sample.sites.length) / 60)} minutes and ${((sample.cost.bytesPerSite * sample.sites.length) / 1e9).toFixed(2)} GB for all ${sample.sites.length}. The run took ${sample.cost.minutes} minutes and saved ${(sample.cost.bytes / 1e6).toFixed(0)} MB.`,
					]
				: []),
			"",
			`${sampleTable.none} of ${technologies.length} technologies show on none of them.`,
			"",
			...sampleTable.lines,
			"",
			"## Top sites",
			"",
		);
	}
	lines.push(
		`${topTable.none} of ${technologies.length} technologies show on none of them.`,
		"",
		...topTable.lines,
		"",
	);
	writeFileSync(at(REPORT), lines.join("\n"));
	writeFileSync(at(COUNTS), `${JSON.stringify(data, null, "\t")}\n`);
	const which = shown(topTable.sites);
	writeFileSync(SHOWN, written(which));
	// loaded here, as only a full report needs the site's own code
	const { writePages } = await import("./pages.mjs");
	writePages(which);
	console.log(
		`Wrote ${[REPORT, COUNTS].map((path) => path.slice(3)).join(", ")}, crawl/pages.json and ${SHOWN}. Run pnpm crawl:keep to push the last one.`,
	);
}

// One share of the saved sites, searched for each regex: what a worker does.
function share(hosts, sources, only) {
	const regexes = sources.map((source) => new RegExp(source, "i"));
	const found = [];
	let opened = 0;
	for (const host of hosts) {
		const record = load(host);
		if (record.error) continue;
		opened++;
		for (const [index, regex] of regexes.entries()) {
			const hits = search(record, regex, only);
			if (hits.length) found.push({ host, index, hits });
		}
	}
	return { found, opened };
}

// Each regex in one pass over the saved sites, as reading them is the slow
// part, shared out across the machine's cores.
async function find(sources, only, list) {
	const shares = await shared({ sources, only }, list);
	const found = shares
		.flatMap((one) => one.found)
		.sort((a, b) => a.host.localeCompare(b.host) || a.index - b.index);
	const opened = shares.reduce((total, one) => total + one.opened, 0);
	for (const { host, index, hits } of found) {
		console.log(sources.length > 1 ? `${host} (${sources[index]})` : host);
		for (const { field, text } of hits) console.log(`  ${field}: ${text}`);
	}
	for (const [index, source] of sources.entries())
		console.log(
			`${sources.length > 1 ? `${source}: ` : ""}${found.filter((one) => one.index === index).length} of ${opened} sites.`,
		);
}

// One share of the saved sites, with what each shows that nothing claims.
function unknownShare(hosts) {
	const index = claims(technologies);
	const wanted = probes(technologies);
	const perSite = [];
	for (const host of hosts) {
		const record = load(host);
		if (record.error) continue;
		// what's found without reading the page's elements, which needs a browser
		const ids = detect(rebuild(record, wanted), technologies).map(
			(tech) => tech.id,
		);
		perSite.push({ host, found: unclaimed(record, index), ids });
	}
	return perSite;
}

// Reading every saved site is the slow part: shared out across the cores.
// They are the ones a new signal may come from, unless `hosts` names them.
async function shared(data, list, hosts = readable(list)) {
	const workers = Math.max(1, availableParallelism());
	return Promise.all(
		Array.from(
			{ length: workers },
			(_, worker) =>
				new Promise((resolve, reject) => {
					const thread = new Worker(new URL(import.meta.url), {
						workerData: {
							...data,
							hosts: hosts.filter((_, index) => index % workers === worker),
						},
					});
					thread.once("message", resolve);
					thread.once("error", reject);
				}),
		),
	);
}

// a list's own files, so --again never ranks one list from another's sites
const unknownPath = (list, type) =>
	at(`../node_modules/.cache/crawl-unknown${list ? `-${list}` : ""}.${type}`);

async function unknown(min, again, list) {
	const path = unknownPath(list, "md");
	const sitesPath = unknownPath(list, "json");
	// what each site shows, kept so the ranking can be tried again without
	// reading every site: `--unknown --again`
	const perSite =
		again && existsSync(sitesPath)
			? JSON.parse(readFileSync(sitesPath, "utf8"))
			: (await shared({ task: "unknown" }, list)).flat();
	mkdirSync(at("../node_modules/.cache/"), { recursive: true });
	writeFileSync(sitesPath, JSON.stringify(perSite));
	const rows = rank(perSite, { min });
	const named = new Map(technologies.map((tech) => [tech.id, tech.name]));
	const cell = (text) =>
		String(text).slice(0, 100).replaceAll("|", "\\|").replaceAll("`", "'");
	const table = (list, withColumn) => [
		`| Sites | Kind | Name |${withColumn ? " With |" : ""} Seen on |`,
		`| --- | --- | --- |${withColumn ? " --- |" : ""} --- |`,
		...list.map(
			(row) =>
				`| ${row.sites.length} | ${row.kind} | ${cell(row.name)} |${withColumn ? ` ${named.get(row.with)} |` : ""} ${row.examples
					.map(({ host, example }) => `${host}: \`${cell(example)}\``)
					.join("<br>")} |`,
		),
	];
	const fresh = rows.filter((row) => !row.with);
	const known = rows.filter((row) => row.with);
	const lines = [
		"# What no technology claims",
		"",
		`Written by \`pnpm crawl --unknown${list ? ` --list ${list}` : ""}\` from ${perSite.length} saved sites: what ${min} or more of them load or show that no technology in the catalog matches.`,
		"",
		`## Candidates for new technologies: ${fresh.length}`,
		"",
		...table(fresh, false),
		"",
		`## Seen with a technology already found: ${known.length}`,
		"",
		"Nearly always on the same sites as one technology the catalog already finds, so likely that technology's own: a new signal for it, not a new technology.",
		"",
		...table(known, true),
		"",
	];
	mkdirSync(at("../node_modules/.cache/"), { recursive: true });
	writeFileSync(path, lines.join("\n"));
	for (const { kind, name, sites } of fresh.slice(0, 40))
		console.log(
			`${String(sites.length).padStart(5)}  ${kind.padEnd(16)} ${name}`,
		);
	console.log(
		`${fresh.length} candidates on ${min} or more of ${perSite.length} sites, and ${known.length} more seen with a technology already found, written to ${path}.`,
	);
}

// The technology as one signal, so a single signal can be asked whether it
// matched, whatever weight it has in the whole.
const alone = (tech, signal) => ({
	id: tech.id,
	name: tech.name,
	category: tech.category,
	signals: [{ ...signal, weight: 100 }],
});

// One share of the saved sites, checked for each technology in `ids`: on
// which sites it's found, from which of its signals, and from which files.
async function checkShare(hosts, ids) {
	const targets = technologies.filter((tech) => ids.includes(tech.id));
	// they, and the technologies they need found before they can be
	const needed = new Set(
		targets.flatMap((tech) => [
			tech.id,
			...(tech.requires ?? []),
			...tech.signals.flatMap((signal) => signal.found ?? []),
		]),
	);
	const subset = technologies.filter((tech) => needed.has(tech.id));
	const wanted = probes(subset);
	const offline = wanted.dom.length
		? await reader((await import("playwright")).chromium)
		: undefined;
	const hits = Object.fromEntries(ids.map((id) => [id, []]));
	let opened = 0;
	for (const host of hosts) {
		const record = load(host);
		if (record.error) continue;
		opened++;
		const dom = offline
			? await selectors(offline, record.html ?? "", wanted)
			: {};
		const page = rebuild(record, wanted, dom);
		const found = detect(page, subset, categories);
		for (const tech of targets) {
			const one = found.find((item) => item.id === tech.id);
			if (!one) continue;
			const signals = tech.signals.flatMap((signal, index) =>
				!signal.found && detect(page, [alone(tech, signal)]).length > 0
					? [index]
					: [],
			);
			const resources = record.resources ?? [];
			hits[tech.id].push({
				host,
				signals,
				urls: resources.filter((url) =>
					signals.some((index) => tech.signals[index].resource?.test(url)),
				),
				resources,
				evidence: one.evidence.map(({ kind, text }) => ({ kind, text })),
			});
		}
	}
	await offline?.browser.close();
	return { opened, hits };
}

async function check(ids) {
	const missing = ids.filter(
		(id) => !technologies.some((tech) => tech.id === id),
	);
	if (missing.length) {
		console.log(
			`No technology with the id ${missing.map((id) => `"${id}"`).join(", ")}. Run pnpm catalog first.`,
		);
		process.exitCode = 1;
		return;
	}
	const shares = await shared({ task: "check", ids });
	const opened = shares.reduce((total, one) => total + one.opened, 0);
	const failed = [];
	for (const id of ids) {
		const tech = technologies.find((one) => one.id === id);
		const hits = shares
			.flatMap((one) => one.hits[id])
			.sort((a, b) => a.host.localeCompare(b.host))
			.map((hit) => ({
				...hit,
				signals: hit.signals.map((index) => tech.signals[index]),
			}));
		const result = verdict(tech, hits, technologies);
		console.log(`\n${tech.name} (${id})`);
		for (const site of result.sites) {
			const hit = hits.find((one) => one.host === site.host);
			const note = site.own
				? " (its own site)"
				: site.confirmed
					? ""
					: " (only from text: check live)";
			console.log(
				`  ${site.host}${note}: ${hit.evidence
					.map(({ kind, text }) => `${kind}: ${text}`)
					.join("; ")}`,
			);
		}
		for (const { host, url, with: other } of result.overlaps)
			console.log(`  ${host}: ${url} is also ${other}'s`);
		console.log(
			`  Found on ${hits.length} of ${opened} sites, ${result.confirmed} of them other than its own and from a name it gives itself.`,
		);
		if (result.pass) console.log("  Passes.");
		else {
			failed.push(tech.name);
			for (const problem of result.problems)
				console.log(`  Fails: ${problem}.`);
		}
	}
	if (ids.length > 1)
		console.log(
			`\n${ids.length - failed.length} of ${ids.length} pass.${failed.length ? ` Not yet: ${failed.join(", ")}.` : ""}`,
		);
	if (failed.length) process.exitCode = 1;
}

if (!isMainThread) {
	const { task, hosts, sources, only, ids } = workerData;
	parentPort.postMessage(
		task === "unknown"
			? unknownShare(hosts)
			: task === "check"
				? await checkShare(hosts, ids)
				: task === "report"
					? await reportShare(hosts, workerData.id)
					: share(hosts, sources, only),
	);
}

// run as a command, not as a search's worker or from a test
if (isMainThread && process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	const option = (name) => {
		const index = args.indexOf(name);
		return index === -1 ? undefined : (args[index + 1] ?? "");
	};
	if (args.includes("--search")) {
		const sources = args.flatMap((arg, index) =>
			arg === "--search" ? [args[index + 1]] : [],
		);
		await find(sources, option("--in")?.split(","), option("--list"));
	} else if (args.includes("--unknown")) {
		await unknown(
			Number(option("--min")) || 2,
			args.includes("--again"),
			option("--list"),
		);
	} else if (args.includes("--check")) {
		// several at once, as reading the saved sites is the slow part:
		// --check a,b or --check a --check b
		await check(
			args.flatMap((arg, index) =>
				arg === "--check" ? args[index + 1].split(",").filter(Boolean) : [],
			),
		);
	} else if (args.includes("--draw")) {
		drawSample(option("--draw"));
	} else if (args.includes("--report")) {
		const id = option("--report");
		await report(id && !id.startsWith("--") ? id : undefined);
	} else {
		await crawl({
			retry: args.includes("--retry"),
			limit: Number(option("--limit")) || undefined,
			list: option("--list"),
		});
	}
}
