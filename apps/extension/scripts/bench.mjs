// The head-to-head: what Prisharp and Wappalyzer each find on a fixed set of
// sites, scored against verdicts checked by hand.
//
//   pnpm bench            visit every site in bench/sites.json with both, twice:
//                         once refusing cookie banners, once accepting them
//         --mode refused  only one of the two runs
//         --resume        carry on from the sites a stopped run saved
//   pnpm bench --score    score again from bench/results-*.json, after editing verdicts
//
// Each site in bench/sites.json has a group, such as "Small WordPress sites",
// and half of each group drawn from the crawl is a holdout: scored apart, and
// never read to write a new signal (scripts/crawl.mjs skips it).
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
// what each site loaded in each run, kept on this machine to check verdicts
const PAGES = (mode) => at(`../node_modules/.cache/bench/${mode}/`);
export const MODES = ["refused", "accepted"];
const RESULTS = (mode) => `${BENCH}results-${mode}.json`;

// The buttons of the consent tools most sites use, by their own ids and
// classes, then any button whose whole label says the same, in the languages
// of the test set. Labels are read in every frame, as some tools draw the
// banner in an iframe, and Playwright reads open shadow roots too.
const BUTTONS = {
	accepted: [
		"#onetrust-accept-btn-handler",
		"#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll",
		"#CybotCookiebotDialogBodyButtonAccept",
		"#didomi-notice-agree-button",
		".cky-btn-accept",
		".cmplz-accept",
		"[data-testid=uc-accept-all-button]",
		"#truste-consent-button",
		".osano-cm-accept-all",
		".qc-cmp2-summary-buttons button[mode=primary]",
		".fc-cta-consent",
		"#cookie_action_close_header",
		".moove-gdpr-infobar-allow-all",
	],
	refused: [
		"#onetrust-reject-all-handler",
		"#CybotCookiebotDialogBodyButtonDecline",
		"#didomi-notice-disagree-button",
		".cky-btn-reject",
		".cmplz-deny",
		"[data-testid=uc-deny-all-button]",
		"#truste-consent-required",
		".osano-cm-denyAll",
		".qc-cmp2-summary-buttons button[mode=secondary]",
		".fc-cta-do-not-consent",
		"#cookie_action_close_header_reject",
		".moove-gdpr-infobar-reject-btn",
	],
};
const LABELS = {
	accepted:
		/^\s*((accept|agree|consent)( all)?( cookies)?( (and|&) (continue|close))?|allow( all)?( cookies)?|i agree|i accept|got it|ok|okay|j'accepte|aceptar( todo)?|accetta( tutto)?|alles accepteren|akzeptieren und weiter|zustimmen und weiter|alle akzeptieren|akzeptieren|alle zulassen|zustimmen|accepter( tout)?|tout accepter|aceitar( todos)?( os cookies)?|aceito|concordo|принять( все)?|согласен|同意する|同意|すべて(の\s*cookie\s*を)?(受け入れる|許可する?)|接受(全部)?|全部接受|同意并继续|允许(所有)?)\s*$/i,
	refused:
		/^\s*((reject|decline|refuse|deny)( all)?( cookies)?( (and|&) (continue|close))?|continue without accepting|only (necessary|essential)( cookies)?|(use )?necessary cookies only|alle ablehnen|ablehnen|nur (notwendige|erforderliche)( cookies)?|tout refuser|refuser|rejeitar( todos)?( os cookies)?|recusar|отклонить( все)?|拒否する|すべて拒否|拒绝(全部)?|全部拒绝)\s*$/i,
};

/**
 * Looks for a cookie banner and clicks the button that refuses or accepts.
 * Returns whether a banner's button was seen, and the label clicked.
 */
export function consent(page, mode) {
	// a page that keeps its banner busy is given up on after 15 seconds
	return Promise.race([
		look(page, mode),
		new Promise((resolve) =>
			setTimeout(
				() => resolve({ banner: false, clicked: null, gaveUp: true }),
				15_000,
			),
		),
	]);
}

async function look(page, mode) {
	const other = mode === "accepted" ? "refused" : "accepted";
	let seen = false;
	for (const frame of page.frames()) {
		const candidates = [
			...BUTTONS[mode].map((selector) => ({ mine: true, selector })),
			...BUTTONS[other].map((selector) => ({ mine: false, selector })),
		];
		for (const { mine, selector } of candidates) {
			const button = frame.locator(selector).first();
			if (!(await button.isVisible({ timeout: 2000 }).catch(() => false)))
				continue;
			seen = true;
			if (!mine) continue;
			const label = (
				await button.innerText({ timeout: 2000 }).catch(() => "")
			).trim();
			if (
				await button.click({ timeout: 3000 }).then(
					() => true,
					() => false,
				)
			)
				return { banner: true, clicked: label || selector };
		}
		const buttons = frame.locator(
			"button, [role=button], a, input[type=button], input[type=submit]",
		);
		for (const [want, regex] of [
			[mode, LABELS[mode]],
			[other, LABELS[other]],
		]) {
			const button = buttons.filter({ hasText: regex }).first();
			if (!(await button.isVisible({ timeout: 2000 }).catch(() => false)))
				continue;
			seen = true;
			if (want !== mode) continue;
			const label = (
				await button.innerText({ timeout: 2000 }).catch(() => "")
			).trim();
			if (
				await button.click({ timeout: 3000 }).then(
					() => true,
					() => false,
				)
			)
				return { banner: true, clicked: label };
		}
	}
	return { banner: seen, clicked: null };
}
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

async function run(mode, resume) {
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
		mode,
		sites: {},
	};
	// --resume carries on from the sites a stopped run already saved
	if (resume && existsSync(at(RESULTS(mode)))) {
		const saved = json(RESULTS(mode));
		if (saved.wappalyzer === version) Object.assign(results.sites, saved.sites);
	}
	for (const { url } of json(`${BENCH}sites.json`)) {
		if (results.sites[url]) continue;
		// each site starts with no cookies, so one site's consent can't carry
		await context.clearCookies();
		const page = await context.newPage();
		// the headers of the first response from each host, to check verdicts
		// on files the page loaded from other hosts
		const hosts = {};
		page.on("response", (response) => {
			const host = new URL(response.url()).hostname;
			if (host && !hosts[host]) hosts[host] = response.headers();
		});
		try {
			// a page that never settles is given up on, not waited for
			const work = (async () => {
				await page.goto(url, { waitUntil: "load", timeout: 30_000 });
				// a banner is often drawn a moment after the page loads
				await page.waitForTimeout(3000);
				const cookies = await consent(page, mode);
				if (cookies.clicked) await page.waitForTimeout(2000);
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
				results.sites[url] = {
					consent: cookies,
					prisharp: named(ours),
					wappalyzer: named(theirs),
				};
				const globals = await page.evaluate(() =>
					Object.getOwnPropertyNames(window),
				);
				mkdirSync(PAGES(mode), { recursive: true });
				writeFileSync(
					`${PAGES(mode)}${new URL(url).hostname}.json`,
					JSON.stringify({
						url,
						date: results.date,
						mode,
						consent: cookies,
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
					`${url}: Prisharp ${ours.length}, Wappalyzer ${theirs.length}${cookies.clicked ? `, clicked "${cookies.clicked}"` : cookies.banner ? ", banner not clicked" : ""}`,
				);
			})();
			work.catch(() => {});
			await Promise.race([
				work,
				new Promise((_, reject) =>
					setTimeout(() => reject(new Error("took over 120 seconds")), 120_000),
				),
			]);
		} catch (error) {
			results.sites[url] = { error: String(error.message).split("\n")[0] };
			console.log(`${url}: ${results.sites[url].error}`);
		}
		await Promise.race([
			page.close().catch(() => {}),
			new Promise((resolve) => setTimeout(resolve, 10_000)),
		]);
		// saved after each site, so a stopped run can resume
		writeFileSync(
			at(RESULTS(mode)),
			`${JSON.stringify(results, null, "\t")}\n`,
		);
	}
	await context.close();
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
		// what the hand audit saw on the page and neither tool found: missed by both
		for (const [name, verdict] of Object.entries(verdicts[url] ?? {}))
			if (
				verdict.audit &&
				verdict.verdict === "present" &&
				!byKey.has(key(name))
			)
				byKey.set(key(name), { url, name });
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

/** Each site's group and set, from bench/sites.json, by its URL. */
const groups = (sites) =>
	new Map(
		sites.map(({ url, group, holdout }) => [
			url,
			{ group, set: holdout ? "holdout" : "test" },
		]),
	);

/** The score of each group, in each set, in the order the groups are listed. */
export function byGroup(rows, sites) {
	const of = groups(sites);
	const names = [...new Set(sites.map((site) => site.group))];
	const out = [];
	for (const name of names)
		for (const set of ["test", "holdout"]) {
			const urls = sites
				.filter((site) => site.group === name)
				.filter((site) => (site.holdout ? "holdout" : "test") === set)
				.map((site) => site.url);
			if (!urls.length) continue;
			const mine = rows.filter(
				(row) =>
					of.get(row.url)?.group === name && of.get(row.url)?.set === set,
			);
			out.push({ group: name, set, sites: urls.length, score: score(mine) });
		}
	return out;
}

const versionsOf = ({ versions }) =>
	versions.checked
		? `${percent(versions.correct / versions.checked)} (${versions.correct} of ${versions.checked})`
		: "–";

function report(runs, verdicts, aliases) {
	const sites = json(`${BENCH}sites.json`);
	const of = groups(sites);
	const judged = runs.map((results) => ({
		results,
		rows: judge(results, verdicts, aliases, technologies),
	}));
	const line = (name, tool) =>
		[
			name,
			percent(tool.precision),
			percent(tool.recall),
			tool.right,
			tool.wrong,
			tool.missed,
			versionsOf(tool),
			tool.versions.reported - tool.versions.checked,
			tool.unverified,
		].map(String);
	const head = [
		"Run",
		"Precision",
		"Recall",
		"Right",
		"Wrong",
		"Missed",
		"Versions right",
		"Versions unchecked",
		"Unverified",
	];
	const first = judged[0].results;
	const lines = [
		"# Head-to-head",
		"",
		"What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), judged against verdicts checked by hand in [`verdicts.json`](verdicts.json), by the rules in [`DEFINITIONS.md`](DEFINITIONS.md). Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted. How the sites were picked, and the hand audit, are in [`SITES.md`](SITES.md).",
		"",
		`Run on ${first.date}, Prisharp ${json("../manifest.json").version} against Wappalyzer ${first.wappalyzer}. Each site was opened twice, once refusing its cookie banner and once accepting it.`,
		"",
	];
	for (const { results } of judged) {
		const all = Object.values(results.sites);
		const opened = all.filter((site) => !site.error);
		const banners = opened.filter((site) => site.consent?.banner).length;
		const clicked = opened.filter((site) => site.consent?.clicked).length;
		const gaveUp = opened.filter((site) => site.consent?.gaveUp).length;
		lines.push(
			`- **Cookies ${results.mode}:** ${opened.length} of ${all.length} sites opened. A banner's button was seen on ${banners} of them, and the "${results.mode === "accepted" ? "accept" : "refuse"}" button clicked on ${clicked}. The search for a banner was given up on after 15 seconds on ${gaveUp}.`,
		);
	}
	lines.push("", "## Test set and holdout", "");
	for (const set of ["test", "holdout"]) {
		const body = [];
		for (const { results, rows } of judged) {
			const total = score(rows.filter((row) => of.get(row.url)?.set === set));
			body.push(
				line(`Prisharp, cookies ${results.mode}`, total.prisharp),
				line(`Wappalyzer, cookies ${results.mode}`, total.wappalyzer),
			);
		}
		const count = sites.filter(
			(site) => (site.holdout ? "holdout" : "test") === set,
		).length;
		lines.push(
			`### ${set === "test" ? "Test set" : "Holdout"}: ${count} sites`,
			"",
			...table(head, body),
			"",
		);
	}
	lines.push(
		"- **Precision:** right ÷ (right + wrong).",
		"- **Recall:** right ÷ everything confirmed present: what at least one tool found, and on the 15 audited sites, what the audit saw that neither found.",
		"- **Right:** found, and confirmed present.",
		"- **Wrong:** found, and confirmed absent: a false positive.",
		"- **Missed:** confirmed present, and not found: a false negative.",
		"- **Versions right:** reported versions that match the one the page shows, of those checked.",
		"- **Unverified:** found, with no verdict that has evidence yet. Left out of every score.",
		"",
		"## By group",
		"",
	);
	for (const { results, rows } of judged) {
		lines.push(
			`### Cookies ${results.mode}`,
			"",
			...table(
				[
					"Group",
					"Set",
					"Sites",
					"Prisharp precision",
					"Prisharp recall",
					"Wappalyzer precision",
					"Wappalyzer recall",
					"Unverified",
				],
				byGroup(rows, sites).map(({ group, set, sites: count, score: s }) =>
					[
						group,
						set,
						count,
						percent(s.prisharp.precision),
						percent(s.prisharp.recall),
						percent(s.wappalyzer.precision),
						percent(s.wappalyzer.recall),
						s.prisharp.unverified + s.wappalyzer.unverified,
					].map(String),
				),
			),
			"",
		);
	}
	const { rows: refused } = judged[0];
	lines.push(
		`## By category, cookies ${judged[0].results.mode}`,
		"",
		...table(
			[
				"Category",
				"Prisharp precision",
				"Prisharp recall",
				"Wappalyzer precision",
				"Wappalyzer recall",
			],
			byCategory(refused).map(([name, { prisharp, wappalyzer }]) => [
				name,
				percent(prisharp.precision),
				percent(prisharp.recall),
				percent(wappalyzer.precision),
				percent(wappalyzer.recall),
			]),
		),
		"",
	);
	for (const { results, rows } of judged) {
		const total = score(rows);
		for (const [tool, name] of [
			["prisharp", "Prisharp"],
			["wappalyzer", "Wappalyzer"],
		]) {
			const { falsePositives, falseNegatives } = total[tool];
			lines.push(
				`## ${name}, cookies ${results.mode}: false positives`,
				"",
				...(falsePositives.length ? listed(falsePositives) : ["None."]),
				"",
				`## ${name}, cookies ${results.mode}: false negatives`,
				"",
				...(falseNegatives.length ? listed(falseNegatives) : ["None."]),
				"",
			);
		}
	}
	const unverified = new Map();
	for (const { rows } of judged)
		for (const row of rows.filter((one) => one.verdict === "unverified"))
			unverified.set(`${row.url} ${row.name}`, row);
	lines.push(
		"## Unverified",
		"",
		...(unverified.size ? listed([...unverified.values()]) : ["None."]),
		"",
		"## By site",
		"",
		"Each tool's findings with cookies refused, then accepted.",
		"",
	);
	const mark = (value) =>
		value === undefined ? "" : value === true ? "✓" : value;
	for (const { url } of sites) {
		const { group, set } = of.get(url);
		lines.push(
			`### ${url}`,
			"",
			`${group}, ${set === "holdout" ? "holdout" : "test set"}.`,
			"",
		);
		const errors = judged
			.map(({ results }) =>
				results.sites[url]?.error
					? `Couldn't be opened with cookies ${results.mode}: ${results.sites[url].error}`
					: undefined,
			)
			.filter(Boolean);
		if (errors.length) lines.push(...errors, "");
		const names = new Map();
		for (const [index, { rows }] of judged.entries())
			for (const row of rows.filter((one) => one.url === url)) {
				const merged = names.get(row.name) ?? {
					name: row.name,
					verdict: row.verdict,
					runs: [],
				};
				merged.runs[index] = row;
				names.set(row.name, merged);
			}
		if (!names.size) continue;
		lines.push(
			...table(
				[
					"Technology",
					...judged.flatMap(({ results }) => [
						`Prisharp, ${results.mode}`,
						`Wappalyzer, ${results.mode}`,
					]),
					"Verdict",
				],
				[...names.values()].map((merged) => [
					merged.name,
					...judged.flatMap((_, index) => [
						mark(merged.runs[index]?.prisharp),
						mark(merged.runs[index]?.wappalyzer),
					]),
					merged.verdict,
				]),
			),
			"",
		);
	}
	writeFileSync(at(`${BENCH}README.md`), lines.join("\n"));
	const brief = (tool) =>
		Object.fromEntries(
			Object.entries(tool).filter(([name]) => !name.startsWith("false")),
		);
	for (const { results, rows } of judged) {
		const total = score(rows);
		console.log(results.mode, {
			prisharp: brief(total.prisharp),
			wappalyzer: brief(total.wappalyzer),
		});
	}
	console.log(`${unverified.size} findings unverified.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	const args = process.argv.slice(2);
	const only = args.includes("--mode")
		? args[args.indexOf("--mode") + 1]
		: undefined;
	if (!args.includes("--score"))
		for (const mode of MODES.filter((one) => !only || one === only))
			await run(mode, args.includes("--resume"));
	report(
		MODES.filter((mode) => existsSync(at(RESULTS(mode)))).map((mode) =>
			json(RESULTS(mode)),
		),
		json(`${BENCH}verdicts.json`),
		json(`${BENCH}aliases.json`),
	);
}
