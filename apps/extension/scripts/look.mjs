// What a second look at a page, and the names of its cookies, add to what
// Prisharp finds: `pnpm look` opens each site in bench/sites.json once per
// cookie run, without Wappalyzer, and reads it the way the extension does:
//
//   load      the moment the page loads, as the toolbar icon's count does
//   2s, 5s, 10s  the same page that long after it loaded
//   popup     after the cookie banner is answered, as when the popup opens
//
// Every look comes from the same visit, so what one adds over another is the
// page changing, not a different visit. Each look is saved whole, gzipped, to
// node_modules/.cache/look/<run>/<host>.json.gz, with the time `collect`
// took and the names of the cookies the browser holds for the site (never
// their values), so the catalog can change and `pnpm look --score` count
// again without a new visit.
//
// `--score` prints, for the test set and the holdout apart, what each way of
// reading adds over the look at load alone, judged against
// bench/verdicts.json. Findings on test-set sites that have no verdict yet are
// listed by name; holdout sites are only counted.

import {
	existsSync,
	mkdirSync,
	readdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { gunzipSync, gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";
import { collect } from "../src/page/collect.js";
import { detect, merge, probes } from "../src/engine/detect.js";
import { categories, technologies } from "../src/catalog/catalog.js";
import { MODES, consent } from "./bench.mjs";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));
const CACHE = (mode) => at(`../node_modules/.cache/look/${mode}/`);
export const LATER = [2, 5, 10];

async function visit(context, url, mode) {
	const page = await context.newPage();
	const looks = [];
	const look = async (name) => {
		const start = performance.now();
		const snapshot = await page.evaluate(collect, probes(technologies));
		looks.push({
			name,
			ms: Math.round(performance.now() - start),
			page: snapshot,
		});
	};
	try {
		await page.goto(url, { waitUntil: "load", timeout: 30_000 });
		const loaded = performance.now();
		await look("load");
		for (const seconds of LATER) {
			const wait = loaded + seconds * 1000 - performance.now();
			if (wait > 0) await page.waitForTimeout(wait);
			await look(`${seconds}s`);
		}
		const cookies = await consent(page, mode);
		if (cookies.clicked) await page.waitForTimeout(2000);
		await look("popup");
		const jar = (await context.cookies()).map(({ name, domain, httpOnly }) => ({
			name,
			domain,
			httpOnly,
		}));
		return { url, mode, consent: cookies, looks, jar };
	} finally {
		await Promise.race([
			page.close().catch(() => {}),
			new Promise((resolve) => setTimeout(resolve, 10_000)),
		]);
	}
}

async function run(mode, first = Infinity) {
	const { chromium } = await import("playwright");
	const browser = await chromium.launch();
	mkdirSync(CACHE(mode), { recursive: true });
	for (const { url } of json("../bench/sites.json").slice(0, first)) {
		const file = `${CACHE(mode)}${new URL(url).hostname}.json.gz`;
		if (existsSync(file)) continue;
		// each site starts with no cookies
		const context = await browser.newContext();
		try {
			const work = visit(context, url, mode);
			work.catch(() => {});
			const saved = await Promise.race([
				work,
				new Promise((_, reject) =>
					setTimeout(() => reject(new Error("gave up after 120 s")), 120_000),
				),
			]);
			writeFileSync(file, gzipSync(JSON.stringify(saved)));
			console.log(
				`${url}: ${saved.looks.map((one) => `${one.name} ${one.ms} ms`).join(", ")}`,
			);
		} catch (error) {
			console.log(`${url}: ${error.message.split("\n")[0]}`);
		} finally {
			await context.close().catch(() => {});
		}
	}
	await browser.close();
}

/** What a list of findings scores against the verdicts for one site. */
function judge(found, verdicts, url) {
	/** @type {{ right: string[], wrong: string[], unverified: string[] }} */
	const rows = { right: [], wrong: [], unverified: [] };
	for (const tech of found) {
		const verdict = verdicts[url]?.[tech.name] ?? verdicts["*"]?.[tech.name];
		const kind = !verdict?.evidence
			? "unverified"
			: verdict.verdict === "present"
				? "right"
				: verdict.verdict === "absent"
					? "wrong"
					: null;
		if (kind) rows[kind].push(tech.name);
	}
	return rows;
}

const median = (values) => {
	const sorted = values.toSorted((a, b) => a - b);
	return sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
};

/** Each way of reading a visit, from its looks. */
export function ways(looks, catalog = technologies) {
	const plain = catalog.map((tech) => ({
		...tech,
		signals: tech.signals.filter((signal) => !signal.cookie),
	}));
	const list = (name, cat) => {
		const one = looks.find((look) => look.name === name);
		return one ? detect(one.page, cat, categories) : [];
	};
	const both = (names, cat) =>
		merge(
			names.map((name) => list(name, cat)),
			cat,
			categories,
		);
	return {
		load: list("load", plain),
		"load, with cookies": list("load", catalog),
		...Object.fromEntries(
			LATER.map((seconds) => [
				`load + ${seconds}s`,
				both(["load", `${seconds}s`], plain),
			]),
		),
		"load + popup": both(["load", "popup"], plain),
		"load + 5s + popup, with cookies": both(["load", "5s", "popup"], catalog),
	};
}

function report() {
	const verdicts = json("../bench/verdicts.json");
	const sites = new Map(
		json("../bench/sites.json").map((site) => [site.url, site]),
	);
	for (const mode of MODES) {
		if (!existsSync(CACHE(mode))) continue;
		const totals = {};
		const times = { load: [], later: [] };
		const missing = new Map();
		let read = 0;
		for (const file of readdirSync(CACHE(mode))) {
			const visit = JSON.parse(
				gunzipSync(readFileSync(`${CACHE(mode)}${file}`)),
			);
			const set = sites.get(visit.url)?.holdout ? "holdout" : "test";
			read++;
			for (const one of visit.looks)
				times[one.name === "load" ? "load" : "later"].push(one.ms);
			const all = ways(visit.looks);
			const base = new Set(all.load.map((tech) => tech.name));
			for (const [way, found] of Object.entries(all)) {
				const added = found.filter((tech) => !base.has(tech.name));
				const rows = judge(added, verdicts, visit.url);
				const total = ((totals[set] ??= {})[way] ??= {
					found: 0,
					added: 0,
					right: 0,
					wrong: 0,
					unverified: 0,
				});
				total.found += found.length;
				total.added += added.length;
				for (const kind of ["right", "wrong", "unverified"])
					total[kind] += rows[kind].length;
				// what has no verdict yet, on test-set sites only
				if (set === "test")
					for (const name of [...rows.unverified, ...rows.wrong])
						missing.set(`${visit.url} ${name}`, {
							url: visit.url,
							name,
							way,
							wrong: rows.wrong.includes(name),
						});
			}
		}
		console.log(
			`\n${mode}: ${read} sites; collect took ${median(times.load)} ms at load and ${median(times.later)} ms later (medians)`,
		);
		for (const [set, rows] of Object.entries(totals)) {
			console.log(`  ${set}`);
			for (const [way, total] of Object.entries(rows))
				console.log(`    ${way}: ${JSON.stringify(total)}`);
		}
		for (const { url, name, way, wrong } of missing.values())
			console.log(
				`  ${wrong ? "WRONG" : "unverified"}: ${url} ${name} (${way})`,
			);
	}
}

/** Cookie names the browser held, on test-set sites only, with how many sites set each. */
function cookies() {
	const sites = new Map(
		json("../bench/sites.json").map((site) => [site.url, site]),
	);
	const seen = new Map();
	for (const mode of MODES) {
		if (!existsSync(CACHE(mode))) continue;
		for (const file of readdirSync(CACHE(mode))) {
			const visit = JSON.parse(
				gunzipSync(readFileSync(`${CACHE(mode)}${file}`)),
			);
			if (sites.get(visit.url)?.holdout) continue;
			const readable = new Set(
				visit.looks.flatMap((one) => one.page.cookies ?? []),
			);
			for (const { name, httpOnly } of visit.jar) {
				const entry = seen.get(name) ?? {
					sites: new Set(),
					httpOnly: 0,
					readable: 0,
				};
				entry.sites.add(visit.url);
				if (httpOnly) entry.httpOnly++;
				if (readable.has(name)) entry.readable++;
				seen.set(name, entry);
			}
		}
	}
	for (const [name, { sites: on, httpOnly, readable }] of [...seen].sort(
		(a, b) => b[1].sites.size - a[1].sites.size,
	))
		console.log(
			`${on.size}\t${readable ? "page" : httpOnly ? "httpOnly" : "other domain"}\t${name}`,
		);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	if (args.includes("--cookies")) cookies();
	else if (args.includes("--score")) report();
	else {
		const only = args.includes("--mode")
			? args[args.indexOf("--mode") + 1]
			: undefined;
		const first = args.includes("--first")
			? Number(args[args.indexOf("--first") + 1])
			: undefined;
		for (const mode of MODES.filter((one) => !only || one === only))
			await run(mode, first);
		report();
	}
}
