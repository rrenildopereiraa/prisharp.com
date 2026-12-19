// The head-to-head: what Prisharp and Wappalyzer each find on a fixed set of
// sites, scored against verdicts checked by hand.
//
//   pnpm bench            visit every site in bench/sites.json with both, then score
//   pnpm bench --score    score again from bench/results.json, after editing verdicts
//
// Wappalyzer is only run and compared against, never copied: its fingerprints
// are not read, and the extension is downloaded from the Chrome Web Store into
// node_modules/.cache on each machine, never committed. The owner accepted its
// terms for this, and its tracking is turned off, so it sends nothing back.
//
// Every finding is judged by a verdict in bench/verdicts.json: "present",
// "absent" or "out of scope", with the evidence it rests on and the date it was
// checked. A finding with no verdict, or one with no evidence, is unverified:
// listed by name and left out of the score. Agreement between the two tools
// counts for nothing. bench/DEFINITIONS.md has the rules each verdict follows.
// Verdicts under "*" hold on every site.
//
// bench/aliases.json maps a Wappalyzer name to Prisharp's, where the two name
// the same technology differently: "Google Font API" is Google Fonts.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { unzipSync } from "fflate";
import { collect } from "../src/page/collect.js";
import { detect, probes } from "../src/engine/detect.js";
import { categories, technologies } from "../src/catalog/catalog.js";

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const json = (path) => JSON.parse(readFileSync(at(path), "utf8"));

const BENCH = "../bench/";
const CACHE = at("../node_modules/.cache/wappalyzer/");
// what each site loaded, kept on this machine to check verdicts against
const PAGES = at("../node_modules/.cache/bench/");
const WAPPALYZER = "gppongmhjkpfnbhagpmjfkannfbllamg";

/** A name both tools would write the same way: "Next.js" and "Nextjs" match. */
export const key = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "");

// Wappalyzer's latest build from the Chrome Web Store, unpacked once a day.
async function wappalyzer() {
	const day = 24 * 60 * 60 * 1000;
	if (existsSync(`${CACHE}manifest.json`) && Date.now() - fetched() < day)
		return CACHE;
	const response = await fetch(
		`https://clients2.google.com/service/update2/crx?response=redirect&prodversion=140.0&acceptformat=crx3&x=id%3D${WAPPALYZER}%26uc`,
	);
	if (!response.ok)
		throw new Error(`Wappalyzer download failed: ${response.status}`);
	const crx = new Uint8Array(await response.arrayBuffer());
	// a CRX3 is "Cr24", its version and the length of its header, then a zip
	const header = new DataView(crx.buffer).getUint32(8, true);
	const files = unzipSync(crx.subarray(12 + header));
	for (const [name, data] of Object.entries(files)) {
		if (name.endsWith("/")) continue;
		const path = `${CACHE}${name}`;
		mkdirSync(path.slice(0, path.lastIndexOf("/")), { recursive: true });
		writeFileSync(path, data);
	}
	writeFileSync(`${CACHE}.fetched`, JSON.stringify(Date.now()));
	return CACHE;
}

// when Wappalyzer was last downloaded
function fetched() {
	try {
		return JSON.parse(readFileSync(`${CACHE}.fetched`, "utf8"));
	} catch {
		return 0;
	}
}

const named = (found) =>
	found.map(({ name, version }) => (version ? { name, version } : { name }));

// Wappalyzer keeps working on a page after it loads: wait until its findings
// hold still for three seconds, or fifteen have gone by.
async function settle(read) {
	let last = "";
	let still = 0;
	let found = [];
	for (let second = 0; second < 15 && still < 3; second++) {
		await new Promise((resolve) => setTimeout(resolve, 1000));
		found = await read();
		const now = JSON.stringify(found);
		still = now === last ? still + 1 : 0;
		last = now;
	}
	return found;
}

async function run() {
	const { chromium } = await import("playwright");
	const extension = await wappalyzer();
	const context = await chromium.launchPersistentContext("", {
		channel: "chromium",
		headless: true,
		args: [
			`--disable-extensions-except=${extension}`,
			`--load-extension=${extension}`,
		],
	});
	const worker =
		context.serviceWorkers()[0] ??
		(await context.waitForEvent("serviceworker"));
	await worker.evaluate(() =>
		chrome.storage.local.set({
			tracking: false,
			termsAccepted: true,
			upgradeMessage: false,
		}),
	);
	const version = await worker.evaluate(
		() => chrome.runtime.getManifest().version,
	);

	const results = {
		wappalyzer: version,
		date: new Date().toISOString().slice(0, 10),
		sites: {},
	};
	for (const { url } of json(`${BENCH}sites.json`)) {
		const page = await context.newPage();
		// the headers of the first response from each host, to check verdicts
		// on files the page loaded from other hosts
		const hosts = {};
		page.on("response", (response) => {
			const host = new URL(response.url()).hostname;
			if (host && !hosts[host]) hosts[host] = response.headers();
		});
		try {
			await page.goto(url, { waitUntil: "load", timeout: 30_000 });
			const theirs = await settle(() =>
				worker.evaluate(async (address) => {
					const tab = (await chrome.tabs.query({})).find(
						(tab) => tab.url === address,
					);
					if (!tab) return [];
					// Driver is Wappalyzer's own, in its service worker's global scope
					// eslint-disable-next-line no-undef
					const found = await Driver.getDetectionsForTab(tab);
					return found
						.map(({ name, version }) => ({ name, version }))
						.sort((a, b) => a.name.localeCompare(b.name));
				}, page.url()),
			);
			const snapshot = await page.evaluate(collect, probes(technologies));
			const ours = detect(snapshot, technologies, categories);
			results.sites[url] = { prisharp: named(ours), wappalyzer: named(theirs) };
			const globals = await page.evaluate(() =>
				Object.getOwnPropertyNames(window),
			);
			mkdirSync(PAGES, { recursive: true });
			writeFileSync(
				`${PAGES}${new URL(url).hostname}.json`,
				JSON.stringify({
					url,
					date: results.date,
					globals,
					resources: snapshot.resources,
					headers: snapshot.headers,
					hosts,
					meta: snapshot.meta,
					html: snapshot.html,
					evidence: Object.fromEntries(
						ours.map(({ name, evidence }) => [
							name,
							// what each finding rests on, and where: the file, and the
							// text around the match
							evidence.map(({ kind, text, value, where }) => ({
								line: `${kind}: ${text}${value ? ` = ${value}` : ""}`,
								...(where?.from && {
									from: where.from,
									quote: `${where.before ?? ""}${where.match ?? ""}${where.after ?? ""}`,
								}),
							})),
						]),
					),
				}),
			);
			console.log(
				`${url}: Prisharp ${ours.length}, Wappalyzer ${theirs.length}`,
			);
		} catch (error) {
			results.sites[url] = { error: String(error.message).split("\n")[0] };
			console.log(`${url}: ${results.sites[url].error}`);
		}
		await page.close();
	}
	await context.close();
	writeFileSync(
		at(`${BENCH}results.json`),
		`${JSON.stringify(results, null, "\t")}\n`,
	);
}

/** A verdict that counts: one with evidence. Anything else is unverified. */
const settled = (verdict) =>
	verdict?.evidence &&
	["present", "absent", "out of scope"].includes(verdict.verdict)
		? verdict
		: undefined;

/** Each site's findings, matched across the two tools and given their verdict. */
export function judge(results, verdicts, aliases, catalog = []) {
	const category = new Map(
		catalog.map((tech) => [key(tech.name), tech.category]),
	);
	const rows = [];
	for (const [url, site] of Object.entries(results.sites)) {
		if (site.error) continue;
		const byKey = new Map();
		const add = (tool, { name, version }) => {
			const id = key(aliases[name] ?? name);
			const row = byKey.get(id) ?? { url, name: aliases[name] ?? name };
			row[tool] = version ?? true;
			byKey.set(id, row);
		};
		for (const found of site.prisharp) add("prisharp", found);
		for (const found of site.wappalyzer) add("wappalyzer", found);
		for (const row of byKey.values()) {
			// a verdict for this site, or one for every site under "*"
			const verdict = settled(
				verdicts[url]?.[row.name] ?? verdicts["*"]?.[row.name],
			);
			row.verdict = verdict?.verdict ?? "unverified";
			if (verdict?.version) row.version = verdict.version;
			row.category =
				category.get(key(row.name)) ?? verdict?.category ?? "Other";
			rows.push(row);
		}
	}
	return rows;
}

/** A reported version matches the one the page shows, or is the start of it. */
export const matches = (reported, shown) => {
	const bare = reported.replace(/^v/, "");
	return bare === shown || shown.startsWith(`${bare}.`);
};

// a label such as "GA4" is not a version
const isVersion = (value) => typeof value === "string" && /^v?\d/.test(value);

const ratio = (part, whole) => (whole ? part / whole : undefined);

/** Each tool's right, wrong, missed and unverified findings, from judged rows. */
export function score(rows) {
	const tally = (tool) => {
		const found = rows.filter((row) => row[tool]);
		const right = found.filter((row) => row.verdict === "present");
		const wrong = found.filter((row) => row.verdict === "absent");
		const missed = rows.filter(
			(row) => !row[tool] && row.verdict === "present",
		);
		const versions = right.filter((row) => isVersion(row[tool]));
		const checked = versions.filter((row) => row.version);
		const correct = checked.filter((row) => matches(row[tool], row.version));
		return {
			right: right.length,
			wrong: wrong.length,
			missed: missed.length,
			unverified: found.filter((row) => row.verdict === "unverified").length,
			precision: ratio(right.length, right.length + wrong.length),
			recall: ratio(right.length, right.length + missed.length),
			versions: {
				reported: found.filter((row) => isVersion(row[tool])).length,
				checked: checked.length,
				correct: correct.length,
			},
			falsePositives: wrong,
			falseNegatives: missed,
		};
	};
	return { prisharp: tally("prisharp"), wappalyzer: tally("wappalyzer") };
}

/** The score of each category, by its name. */
export function byCategory(rows) {
	const names = [...new Set(rows.map((row) => row.category))].toSorted((a, b) =>
		a.localeCompare(b),
	);
	return names.map((name) => [
		name,
		score(rows.filter((row) => row.category === name)),
	]);
}

// A Markdown table with its columns padded, as the formatter writes one.
function table(head, body) {
	const all = [head, ...body];
	const widths = head.map((_, column) =>
		Math.max(3, ...all.map((row) => row[column].length)),
	);
	const line = (row) =>
		`| ${row.map((cell, column) => cell.padEnd(widths[column])).join(" | ")} |`;
	return [
		line(head),
		`| ${widths.map((width) => "-".repeat(width)).join(" | ")} |`,
		...body.map(line),
	];
}

const percent = (value) =>
	value === undefined ? "–" : `${(value * 100).toFixed(1)}%`;

// "Fastly (bbc.com, etsy.com)": each name once, with the sites it's on
function listed(rows) {
	const sites = new Map();
	for (const row of rows) {
		const host = new URL(row.url).hostname.replace(/^www\./, "");
		sites.set(row.name, [...(sites.get(row.name) ?? []), host]);
	}
	return [...sites]
		.sort(([a], [b]) => a.localeCompare(b))
		.map(([name, hosts]) => `- ${name} (${hosts.join(", ")})`);
}

function report(results, rows) {
	const total = score(rows);
	const sites = Object.values(results.sites);
	const opened = sites.filter((site) => !site.error).length;
	const versions = ({ versions }) =>
		versions.checked
			? `${percent(versions.correct / versions.checked)} (${versions.correct} of ${versions.checked})`
			: "–";
	const line = (name, tool) =>
		[
			name,
			percent(tool.precision),
			percent(tool.recall),
			tool.right,
			tool.wrong,
			tool.missed,
			versions(tool),
			tool.versions.reported - tool.versions.checked,
			tool.unverified,
		].map(String);
	const head = [
		"Tool",
		"Precision",
		"Recall",
		"Right",
		"Wrong",
		"Missed",
		"Versions right",
		"Versions unchecked",
		"Unverified",
	];
	const unverified = rows.filter((row) => row.verdict === "unverified");
	const lines = [
		"# Head-to-head",
		"",
		"What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), judged against verdicts checked by hand in [`verdicts.json`](verdicts.json), by the rules in [`DEFINITIONS.md`](DEFINITIONS.md). Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.",
		"",
		`Run on ${results.date}, Prisharp ${json("../manifest.json").version} against Wappalyzer ${results.wappalyzer}, on ${opened} of ${sites.length} sites${opened < sites.length ? " (the rest couldn't be opened)" : ""}.`,
		"",
		...table(head, [
			line("Prisharp", total.prisharp),
			line("Wappalyzer", total.wappalyzer),
		]),
		"",
		"- **Precision:** right ÷ (right + wrong).",
		"- **Recall:** right ÷ everything confirmed present, which holds only what at least one tool found.",
		"- **Right:** found, and confirmed present.",
		"- **Wrong:** found, and confirmed absent: a false positive.",
		"- **Missed:** confirmed present, and not found: a false negative.",
		"- **Versions right:** reported versions that match the one the page shows, of those checked.",
		"- **Unverified:** found, with no verdict that has evidence yet. Left out of every score.",
		"",
		"## By category",
		"",
		...table(
			[
				"Category",
				"Prisharp precision",
				"Prisharp recall",
				"Wappalyzer precision",
				"Wappalyzer recall",
			],
			byCategory(rows).map(([name, { prisharp, wappalyzer }]) => [
				name,
				percent(prisharp.precision),
				percent(prisharp.recall),
				percent(wappalyzer.precision),
				percent(wappalyzer.recall),
			]),
		),
		"",
	];
	for (const [tool, name] of [
		["prisharp", "Prisharp"],
		["wappalyzer", "Wappalyzer"],
	]) {
		const { falsePositives, falseNegatives } = total[tool];
		lines.push(
			`## ${name}: false positives`,
			"",
			...(falsePositives.length ? listed(falsePositives) : ["None."]),
			"",
			`## ${name}: false negatives`,
			"",
			...(falseNegatives.length ? listed(falseNegatives) : ["None."]),
			"",
		);
	}
	lines.push(
		"## Unverified",
		"",
		...(unverified.length ? listed(unverified) : ["None."]),
		"",
		"## By site",
		"",
	);
	for (const [url, site] of Object.entries(results.sites)) {
		lines.push(`### ${url}`, "");
		if (site.error) {
			lines.push(`Couldn't be opened: ${site.error}`, "");
			continue;
		}
		const mark = (value) =>
			value === undefined ? "" : value === true ? "✓" : value;
		lines.push(
			...table(
				["Technology", "Prisharp", "Wappalyzer", "Verdict"],
				rows
					.filter((row) => row.url === url)
					.map((row) => [
						row.name,
						mark(row.prisharp),
						mark(row.wappalyzer),
						row.verdict,
					]),
			),
		);
		lines.push("");
	}
	writeFileSync(at(`${BENCH}README.md`), lines.join("\n"));
	// the score without the rows behind it
	const brief = (tool) =>
		Object.fromEntries(
			Object.entries(tool).filter(([name]) => !name.startsWith("false")),
		);
	console.log({
		prisharp: brief(total.prisharp),
		wappalyzer: brief(total.wappalyzer),
		unverified: unverified.length,
	});
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!process.argv.includes("--score")) await run();
	const results = json(`${BENCH}results.json`);
	report(
		results,
		judge(
			results,
			json(`${BENCH}verdicts.json`),
			json(`${BENCH}aliases.json`),
			technologies,
		),
	);
}
