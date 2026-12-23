// The theme a WordPress site or a Shopify store runs, read from the page by
// one rule each instead of one catalog entry per theme:
//
//   WordPress  the folder its files load from, `/wp-content/themes/<name>/`,
//              and the `wp-theme-<name>` and `wp-child-theme-<name>` classes
//              WordPress writes on <body>
//   Shopify    `Shopify.theme`, which every store's page sets
//
// The theme goes with the WordPress or Shopify finding, as its version does.
// The proper names are in theme-names.js.

import { shopifyThemes, wordpressThemes } from "./theme-names.js";

const BODY = { dom: 'body[class*="wp-theme-"]', attr: "class" };
const SCHEMA = { js: "Shopify.theme.schema_name" };
const VERSION = { js: "Shopify.theme.schema_version" };
const STORE = { js: "Shopify.theme.theme_store_id" };

/** What the collector reads for a theme, by the technology it goes with. */
export const themeSignals = new Map([
	["wordpress", [BODY]],
	["shopify", [SCHEMA, VERSION, STORE]],
]);

const BODY_KEY = `${BODY.dom}|${BODY.attr}`;

// WordPress VIP and WordPress.com keep their themes one folder deeper. A theme
// that is itself called `vip` has its own files there instead.
const FOLDER =
	/\/wp-content\/themes\/(?:(?:vip|pub|premium)\/(?!(?:assets|build|css|dist|fonts|images|img|inc|js|library|static)\/))?([^/"'?#\s]+)\//;

const decoded = (text) => {
	try {
		return decodeURIComponent(text);
	} catch {
		return text;
	}
};

// A folder as WordPress writes it in a class: "ANR DIGITAL" is ANRDIGITAL.
const asClass = (folder) => folder.replace(/[^\w-]/g, "");

const CHILD = /(?:^|[-_ ])child(?=$|[-_ ])/i;

const isKnown = (folder) =>
	Object.hasOwn(wordpressThemes, folder.toLowerCase());
const wordpressName = (folder) =>
	isKnown(folder) ? wordpressThemes[folder.toLowerCase()] : folder;

// The part of an address that names the site: "bbc" in news.bbc.co.uk.
const siteName = (url) => {
	try {
		const labels = new URL(url).hostname.split(".");
		const second = /^(ac|co|com|edu|go|gob|gov|ne|net|or|org)$/;
		const at = labels.length > 2 && second.test(labels.at(-2)) ? -3 : -2;
		return { name: labels.at(at) ?? "", whole: labels.slice(at).join("") };
	} catch {
		return { name: "", whole: "" };
	}
};

// Whether a theme is named after the site it's on, which is the one sign in
// the page that it was made only for that site.
const namedAfterSite = (theme, url) => {
	const letters = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
	const { name, whole } = siteName(url);
	const site = letters(name);
	if (site.length < 3) return false;
	const words = theme.toLowerCase().split(/[^\p{L}\p{N}]+/u);
	return (
		words.includes(site) ||
		words.includes(letters(whole)) ||
		letters(theme) === letters(whole) ||
		(site.length > 4 && letters(theme).includes(site))
	);
};

// The match first, so the theme's name isn't cut off at the line's end.
const quoted = (text, match) => {
	const end = text.indexOf(match) + match.length;
	return { before: "", match, after: text.slice(end, end + 40) };
};

// The folders the page loads theme files from, those with the most files
// first, each with one of its files. The site's own host counts before
// others, as a page can embed a file from another WordPress site.
function folders(page) {
	const found = new Map();
	let host = "";
	try {
		host = new URL(page.url).hostname;
	} catch {}
	for (const url of page.resources) {
		const match = FOLDER.exec(url);
		if (!match) continue;
		const folder = decoded(match[1]);
		const one = found.get(folder) ?? { folder, url, path: match[0], files: 0 };
		one.files++;
		one.own ||= url.split("/")[2] === host;
		found.set(folder, one);
	}
	const all = [...found.values()].sort((a, b) => b.files - a.files);
	const own = all.filter((one) => one.own);
	return own.length ? own : all;
}

// The parent each child theme's style.css names: `Template: generatepress`.
const templates = (css) =>
	[...css.matchAll(/Theme Name[ \t]*:/gi)].flatMap(({ index }) => {
		const header = css.slice(index, index + 3000).split("*/")[0];
		return /^[ \t*]*Template[ \t]*:[ \t]*(\S+)/im.exec(header)?.[1] ?? [];
	});

function wordpress(page) {
	const files = folders(page);
	const classes = String(page.dom[BODY_KEY] ?? "").split(/\s+/);
	const named = (prefix) =>
		classes.find((one) => one.startsWith(prefix))?.slice(prefix.length);
	const template = named("wp-theme-");

	let active;
	let parent;
	if (template) {
		// the folder as its files spell it, since a class leaves out spaces,
		// dots and the slash in "vip/…", which a child shares with its parent
		const child = named("wp-child-theme-");
		const deeper = ["vip", "pub", "premium", ""].find((outer) =>
			files.some(({ folder }) =>
				[child, template].includes(outer + asClass(folder)),
			),
		);
		const spelled = (name) =>
			files.find(({ folder }) => deeper + asClass(folder) === name)?.folder ??
			(deeper && name.startsWith(deeper) ? name.slice(deeper.length) : name);
		active = spelled(child ?? template);
		parent = child && spelled(template);
	} else {
		if (files.length === 0) return undefined;
		const loaded = files.map((one) => one.folder);
		const same = (a, b) => a.toLowerCase() === b.toLowerCase();
		parent = templates(page.css ?? "").find(
			// a theme that is its own parent is no child
			(name) => loaded.some((folder) => !same(folder, name)),
		);
		const child = loaded.find((folder) => CHILD.test(folder));
		if (!parent && child) {
			parent =
				loaded.find(
					(folder) =>
						!CHILD.test(folder) &&
						(isKnown(folder) ||
							child.toLowerCase().includes(folder.toLowerCase())),
				) ??
				// "generatepress_child" alone still says whose child it is
				[child.replace(CHILD, "")].find((name) => isKnown(name));
		}
		active = parent
			? (loaded.find((folder) => CHILD.test(folder)) ??
				loaded.find((folder) => !same(folder, parent)))
			: // a child whose parent the page doesn't say is still the theme
				(child ?? loaded[0]);
	}

	const evidence = [];
	if (template) {
		const text = classes.filter((one) => /^wp-(child-)?theme-/.test(one));
		evidence.push({
			kind: "Theme",
			text: text.join(" "),
			where: {
				from: page.url,
				...quoted(`<body class="${classes.join(" ")}">`, text[0]),
			},
		});
	}
	for (const { folder, url, path } of files) {
		if (folder !== active && folder !== parent) continue;
		evidence.push({
			kind: "Theme",
			text: path,
			where: { from: url, ...quoted(url, path) },
		});
	}
	return {
		theme: {
			name: wordpressName(active),
			...(parent && { parent: wordpressName(parent) }),
			...(!isKnown(active) &&
				namedAfterSite(active, page.url) && { custom: true }),
		},
		evidence,
	};
}

function shopify(page) {
	const name = page.js[SCHEMA.js];
	if (typeof name !== "string" || !name.trim()) return undefined;
	const version = page.js[VERSION.js];
	const store = page.js[STORE.js];
	const listed = /^\d+$/.test(store);
	const line = (path, value) => ({
		kind: "Theme",
		text: `window.${path}`,
		value,
		where: {
			from: "window",
			before: "window.",
			match: path,
			after: ` = "${value}"`,
		},
	});
	return {
		theme: {
			name: name.trim(),
			// a store that builds its own theme can put a commit there
			...(/^\d+(\.\d+)*$/.test(version) && { version }),
			// one with a Theme Store id is sold to any store
			...(!listed &&
				!shopifyThemes.has(name.trim().toLowerCase()) &&
				namedAfterSite(name, page.url) && { custom: true }),
		},
		evidence: [
			line(SCHEMA.js, name),
			...(listed ? [line(STORE.js, store)] : []),
		],
	};
}

const readers = new Map([
	["wordpress", wordpress],
	["shopify", shopify],
]);

/** The theme on a page of this technology's, with its evidence, if any. */
export const themeOf = (id, page) => readers.get(id)?.(page);

/** The theme in words: "Theme: generatepress-child", "Parent theme: …". */
export const themeLines = ({ theme }) =>
	theme
		? [
				`${theme.custom ? "Custom theme" : "Theme"}: ${[theme.name, theme.version].filter(Boolean).join(" ")}`,
				...(theme.parent ? [`Parent theme: ${theme.parent}`] : []),
			]
		: [];
