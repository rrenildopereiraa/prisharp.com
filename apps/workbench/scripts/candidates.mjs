// What the saved crawl shows that no technology in the catalog claims, and
// the checks a new technology passes before it's added. Pure, so the tests
// can run it on a site written by hand; `pnpm crawl --unknown` and
// `pnpm crawl --check <id>` run it on every saved site.

// Second-level labels under a country's domain that sites register below,
// as in shop.co.uk or loja.com.br.
const SECOND_LEVEL = new Set([
	"ac",
	"co",
	"com",
	"edu",
	"gov",
	"ne",
	"net",
	"or",
	"org",
]);

/** The domain a host was registered as: cdn.shop.co.uk is shop.co.uk. */
export function registrable(host) {
	const labels = host.toLowerCase().replace(/\.$/, "").split(".");
	if (labels.length <= 2) return labels.join(".");
	const [second, top] = labels.slice(-2);
	const keep = top.length === 2 && SECOND_LEVEL.has(second) ? 3 : 2;
	return labels.slice(-keep).join(".");
}

const hostOf = (url) => {
	try {
		const { protocol, hostname } = new URL(url);
		return protocol === "https:" || protocol === "http:" ? hostname : "";
	} catch {
		return "";
	}
};

// Packages a public CDN serves by name: /npm/swiper@11 on jsDelivr,
// /ajax/libs/gsap/ on cdnjs, /alpinejs@3 on unpkg.
const PACKAGE = [
	/^https?:\/\/(?:cdn|fastly|gcore)\.jsdelivr\.net\/npm\/((?:@[\w.-]+\/)?[\w.-]+?)(?:@|\/)/,
	/^https?:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/([\w.-]+)\//,
	/^https?:\/\/unpkg\.com\/((?:@[\w.-]+\/)?[\w.-]+?)(?:@|\/)/,
	/^https?:\/\/esm\.sh\/(?:v\d+\/)?((?:@[\w.-]+\/)?[\w.-]+?)(?:@|\/|$)/,
];

// Domains many companies serve from, each under a host of its own: the host
// names what's served, not the domain.
const SHARED = new Set([
	"akamaihd.net",
	"akamaized.net",
	"amazonaws.com",
	"azureedge.net",
	"azurefd.net",
	"b-cdn.net",
	"blob.core.windows.net",
	"cloudfront.net",
	"edgekey.net",
	"fastly.net",
	"firebaseapp.com",
	"googleapis.com",
	"googleusercontent.com",
	"gstatic.com",
	"herokuapp.com",
	"netlify.app",
	"pages.dev",
	"vercel.app",
	"windows.net",
	"workers.dev",
]);

// A WordPress plugin's file, up to the end of its address in a page's HTML.
const PLUGIN = /\/wp-content\/plugins\/([\w-]+)\/[^\s"'<>()\\]*/g;

// A Shopify app's own files, under its name and build number, with the build's
// hash on some:
// cdn.shopify.com/extensions/<id>/judgeme-extensions-452/assets/loader.js
const SHOPIFY_APP =
	/\/\/cdn\.shopify\.com\/extensions\/[\w-]+\/(?:[\d.]+\/)?([a-z][\w-]*?)(?:-\d+)?(?:-[\da-f]{40,})?\/assets\/[^\s"'<>()\\]*/gi;

// The kinds that name an add-on themselves. One always shows with the platform
// it's made for, so what else is on its sites says nothing about whose it is.
const ADDONS = new Set(["wordpress-plugin", "shopify-app"]);

/**
 * Whether a regex names this add-on. WordPress's own signal matches every
 * plugin's files, and Shopify's every app's: one that also matches the same
 * address with a made-up name in its place names none.
 */
const namesAddon = (regexes, address, slug) => {
	const madeUp = address.replace(
		new RegExp(`(/plugins/|/extensions/.*?/)${slug}(?=[-/])`),
		"$1zqxjkv",
	);
	return regexes.some((regex) => regex.test(address) && !regex.test(madeUp));
};

// a generator or server value without its version: "Ghost 5.8" is "Ghost"
const unversioned = (value) =>
	String(value)
		.replace(/(?:^|[\s/(;:-]+)v?\d[\w.+-]*.*$/i, "")
		.trim();

// Response headers every kind of site sends, which name no technology.
const COMMON_HEADERS = new Set(
	[
		"accept-ch",
		"accept-ranges",
		"access-control-allow-credentials",
		"access-control-allow-headers",
		"access-control-allow-methods",
		"access-control-allow-origin",
		"access-control-expose-headers",
		"access-control-max-age",
		"age",
		"alt-svc",
		"cache-control",
		"connection",
		"content-disposition",
		"content-encoding",
		"content-language",
		"content-length",
		"content-security-policy",
		"content-security-policy-report-only",
		"content-type",
		"critical-ch",
		"cross-origin-embedder-policy",
		"cross-origin-opener-policy",
		"cross-origin-resource-policy",
		"date",
		"etag",
		"expect-ct",
		"expires",
		"keep-alive",
		"last-modified",
		"link",
		"location",
		"mime-version",
		"nel",
		"origin-agent-cluster",
		"p3p",
		"permissions-policy",
		"pragma",
		"priority",
		"referrer-policy",
		"report-to",
		"reporting-endpoints",
		"server-timing",
		"set-cookie",
		"strict-transport-security",
		"surrogate-control",
		"timing-allow-origin",
		"transfer-encoding",
		"upgrade",
		"vary",
		"via",
		"x-cache",
		"x-cache-hits",
		"x-cache-status",
		"x-content-type-options",
		"x-dns-prefetch-control",
		"x-download-options",
		"x-frame-options",
		"x-permitted-cross-domain-policies",
		"x-request-id",
		"x-robots-tag",
		"x-ua-compatible",
		"x-xss-protection",
	].map((name) => name.toLowerCase()),
);

// Globals that a bundler, a polyfill or a site's own code leaves, which name
// no technology, and the IAB's consent APIs, which every consent tool sets.
const GENERIC_GLOBALS = new Set([
	"$jscomp",
	"__assign",
	"__awaiter",
	"__defNormalProp",
	"__defProp",
	"__DEV__",
	"__extends",
	"__generator",
	"__gpp",
	"__publicField",
	"__rest",
	"__spreadArray",
	"__spreadValues",
	"__tcfapi",
	"__uspapi",
	"_arrayLikeToArray",
	"_arrayWithHoles",
	"_arrayWithoutHoles",
	"_assertThisInitialized",
	"_asyncToGenerator",
	"_classCallCheck",
	"_createClass",
	"_createForOfIteratorHelper",
	"_createSuper",
	"_defineProperties",
	"_defineProperty",
	"_extends",
	"_getPrototypeOf",
	"_inherits",
	"_isNativeReflectConstruct",
	"_iterableToArray",
	"_iterableToArrayLimit",
	"_nonIterableRest",
	"_nonIterableSpread",
	"_objectSpread",
	"_objectSpread2",
	"_objectWithoutProperties",
	"_objectWithoutPropertiesLoose",
	"_possibleConstructorReturn",
	"_setPrototypeOf",
	"_slicedToArray",
	"_toConsumableArray",
	"_toPrimitive",
	"_toPropertyKey",
	"_typeof",
	"_unsupportedIterableToArray",
	"addEventListener",
	"asyncGeneratorStep",
	"browser",
	"Buffer",
	"clearImmediate",
	"config",
	"createCookie",
	"debounce",
	"define",
	"docReady",
	"exports",
	"getCookie",
	"global",
	"init",
	"key",
	"loadScript",
	"module",
	"ownKeys",
	"params",
	"process",
	"regeneratorRuntime",
	"require",
	"requirejs",
	"script",
	"setCookie",
	"setImmediate",
	"url",
]);

/**
 * Everything in the catalog a candidate is compared with: the regexes of its
 * signals and the domains of the technologies' own websites.
 */
export function claims(technologies) {
	const index = {
		resource: [],
		html: [],
		meta: [],
		header: [],
		js: new Set(),
		jsPrefix: [],
		domains: new Set(),
	};
	for (const tech of technologies) {
		const domain = hostOf(tech.website ?? "");
		if (domain) index.domains.add(registrable(domain));
		for (const signal of tech.signals) {
			if (signal.resource) index.resource.push(signal.resource);
			if (signal.html) index.html.push(signal.html);
			if (signal.meta) index.meta.push(signal.meta);
			if (signal.header) index.header.push(signal.header);
			if (signal.js) index.js.add(signal.js.split(".")[0]);
			if (signal.jsPrefix) index.jsPrefix.push(signal.jsPrefix);
		}
	}
	return index;
}

const any = (regexes, text) => regexes.some((regex) => regex.test(text));

/**
 * What one saved site shows that the catalog doesn't claim, as `kind` and
 * `name` pairs, each once, with an example of where it was seen.
 */
export function unclaimed(record, index) {
	const own = registrable(hostOf(record.url ?? "") || record.host);
	const out = new Map();
	const add = (kind, name, example) => {
		const key = `${kind}\u0000${name}`;
		if (!out.has(key)) out.set(key, { kind, name, example });
	};

	// a signal can name one of an add-on's files and not the rest: one is enough
	const addons = new Map();
	const addon = (kind, slug, example, places) => {
		const name = slug.toLowerCase();
		const key = `${kind}\u0000${name}`;
		const entry = addons.get(key) ?? { kind, name, example, claimed: false };
		entry.claimed ||= places.some(([regexes, address]) =>
			namesAddon(regexes, address, slug),
		);
		addons.set(key, entry);
	};

	for (const url of record.resources ?? []) {
		const host = hostOf(url);
		if (!host) continue;
		const domain = registrable(host);
		for (const [address, slug] of url.matchAll(PLUGIN))
			addon("wordpress-plugin", slug, url, [
				[index.resource, `https://${own}${address}`],
			]);
		for (const [address, slug] of url.matchAll(SHOPIFY_APP))
			addon("shopify-app", slug, url, [[index.resource, `https:${address}`]]);
		if (any(index.resource, url)) continue;
		const pkg = PACKAGE.map((regex) => regex.exec(url)?.[1]).find(Boolean);
		if (pkg) {
			add("package", pkg.toLowerCase(), url);
			continue;
		}
		if (domain === own || index.domains.has(domain)) continue;
		add("host", SHARED.has(domain) ? host : domain, url);
	}

	// plugins a page names only in its HTML, such as in a stylesheet link
	for (const [path, slug] of (record.html ?? "").matchAll(PLUGIN))
		addon("wordpress-plugin", slug, path, [
			[index.resource, `https://${own}${path}`],
			[index.html, path],
		]);
	for (const { kind, name, example, claimed } of addons.values())
		if (!claimed) add(kind, name, example);

	const generators = record.metas?.generator ?? [record.meta?.generator];
	for (const value of generators) {
		if (!value) continue;
		const claimed = index.meta.some(
			([name, regex]) => name === "generator" && regex.test(value),
		);
		if (!claimed && unversioned(value))
			add("generator", unversioned(value), value);
	}

	for (const [name, value] of Object.entries(record.headers ?? {})) {
		const header = name.toLowerCase();
		const claimed = index.header.some(
			([wanted, regex]) => wanted === header && regex.test(String(value)),
		);
		if (claimed) continue;
		if (header === "server" || header === "x-powered-by") {
			if (unversioned(value))
				add("header", `${header}: ${unversioned(value)}`, `${name}: ${value}`);
			continue;
		}
		if (COMMON_HEADERS.has(header)) continue;
		if (index.header.some(([wanted]) => wanted === header)) continue;
		add("header", header, `${name}: ${String(value).slice(0, 80)}`);
	}

	for (const name of Object.keys(record.globals ?? {})) {
		if (/^\d+$|^on[a-z]/.test(name) || name.length < 3) continue;
		if (
			GENERIC_GLOBALS.has(name) ||
			/^__(?:gpp|tcfapi|uspapi)_|^\$jscomp\$/.test(name)
		)
			continue;
		if (index.js.has(name)) continue;
		if (index.jsPrefix.some((prefix) => name.startsWith(prefix))) continue;
		add("global", name, `window.${name}`);
	}

	return [...out.values()];
}

/**
 * The candidates across many sites, those on at least `min` of them, most
 * sites first. Each site in `perSite` is `{ host, found, ids }`: what it shows
 * that nothing claims, and the ids of the technologies found on it.
 *
 * A global on more than `common` of the sites is the browser's own, which the
 * blank page the crawl compares with didn't have, and is left out. A
 * candidate is likely one technology's own when it shows with it on 90% of
 * its sites, or on `together` of them and `lift` times as often as that
 * technology shows on any site. Then it is given as `with`, to look at as a
 * new signal rather than a new technology.
 */
export function rank(
	perSite,
	{ min = 2, common = 0.3, together: often = 0.65, lift = 5 } = {},
) {
	const total = perSite.length;
	const share = new Map();
	for (const { ids = [] } of perSite)
		for (const id of ids) share.set(id, (share.get(id) ?? 0) + 1);
	const byKey = new Map();
	for (const { host, found, ids = [] } of perSite) {
		for (const { kind, name, example } of found) {
			const key = `${kind}\u0000${name}`;
			const entry = byKey.get(key) ?? {
				kind,
				name,
				sites: [],
				examples: [],
				together: new Map(),
			};
			entry.sites.push(host);
			if (entry.examples.length < 2) entry.examples.push({ host, example });
			for (const id of ids)
				entry.together.set(id, (entry.together.get(id) ?? 0) + 1);
			byKey.set(key, entry);
		}
	}
	const withOne = ({ sites, together }) => {
		let best;
		for (const [id, count] of together) {
			const part = count / sites.length;
			const base = share.get(id) / total;
			// nearly always together, more often than chance puts them: so
			// rare by chance alone that it's under 1 in 100
			const always = part >= 0.9 && base ** count < 0.01;
			// mostly together, and many times more often than the technology
			// shows on any site
			const mostly = part >= often && part / base >= lift;
			if ((always || mostly) && (!best || part > best.part))
				best = { id, part };
		}
		return best?.id;
	};
	return [...byKey.values()]
		.filter(({ sites }) => sites.length >= min)
		.filter(
			({ kind, sites }) =>
				kind !== "global" || total < 10 || sites.length <= total * common,
		)
		.map(({ together, ...entry }) => ({
			...entry,
			with: ADDONS.has(entry.kind)
				? undefined
				: withOne({ sites: entry.sites, together }),
		}))
		.sort(
			(a, b) =>
				b.sites.length - a.sites.length ||
				a.kind.localeCompare(b.kind) ||
				a.name.localeCompare(b.name),
		);
}

// Signals that read a name a technology gives itself: a file it loads, a
// global, an element, a class, a header or meta tag. An `html`, `css` or
// `script` regex reads free text, where a word can come from anywhere.
const TEXT = ["html", "css", "script", "url"];
const isText = (signal) => TEXT.some((kind) => signal[kind]);

/**
 * The verdict on one technology from the sites it was found on. `hits` holds,
 * for each site, the technology's signals that matched there and the files
 * the site loaded. Every other technology the catalog has, `others`, is used
 * to tell when one of its files is already claimed.
 */
export function verdict(tech, hits, others) {
	const vendor = registrable(hostOf(tech.website ?? "") || "");
	const allowed = new Set([
		tech.id,
		...(tech.implies ?? []),
		...(tech.requires ?? []),
	]);
	const rivals = others.filter(
		(other) =>
			!allowed.has(other.id) &&
			!other.implies?.includes(tech.id) &&
			// what serves or hosts a site's files, which a tool's own files
			// can sit under, as OneTrust's in a WordPress theme
			!["CDN", "CMS", "Hosting platform"].includes(other.category),
	);
	const sites = [];
	for (const { host, signals, urls, resources = [] } of hits) {
		const own = registrable(host) === vendor;
		const loadsVendor =
			vendor !== "" &&
			resources.some((url) => registrable(hostOf(url)) === vendor);
		const named = signals.some((signal) => !isText(signal));
		const overlaps = [];
		for (const url of urls) {
			for (const other of rivals) {
				if (other.signals.some((signal) => signal.resource?.test(url)))
					overlaps.push({ url, with: other.name });
			}
		}
		sites.push({
			host,
			own,
			confirmed: named || loadsVendor,
			overlaps,
		});
	}
	const others_ = sites.filter((site) => !site.own);
	const confirmed = others_.filter((site) => site.confirmed);
	const unconfirmed = others_.filter((site) => !site.confirmed);
	const overlaps = sites.flatMap((site) =>
		site.overlaps.map((one) => ({ host: site.host, ...one })),
	);
	const problems = [];
	if (confirmed.length < 2)
		problems.push(
			`found on ${confirmed.length} site${confirmed.length === 1 ? "" : "s"} other than its own from a name it gives itself; 2 are needed`,
		);
	if (unconfirmed.length)
		problems.push(
			`found on ${unconfirmed.length} site${unconfirmed.length === 1 ? "" : "s"} only from words in the page's text: check ${unconfirmed.length === 1 ? "it" : "them"} live`,
		);
	if (overlaps.length)
		problems.push(
			`matches files another technology already claims: ${[...new Set(overlaps.map((one) => one.with))].join(", ")}`,
		);
	return {
		pass: problems.length === 0,
		problems,
		sites,
		confirmed: confirmed.length,
		unconfirmed: unconfirmed.map((site) => site.host),
		overlaps,
	};
}
