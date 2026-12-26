// Keeps the saved crawl between sessions, in the private repository
// prisharp/crawl, cloned next to this one.
//
//   pnpm crawl:keep       pack the saved sites not yet kept, then commit and push
//                         them, with shown.json when a report changed it
//   pnpm crawl:restore    clone the repository if it's missing, pull, and unpack
//                         every kept site not on this machine
//
// The sites are packed in pieces, each a tar of the pages as plain JSON,
// compressed with xz: sites load many of the same files, so a piece holds
// them once. A piece stays under GitHub's 100 MB limit for one file, and each
// push holds a few pieces, under its 2 GB limit for one push. pieces.json
// lists which sites each piece holds, so a site is packed once.

import { execFileSync } from "node:child_process";
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { gunzipSync, gzipSync } from "node:zlib";
import { PAGES, saved } from "./crawl.mjs";
import { STORE } from "./shown.mjs";

const REMOTE = "https://github.com/prisharp/crawl";
const INDEX = join(STORE, "pieces.json");
// plain JSON in one piece: about 14 to 1 under xz, so about 40 MB packed
const PIECE = 550_000_000;
// pieces in one push: well under 2 GB
const PUSH = 12;

// commits name the owner's GitHub noreply address, as GitHub turns down a push
// that shows a private one
const NOREPLY = "366135235+rrenildopereiraa@users.noreply.github.com";
const run = (command, args, options = {}) =>
	execFileSync(command, args, {
		stdio: "inherit",
		env: {
			...process.env,
			GIT_AUTHOR_EMAIL: NOREPLY,
			GIT_COMMITTER_EMAIL: NOREPLY,
		},
		...options,
	});
const git = (...args) => run("git", ["-C", STORE, ...args]);

const index = () =>
	existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : {};

function clone() {
	if (existsSync(join(STORE, ".git"))) return git("pull", "--ff-only", "-q");
	run("git", ["clone", "--depth", "1", REMOTE, STORE]);
}

function keep() {
	clone();
	const pieces = index();
	const kept = new Set(Object.values(pieces).flat());
	const todo = saved().filter((host) => !kept.has(host));
	console.log(`${todo.length} saved sites not yet kept.`);
	let number = Object.keys(pieces).length;
	let unpushed = 0;
	const work = join(tmpdir(), "prisharp-keep");
	for (let start = 0; start < todo.length;) {
		rmSync(work, { recursive: true, force: true });
		mkdirSync(work, { recursive: true });
		const hosts = [];
		let size = 0;
		while (start < todo.length && size < PIECE) {
			const host = todo[start++];
			const text = gunzipSync(readFileSync(`${PAGES}${host}.json.gz`));
			writeFileSync(join(work, `${host}.json`), text);
			hosts.push(host);
			size += text.length;
		}
		const name = `${String(++number).padStart(4, "0")}.tar.xz`;
		const path = join(STORE, "pieces", name);
		mkdirSync(join(STORE, "pieces"), { recursive: true });
		execFileSync(
			"sh",
			["-c", 'tar -cf - -C "$1" . | xz -9e -T0 > "$2"', "sh", work, path],
			{ stdio: "inherit" },
		);
		const packed = statSync(path).size;
		if (packed > 95_000_000)
			throw new Error(
				`${name} is ${packed} bytes, over the limit for one file`,
			);
		pieces[name] = hosts;
		writeFileSync(INDEX, `${JSON.stringify(pieces, null, "\t")}\n`);
		git("add", "pieces.json", join("pieces", name));
		git("commit", "-q", "-m", `${name}: ${hosts.length} sites`);
		console.log(
			`${name}: ${hosts.length} sites, ${(packed / 1e6).toFixed(0)} MB. ${start} of ${todo.length} packed.`,
		);
		if (++unpushed >= PUSH) {
			push();
			unpushed = 0;
		}
	}
	rmSync(work, { recursive: true, force: true });
	if (keepShown() || unpushed) push();
}

/** Commits the list of which site shows which technology, if a report changed it. */
function keepShown() {
	const changed = execFileSync(
		"git",
		["-C", STORE, "status", "--porcelain", "shown.json"],
		{ encoding: "utf8" },
	).trim();
	if (!changed) return false;
	git("add", "shown.json");
	git("commit", "-q", "-m", "Which technologies each site shows");
	console.log("shown.json kept.");
	return true;
}

function push() {
	for (let attempt = 1; ; attempt++) {
		try {
			return git(
				"-c",
				"push.negotiate=true",
				"push",
				"-q",
				"origin",
				"HEAD:main",
			);
		} catch (error) {
			if (attempt === 4) throw error;
			execFileSync("sleep", [String(2 ** attempt)]);
		}
	}
}

function restore() {
	clone();
	mkdirSync(PAGES, { recursive: true });
	const here = new Set(saved());
	const work = join(tmpdir(), "prisharp-restore");
	let restored = 0;
	for (const [name, hosts] of Object.entries(index())) {
		if (hosts.every((host) => here.has(host))) continue;
		rmSync(work, { recursive: true, force: true });
		mkdirSync(work, { recursive: true });
		execFileSync("tar", ["-xJf", join(STORE, "pieces", name), "-C", work]);
		for (const file of readdirSync(work)) {
			const host = file.slice(0, -".json".length);
			if (here.has(host)) continue;
			writeFileSync(
				`${PAGES}${host}.json.gz`,
				gzipSync(readFileSync(join(work, file))),
			);
			restored++;
		}
		console.log(`${name} unpacked.`);
	}
	rmSync(work, { recursive: true, force: true });
	console.log(`${restored} sites restored to ${PAGES}.`);
}

if (process.argv.includes("--restore")) restore();
else keep();
