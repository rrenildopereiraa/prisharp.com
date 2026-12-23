import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { categories } from "../../src/catalog/catalog.js";
import { grouped, groups } from "../../src/popup/groups.js";

test("every category is in one group, and no group names another", () => {
	assert.deepEqual(
		groups.flatMap((group) => group.categories).sort(),
		[...categories].sort(),
	);
});

test("the list is grouped, without empty groups, keeping its order", () => {
	const found = [
		{ id: "react", category: "UI framework" },
		{ id: "vite", category: "Build tool" },
		{ id: "vercel", category: "Hosting platform" },
	];
	assert.deepEqual(
		grouped(found).map(({ name, techs }) => [name, techs.map(({ id }) => id)]),
		[
			["Code", ["react", "vite"]],
			["Hosting", ["vercel"]],
		],
	);
});
