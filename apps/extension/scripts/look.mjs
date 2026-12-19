// What a second look at a page adds to what Prisharp finds, and what the
// names of its cookies would add: `pnpm look` opens each site in
// bench/sites.json once per cookie run, without Wappalyzer, and reads it the
// way the extension does:
//
//   load      the moment the page loads, as the toolbar icon's first count does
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
//
// `--cookies` prints what reading cookie names would add: for each cookie a
// vendor documents as its own (COOKIES below), the sites where the page could
// read it and Prisharp found the vendor no other way, judged the same way.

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
export function ways(looks) {
	const list = (name) => {
		const one = looks.find((look) => look.name === name);
		return one ? detect(one.page, technologies, categories) : [];
	};
	const both = (names) => merge(names.map(list), technologies, categories);
	return {
		load: list("load"),
		...Object.fromEntries(
			LATER.map((seconds) => [
				`load + ${seconds}s`,
				both(["load", `${seconds}s`]),
			]),
		),
		"load + popup": both(["load", "popup"]),
		"load + 5s + popup": both(["load", "5s", "popup"]),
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
		const times = { load: [], "5s": [] };
		const missing = new Map();
		let read = 0;
		for (const file of readdirSync(CACHE(mode))) {
			const visit = JSON.parse(
				gunzipSync(readFileSync(`${CACHE(mode)}${file}`)),
			);
			const set = sites.get(visit.url)?.holdout ? "holdout" : "test";
			read++;
			for (const one of visit.looks) times[one.name]?.push(one.ms);
			const all = ways(visit.looks);
			const names = (list) => new Set(list.map((tech) => tech.name));
			const atLoad = names(all.load);
			// the popup always read the page again when it opened; what is new is
			// that it now also shows what the earlier looks found
			const popup = visit.looks.find((look) => look.name === "popup");
			const own = popup ? detect(popup.page, technologies, categories) : [];
			all["popup, with the earlier looks (over the popup's own look)"] = popup
				? all["load + 5s + popup"]
				: [];
			for (const [way, found] of Object.entries(all)) {
				const base = way.startsWith("popup, with") ? names(own) : atLoad;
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
						if (!missing.has(`${visit.url} ${name}`))
							missing.set(`${visit.url} ${name}`, {
								url: visit.url,
								name,
								way,
								wrong: rows.wrong.includes(name),
							});
			}
		}
		console.log(
			`\n${mode}: ${read} sites; reading the page took ${median(times.load)} ms at load and ${median(times["5s"])} ms 5 s later (medians)`,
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

// Cookies each vendor's own documentation names as set by its tag or
// server, by the name Prisharp's catalog gives the vendor.
const COOKIES = [
	[/^_ga$/, "Google Analytics"],
	[/^_gcl_au$/, "Google Ads"],
	[/^_fbp$/, "Facebook Pixel"],
	[/^_ttp$/, "TikTok Pixel"],
	[/^_scid$/, "Snap Pixel"],
	[/^_pin_unauth$/, "Pinterest Tag"],
	[/^_rdt_uuid$/, "Reddit Pixel"],
	[/^_uetsid$/, "Microsoft Advertising"],
	[/^_clck$/, "Microsoft Clarity"],
	[/^cto_bundle$/, "Criteo"],
	[/^hubspotutk$/, "HubSpot Analytics"],
	[/^_hjSession_/, "Hotjar"],
	[/^OptanonConsent$/, "OneTrust"],
	[/^_parsely_visitor$/, "Parse.ly"],
	[/^sailthru_visitor$/, "Sailthru"],
	[/^permutive-id$/, "Permutive"],
	[/^_mkto_trk$/, "Marketo"],
	[/^_yjsu_yjad$/, "Yahoo! JAPAN Ads"],
	[/^datadome$/, "DataDome"],
	[/^AWSALB(?:CORS)?$/, "Amazon Web Services"],
];

/** Whether the page itself could read a cookie from the jar. */
const readable = ({ domain, httpOnly }, url) => {
	// the address the visit ended on, after any redirect
	const host = new URL(url).hostname;
	const base = domain.replace(/^\./, "");
	return !httpOnly && (host === base || host.endsWith(`.${base}`));
};

/** What cookie names would add over load + 5s + popup, per run and set. */
function cookies() {
	const verdicts = json("../bench/verdicts.json");
	const sites = new Map(
		json("../bench/sites.json").map((site) => [site.url, site]),
	);
	for (const mode of MODES) {
		if (!existsSync(CACHE(mode))) continue;
		const totals = {};
		const lines = [];
		for (const file of readdirSync(CACHE(mode))) {
			const visit = JSON.parse(
				gunzipSync(readFileSync(`${CACHE(mode)}${file}`)),
			);
			const set = sites.get(visit.url)?.holdout ? "holdout" : "test";
			const found = new Set(
				ways(visit.looks)["load + 5s + popup"].map((tech) => tech.name),
			);
			const names = visit.jar
				.filter((cookie) => readable(cookie, visit.looks.at(-1).page.url))
				.map((cookie) => cookie.name);
			const added = new Map();
			for (const name of names)
				for (const [pattern, vendor] of COOKIES)
					if (pattern.test(name) && !found.has(vendor)) added.set(vendor, name);
			const rows = judge(
				[...added.keys()].map((name) => ({ name })),
				verdicts,
				visit.url,
			);
			const total = (totals[set] ??= {
				added: 0,
				right: 0,
				wrong: 0,
				unverified: 0,
			});
			total.added += added.size;
			for (const kind of ["right", "wrong", "unverified"]) {
				total[kind] += rows[kind].length;
				if (set === "test")
					for (const vendor of rows[kind])
						lines.push(
							`  ${kind}: ${visit.url} ${vendor} (cookie ${added.get(vendor)})`,
						);
			}
		}
		console.log(`\n${mode}: cookie names over load + 5s + popup`);
		for (const [set, total] of Object.entries(totals))
			console.log(`  ${set}: ${JSON.stringify(total)}`);
		for (const line of lines.sort()) console.log(line);
	}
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
