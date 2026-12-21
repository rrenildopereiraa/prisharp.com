import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "vite-plus/test";
import { CHANGELOG, notes } from "../scripts/notes.mjs";

test("the CHANGELOG has a section for the manifest's version", () => {
	const { version } = JSON.parse(
		readFileSync(
			new URL("../../extension/manifest.json", import.meta.url),
			"utf8",
		),
	);
	assert.ok(
		notes(readFileSync(CHANGELOG, "utf8"), version),
		`add ## [${version}] to CHANGELOG.md`,
	);
});
