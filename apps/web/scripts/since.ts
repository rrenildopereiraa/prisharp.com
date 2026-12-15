// Works out the release each technology first shipped in, for the docs'
// "Newly added" and "Dev only". `pnpm since` writes it to src/docs/since.json,
// which the docs read; the site's own build has no git history to ask.
//
// The releases since.json already has stay as they are: this repository's
// history begins after 1.4.0, so it can't tell them apart. A release it
// doesn't have yet is worked out from the catalog as it stood at that release:
// its `v<version>` tag, if there is one, else the commit that gave the
// changelog its heading, else the working tree before that commit is made.
//
// Run it whenever CHANGELOG.md gets a new release. A test fails until then.

import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../../", import.meta.url));
// where the catalog is now, and where it was before it moved
const CATALOG = "apps/extension/src/catalog/catalog.js";
const CATALOGS = [CATALOG, "apps/extension/src/technologies.js"];
export const CHANGELOG = `${ROOT}CHANGELOG.md`;
export const SINCE = fileURLToPath(
	new URL("../src/docs/since.json", import.meta.url),
);

/** Each technology's id, first release first: `{ "1.0.0": [ids] }`. */
export type Since = Record<string, string[]>;

/** The releases in CHANGELOG.md, oldest first, without Unreleased. */
export const releases = (changelog: string) =>
	[...changelog.matchAll(/^## \[(\d+\.\d+\.\d+)\]/gm)]
		.map((match) => match[1])
		.reverse();

const git = (...args: string[]) =>
	execFileSync("git", args, { cwd: ROOT, encoding: "utf8" }).trim();

/** Whether this checkout has the history to work it out. */
export function hasHistory() {
	try {
		return git("rev-parse", "--is-shallow-repository") === "false";
	} catch {
		return false;
	}
}

/** The commit a release is, or undefined while it's only in the working tree. */
function release(version: string) {
	try {
		return git("rev-parse", "--verify", "--quiet", `v${version}^{commit}`);
	} catch {
		const commits = git(
			"log",
			"--format=%H",
			"--reverse",
			`-S## [${version}]`,
			"--",
			"CHANGELOG.md",
		);
		return commits.split("\n").find(Boolean);
	}
}

const ids = (source: string) =>
	[...source.matchAll(/^\t\tid: "([^"]+)"/gm)].map((match) => match[1]);

/** The catalog as it stood at a commit, at whichever path it had then. */
function at(commit: string) {
	for (const path of CATALOGS) {
		// empty, where git show would fail, when the commit has no file there
		if (git("ls-tree", "--name-only", commit, "--", path)) {
			return git("show", `${commit}:${path}`);
		}
	}
	throw new Error(`no catalog at ${commit}`);
}

/**
 * Each technology by the first release it's in: the ones `recorded` already
 * has, then each release after them, oldest first, from `catalogAt`, the ids
 * in the catalog at that release. Technologies taken out since are left out.
 */
export function extend(
	recorded: Since,
	versions: string[],
	catalogAt: (version: string) => string[],
	current: string[],
): Since {
	const now = new Set(current);
	const result: Since = {};
	const seen = new Set<string>();
	for (const version of versions) {
		const added =
			version in recorded
				? recorded[version].filter((id) => now.has(id))
				: catalogAt(version).filter((id) => now.has(id) && !seen.has(id));
		for (const id of added) seen.add(id);
		if (added.length > 0) result[version] = added;
	}
	return result;
}

/** since.json, with every release in CHANGELOG.md it doesn't have yet. */
export function since(): Since {
	const recorded: Since = JSON.parse(readFileSync(SINCE, "utf8"));
	const current = readFileSync(`${ROOT}${CATALOG}`, "utf8");
	return extend(
		recorded,
		releases(readFileSync(CHANGELOG, "utf8")),
		(version) => {
			const commit = release(version);
			return ids(commit ? at(commit) : current);
		},
		ids(current),
	);
}

export const format = (data: Since) => `${JSON.stringify(data, null, "\t")}\n`;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	if (!hasHistory()) {
		console.error("Needs the full git history: git fetch --unshallow");
		process.exit(1);
	}
	writeFileSync(SINCE, format(since()));
}
