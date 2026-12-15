import { catalog, store } from "virtual:catalog/docs";
import { readFileSync } from "node:fs";
import { expect, it } from "vite-plus/test";
import {
	CHANGELOG,
	extend,
	format,
	hasHistory,
	releases,
	SINCE,
	since,
} from "../../scripts/since";

const RELEASES = releases(readFileSync(CHANGELOG, "utf8"));

it("says the stores carry the changelog's latest release", () => {
	expect(store).toBe(RELEASES.at(-1));
});

it("dates each technology to a release in the changelog", () => {
	for (const tech of catalog) {
		if (tech.since) expect(RELEASES, tech.name).toContain(tech.since);
	}
	expect(
		catalog.filter((tech) => tech.since === "1.0.0").length,
	).toBeGreaterThan(0);
});

// the site's own build has no history, so since.json is kept in the repo
it.runIf(hasHistory())(
	"matches the releases, as `pnpm since` works it out",
	() => {
		expect(readFileSync(SINCE, "utf8")).toBe(format(since()));
	},
);

it("keeps the recorded releases and adds a new one from its catalog", () => {
	const catalogs: Record<string, string[]> = {
		"1.5.0": ["a", "b", "c", "d"],
		"1.6.0": ["a", "b", "c", "d", "e"],
	};
	expect(
		extend(
			{ "1.0.0": ["a", "gone"], "1.4.0": ["b"] },
			["1.0.0", "1.4.0", "1.5.0", "1.6.0"],
			(version) => catalogs[version],
			["a", "b", "c", "d", "e"],
		),
	).toEqual({
		"1.0.0": ["a"],
		"1.4.0": ["b"],
		"1.5.0": ["c", "d"],
		"1.6.0": ["e"],
	});
});
