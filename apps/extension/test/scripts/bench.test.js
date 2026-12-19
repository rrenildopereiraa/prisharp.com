import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import {
	byCategory,
	byGroup,
	judge,
	key,
	matches,
	score,
} from "../../scripts/bench.mjs";

const results = {
	sites: {
		"https://a.example/": {
			prisharp: [{ name: "Next.js", version: "15.0.0" }, { name: "Tailwind" }],
			wappalyzer: [
				{ name: "Nextjs", version: "15" },
				{ name: "HTTP/3" },
				{ name: "jQuery" },
				{ name: "Varnish" },
			],
		},
		"https://b.example/": { error: "timed out" },
	},
};

const checked = "2026-12-19";
const verdicts = {
	"*": {
		"HTTP/3": {
			verdict: "out of scope",
			evidence: "Not a technology",
			checked,
		},
	},
	"https://a.example/": {
		"Next.js": {
			verdict: "present",
			evidence: "global window.next.version = 15.0.0",
			version: "15.0.0",
			checked,
		},
		Tailwind: { verdict: "present", evidence: 'markup class="flex"', checked },
		jQuery: {
			verdict: "absent",
			evidence: "no jquery file or global",
			checked,
		},
		// no evidence: stays unverified
		Varnish: { verdict: "present", checked },
	},
};

const catalog = [
	{ name: "Next.js", category: "App framework" },
	{ name: "Tailwind", category: "CSS framework" },
];

test("the same technology matches across the two tools' spellings", () => {
	assert.equal(key("Next.js"), key("Nextjs"));
	const rows = judge(results, {}, {});
	const next = rows.find((row) => row.name === "Next.js");
	assert.equal(next.prisharp, "15.0.0");
	assert.equal(next.wappalyzer, "15");
	assert.equal(rows.length, 5, "a site that couldn't be opened has no rows");
});

test("agreement between the tools is not a verdict", () => {
	const rows = judge(results, {}, {});
	assert.ok(rows.every((row) => row.verdict === "unverified"));
	const total = score(rows);
	assert.equal(total.prisharp.right, 0);
	assert.equal(total.prisharp.unverified, 2);
	assert.equal(total.wappalyzer.unverified, 4);
	assert.equal(total.prisharp.precision, undefined, "nothing to divide by");
});

test("a verdict without evidence leaves the finding unverified", () => {
	const rows = judge(results, verdicts, {});
	assert.equal(
		rows.find((row) => row.name === "Varnish").verdict,
		"unverified",
	);
	assert.equal(
		rows.find((row) => row.name === "HTTP/3").verdict,
		"out of scope",
	);
});

test("precision, recall and versions for each tool", () => {
	const total = score(judge(results, verdicts, {}));
	assert.equal(total.prisharp.right, 2);
	assert.equal(total.prisharp.wrong, 0);
	assert.equal(total.prisharp.missed, 0);
	assert.equal(total.prisharp.precision, 1);
	assert.equal(total.prisharp.recall, 1);
	assert.deepEqual(total.prisharp.versions, {
		reported: 1,
		checked: 1,
		correct: 1,
	});

	assert.equal(total.wappalyzer.right, 1);
	assert.equal(total.wappalyzer.wrong, 1);
	assert.equal(total.wappalyzer.missed, 1);
	assert.equal(total.wappalyzer.unverified, 1, "Varnish");
	assert.equal(total.wappalyzer.precision, 0.5);
	assert.equal(total.wappalyzer.recall, 0.5);
	assert.deepEqual(
		total.wappalyzer.falsePositives.map((row) => row.name),
		["jQuery"],
	);
	assert.deepEqual(
		total.wappalyzer.falseNegatives.map((row) => row.name),
		["Tailwind"],
	);
	assert.equal(
		total.wappalyzer.versions.correct,
		1,
		"15 is the start of 15.0.0",
	);
});

test("a reported version matches the one shown, or its start", () => {
	assert.ok(matches("15", "15.0.0"));
	assert.ok(matches("15.0.0", "15.0.0"));
	assert.ok(!matches("1", "15.0.0"));
	assert.ok(!matches("GA4", "15.0.0"));
});

test("each category is scored on its own, from the catalog or the verdict", () => {
	const categories = Object.fromEntries(
		byCategory(judge(results, verdicts, {}, catalog)),
	);
	assert.equal(categories["CSS framework"].wappalyzer.recall, 0);
	assert.equal(categories["App framework"].wappalyzer.recall, 1);
	assert.ok(categories.Other, "jQuery is outside this catalog");
});

test("a verdict under * holds on every site, and aliases join two names", () => {
	const rows = judge(results, verdicts, { Nextjs: "Next.js" });
	assert.equal(rows.filter((row) => row.name === "Next.js").length, 1);
});

test("what the hand audit saw and neither tool found is missed by both", () => {
	const audited = {
		...verdicts,
		"https://a.example/": {
			...verdicts["https://a.example/"],
			Stimulus: {
				verdict: "present",
				evidence: "markup data-controller",
				audit: true,
				checked,
			},
		},
	};
	const total = score(judge(results, audited, {}));
	assert.equal(total.prisharp.missed, 1);
	assert.equal(total.wappalyzer.missed, 2, "Tailwind and Stimulus");
});

test("each group is scored apart in the test set and the holdout", () => {
	const sites = [
		{ url: "https://a.example/", group: "Docs" },
		{ url: "https://b.example/", group: "Docs", holdout: true },
	];
	const groups = byGroup(judge(results, verdicts, {}), sites);
	assert.deepEqual(
		groups.map(({ group, set, sites: count }) => [group, set, count]),
		[
			["Docs", "test", 1],
			["Docs", "holdout", 1],
		],
	);
	assert.equal(groups[0].score.prisharp.right, 2);
	assert.equal(groups[1].score.prisharp.right, 0);
});
