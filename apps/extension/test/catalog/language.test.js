import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { names, page } from "../helpers.js";

const found = (headers) => names(detect(page({ headers }), technologies));

test("PHP and its version, from what the server reports", () => {
	// as guedelon.fr, digi24.ro and adg.de send it
	assert.deepEqual(found({ "x-powered-by": "PHP/8.4.29" }), ["PHP 8.4.29"]);
	assert.deepEqual(found({ "x-powered-by": "PHP/7.4.3-4ubuntu2.29" }), [
		"PHP 7.4.3",
	]);
	assert.deepEqual(found({ "x-powered-by": "PHP/8.3.37, PleskLin" }), [
		"PHP 8.3.37",
		"Plesk",
	]);
	const [php] = detect(
		page({ headers: { "x-powered-by": "PHP/8.4.29" } }),
		technologies,
	);
	assert.equal(php.note, "What the server reports");
	assert.deepEqual(
		{ kind: php.evidence[0].kind, text: php.evidence[0].text },
		{ kind: "Header", text: "x-powered-by" },
	);
});

test("PHP is not shown without the server saying so", () => {
	// VK's compiler, a panel alone, and a WordPress page with no header
	assert.deepEqual(found({ "x-powered-by": "KPHP/7.4.127986" }), []);
	assert.deepEqual(found({ "x-powered-by": "PleskLin" }), ["Plesk"]);
	assert.ok(
		!names(
			detect(page({ meta: { generator: "WordPress 6.9" } }), technologies),
		).some((name) => name.startsWith("PHP")),
	);
});
