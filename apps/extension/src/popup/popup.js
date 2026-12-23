import { blocked, idle, show as badge } from "../background/badge.js";
import { collect, offers } from "../page/collect.js";
import { detect, merge, probes } from "../engine/detect.js";
import { recall, remember } from "../background/looks.js";
import { icons } from "../catalog/icons.js";
import { markdown } from "./markdown.js";
import { offered } from "../engine/offers.js";
import { outline } from "../page/outline.js";
import { packages } from "./packages.js";
import { set, setting } from "./settings.js";
import { symbol } from "./symbols.js";
import { themeLines } from "../engine/themes.js";
import { brands, categories, technologies } from "../catalog/catalog.js";

const $ = (id) => document.getElementById(id);

const home = $("home");
const detail = $("detail");
const settings = $("settings");
const offersPage = $("offers");
const pages = [home, detail, settings, offersPage];
const status = $("status");
const list = $("list");
const copies = $("copies");
const copy = $("copy");
const copyEvidence = $("copy-evidence");
const offersLink = $("offers-link");

// The tab the popup read, for "Show on page".
let tabId;

// A square button with only an icon: Settings and Close.
const ICON =
	"d:f ai:c jc:c fs:0 w:8 h:8 bw:0 p:0 bg:transparent c:hint c:p h:c:label fv:os:s fv:ow:2 fv:oc:focus";

// A quiet button that reads as text: Copy, Copy the list.
const TEXT =
	"d:if ai:c g:2 bw:0 p:0 bg:transparent c:accent ff:sans fs:xs c:p h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// Back to the page before, in the hint's color: "Back to all 7 technologies".
const BACK = TEXT.replace("c:accent", "c:hint h:c:label").replace(
	" h:td:u",
	"",
);
const BACK_SIZE = " h:8";

// A technology in the list: two to a row, its logo and name, which wraps
// rather than being cut short.
const CELL =
	"d:f ai:c g:3 w:100% min-h:11 py:2 px:1 bw:0 bg:transparent c:label ff:sans fs:xs ta:l td:none c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// The row at the foot of the list that opens the site checks.
const NEXT =
	"d:f ai:c g:2 w:100% h:9 px:1 bw:0 btw:1 bbw:1 btc:line bbc:line bg:transparent c:label ff:sans fs:xs ta:l c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// A site check's row, as tall as a setting's.
const OFFER =
	"d:f ai:c g:3 w:100% min-h:12 px:1 bw:0 bg:transparent c:label ff:sans fs:sm ta:l c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// A tag: a flat tinted block like a setting's button, in the accent for what
// stands out (a version, what a check found) or grey for the rest.
const CHIP = "d:if ai:c h:6 px:2 fs:xs fw:500 ws:nw";
const ACCENT_CHIP = `${CHIP} bg:accent/10 c:accent`;
const GREY_CHIP = `${CHIP} bg:label/5 c:hint`;
// a theme's folder can be any length, so its tag wraps
const WRAP_CHIP =
	"d:if ai:c min-h:6 max-w:100% px:2 fs:xs fw:500 ow:bw bg:accent/10 c:accent";

// "Show on page": a small tinted button on a match's line.
const SHOW =
	"d:if ai:c fs:0 h:6 px:2 bw:0 bg:accent/10 c:accent h:bg:accent/15 ff:sans fs:xs fw:500 ws:nw c:p fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// A setting that is on or off: a switch with square corners, its knob drawn
// by ::after. Under the pointer the track takes some of the accent; held
// down, the knob widens and lets the track show through.
const SWITCH = [
	"p:r d:b fs:0 w:12 h:6 bw:0 p:0 bg:well bi-lg:none bs-o:groove c:p tp:a tdu:200 @prm:tp:none",
	"h:bg:accent/20 on:bg:accent on:bi-lg:b on:bs-o:lit",
	"a::p:a a::t:calc(0.1875rem) a::l:calc(0.1875rem) a::w:6 a::h:calc(1.125rem) a::bg:white a::bs-o:knob a::tp:a a::tdu:300 a::ttf:spring @prm:a::tp:none",
	"on:a::l:calc(1.3125rem) a:a::w:7 a:a::bg:white/70 on:a:a::l:calc(1.0625rem)",
	"fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus",
].join(" ");

// One of a setting's choices: a square radio, its box drawn by ::before and
// its dot by ::after, then its name. Under the pointer a grey dot shows.
const RADIO = [
	"p:r d:f ai:c g:2 h:8 bw:0 p:0 bg:transparent c:hint ff:sans fs:xs c:p tp:c tdu:150 h:c:label on:c:label",
	"b::d:b b::fs:0 b::w:5 b::h:5 b::bg:raised b::bs-o:box b::tp:a b::tdu:200 @prm:b::tp:none",
	"on:b::bg:accent on:b::bi-lg:b on:b::bs-o:lit a:b::s:90",
	"a::p:a a::t:3 a::l:calc(0.375rem) a::w:2 a::h:2 a::bg:hint a::o:0 a::s:0 a::tp:a a::tdu:200 a::ttf:spring @prm:a::tp:none",
	"h:a::o:40 h:a::s:100 on:a::bg:white on:a::o:100 on:a::s:100",
	"fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus",
].join(" ");
const CHOICE = "d:f g:4";

// A section's heading, a setting's row, and a link at the foot of the page.
const SECTION = "m:0 mb:1 fs:xs fw:400 c:hint";
const SETTING = "d:f ai:c g:3 min-h:12 bbw:1 bbc:line";
const FOOTER =
	"c:hint td:none h:c:label h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

const label = (tech) => [tech.name, tech.version].filter(Boolean).join(" ");

for (const element of document.querySelectorAll("[data-symbol]")) {
	element.append(symbol(element.dataset.symbol, "d:b w:100% h:100%"));
}
for (const element of document.querySelectorAll("[data-icon]")) {
	element.className = ICON;
}
for (const element of document.querySelectorAll("[data-text]")) {
	element.className = TEXT;
}
for (const element of document.querySelectorAll("[data-back]")) {
	element.className = BACK + BACK_SIZE;
}
for (const element of document.querySelectorAll("[data-section]")) {
	element.className = SECTION;
}
for (const element of document.querySelectorAll("[data-setting]")) {
	element.className = SETTING;
}
for (const element of document.querySelectorAll("[data-next]")) {
	element.className = NEXT;
}
for (const element of document.querySelectorAll("[data-footer]")) {
	element.className = FOOTER;
}
for (const button of document.querySelectorAll("[data-close]")) {
	button.addEventListener("click", () => window.close());
}

// The theme: the browser's, or the one picked in Settings. The colors are
// built on light-dark(), so the page's color-scheme is all that turns them.
const prefersDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () =>
	setting("theme") === "dark" ||
	(setting("theme") === "auto" && prefersDark.matches);

function applyTheme() {
	const theme = setting("theme");
	document.documentElement.style.colorScheme = theme === "auto" ? "" : theme;
	for (const img of document.querySelectorAll("img[data-logo]")) {
		img.src =
			isDark() && img.dataset.dark ? img.dataset.dark : img.dataset.light;
	}
}
applyTheme();
prefersDark.addEventListener("change", applyTheme);

// The logo Prisharp ships for the technology, and its first letter when it
// has none or the logo fails to load. Logos come from the extension itself,
// so the popup asks no other server for them. Each logo sits 2px inside its
// box, so the edges of the wide ones are not cut off where they meet it.
function icon(tech, size) {
	const name = tech.icon ?? tech.id;
	const letter = () => {
		const span = document.createElement("span");
		span.className = `${size} d:f ai:c jc:c fs:0 bg:well ff:sans fs:md c:hint`;
		span.textContent = tech.name[0];
		return span;
	};
	if (!(name in icons)) return letter();

	const img = document.createElement("img");
	img.className = `d:b fs:0 ${size} p:calc(0.125rem)`;
	img.alt = "";
	img.decoding = "async";
	img.dataset.logo = "";
	img.dataset.light = `/assets/icons/tech/${name}.svg`;
	if (icons[name]) img.dataset.dark = `/assets/icons/tech/${name}-dark.svg`;
	img.src = isDark() && img.dataset.dark ? img.dataset.dark : img.dataset.light;
	img.addEventListener("error", () => img.replaceWith(letter()));
	return img;
}

const EASE = "cubic-bezier(0.2, 0, 0, 1)";
const still = matchMedia("(prefers-reduced-motion: reduce)");
const main = document.querySelector("main");

// Makes a change, then eases the popup's height from the old size to the
// new one. Chrome sizes the popup to its content, so the window follows.
// Nothing moves under reduced motion.
function resize(change) {
	const before = main.getBoundingClientRect().height;
	change();
	if (still.matches) return;
	const after = main.getBoundingClientRect().height;
	if (Math.abs(before - after) > 1) {
		main.animate(
			[
				{ height: `${before}px`, overflow: "hidden" },
				{ height: `${after}px`, overflow: "hidden" },
			],
			{ duration: 260, easing: EASE },
		);
	}
}

// Shows one page, easing the popup to its height, and slides the page in.
function go(page, from = "translateY(4px)", change = () => {}) {
	resize(() => {
		for (const other of pages) other.hidden = other !== page;
		change();
	});
	if (still.matches) return;
	page.animate(
		[
			{ opacity: 0, transform: from },
			{ opacity: 1, transform: "none" },
		],
		{ duration: 220, easing: EASE },
	);
}

// Back, by its button or Escape, with focus on what opened the page: to the
// list from a technology, the settings or the site checks, and to the site
// checks from one of them.
let returnTo = null;
let offerReturn = null;
let detailFrom = home;

function goHome() {
	go(home, "translateX(-16px)");
	returnTo?.focus();
}

function goBack() {
	if (!detail.hidden && detailFrom === offersPage) {
		go(offersPage, "translateX(-16px)");
		offerReturn?.focus();
	} else goHome();
}

document.addEventListener("keydown", (event) => {
	if (event.key !== "Escape" || !home.hidden) return;
	event.preventDefault();
	goBack();
});
$("back").addEventListener("click", goBack);
$("settings-back").addEventListener("click", goHome);
$("offers-back").addEventListener("click", goHome);

const copied = (button, text) => {
	const caption = button.querySelector("[data-caption]");
	const original = caption.textContent;
	void navigator.clipboard.writeText(text).then(() => {
		caption.textContent = "Copied";
		setTimeout(() => {
			caption.textContent = original;
		}, 1500);
	});
};

// What a technology brings in, among what was found: "+ React".
const brings = (tech, all) =>
	(tech.implies ?? [])
		.map((id) => all.find((other) => other.id === id)?.name)
		.filter(Boolean);

function tag(text, classes) {
	const span = document.createElement("span");
	span.className = classes;
	span.textContent = text;
	return span;
}

// Where a match came from, short: the page itself by its address, another
// file on its site by its path, another site's by its address, without the
// query.
function source(where, pageUrl) {
	if (where.count !== undefined) {
		return where.count === 1 ? "1 on the page" : `${where.count} on the page`;
	}
	if (where.from === "window") return "window";
	try {
		const url = new URL(where.from);
		const page = new URL(pageUrl);
		if (
			url.host === page.host &&
			url.href !== page.href &&
			url.pathname !== "/"
		) {
			return url.pathname.slice(1);
		}
		return `${hostOf(url.href)}${url.pathname}`;
	} catch {
		return where.from;
	}
}

// Outlines a match's elements on the page, from the extension's own world.
function inspect(tech, where) {
	if (tabId === undefined) return;
	void chrome.scripting
		.executeScript({
			target: { tabId },
			func: outline,
			args: [where.elements, label(tech)],
		})
		.catch(() => {});
}

// A match on a row of its own: its kind and where it came from on a quiet
// line, with "Show on page" when it is on elements, then what matched, in
// the accent, with a little of the text around it.
function evidenceItem(tech, { kind, text, value, where }, pageUrl) {
	const item = document.createElement("li");
	item.className = "d:f fd:c g:1 py:3 px:1 bbw:1 bbc:line";

	const top = document.createElement("span");
	top.className = "d:f ai:c g:2 min-w:0";
	const meta = document.createElement("span");
	meta.className = where ? "fs:0 c:hint" : "c:hint wb:ba";
	meta.textContent = value === undefined || where ? kind : `${kind} · ${value}`;
	top.append(meta);

	if (where?.from || where?.count !== undefined) {
		const from = document.createElement("span");
		from.className = "fg:1 min-w:0 c:hint o:h to:e ws:nw";
		from.textContent = source(where, pageUrl);
		if (where.from) from.title = where.from;
		top.append(from);
	}
	if (where?.elements?.length && setting("showInspect")) {
		const button = document.createElement("button");
		button.type = "button";
		button.className = SHOW;
		button.textContent = "Show on page";
		button.setAttribute(
			"aria-label",
			`Show ${kind.toLowerCase()} ${text} on the page`,
		);
		button.addEventListener("click", () => inspect(tech, where));
		top.append(button);
	}

	const code = document.createElement("code");
	const match = document.createElement("span");
	match.className = "bg:accent/10 c:accent";
	if (where) {
		code.className = "d:b ff:mono fs:xs ws:p o:h to:e";
		match.textContent = where.match;
		code.append(where.before, match, where.after);
		code.title = `${where.before}${where.match}${where.after}`;
	} else {
		code.className = "as:fs ff:mono fs:xs wb:ba";
		match.textContent = text;
		code.append(match);
	}

	item.append(top, code);
	return item;
}

// The page for one technology, or one site check: its name and
// badge, its tags, every match, and a link to learn more.
function view(tech, { back, badge, tags, heading }, row, from = home) {
	$("back-label").textContent = back;
	$("name").textContent = tech.name;
	$("badge").replaceChildren(...(badge ? [badge] : []));
	$("badge").hidden = !badge;
	$("tags").replaceChildren(...tags);
	$("evidence-heading").textContent = heading;

	const matches = tech.evidence.length;
	$("evidence-count").textContent =
		matches === 1 ? "1 match" : `${matches} matches`;
	$("evidence").replaceChildren(
		...tech.evidence.map((item) => evidenceItem(tech, item, pageUrl)),
	);

	const website = $("website");
	website.href = tech.website;
	website.textContent = `${hostOf(tech.website)} ↗`;

	copyEvidence.onclick = () =>
		copied(
			copyEvidence,
			[
				label(tech),
				...themeLines(tech),
				...tech.evidence.map(
					({ kind, text, value, where }) =>
						`${kind}: ${text}${value === undefined ? "" : ` (${value})`}${
							where?.from ? ` in ${where.from}` : ""
						}`,
				),
			].join("\n"),
		);

	if (from === home) returnTo = row;
	else offerReturn = row;
	detailFrom = from;
	go(detail, "translateX(16px)");
	$("back").focus();
}

function open(tech, all, row) {
	const implied = brings(tech, all);
	const tags = [
		tech.version && tag(`v${tech.version}`, ACCENT_CHIP),
		...themeLines(tech).map((line) => tag(line, WRAP_CHIP)),
		tag(tech.category, GREY_CHIP),
		tech.note && tag(tech.note, GREY_CHIP),
		tech.brand &&
			tag(brands.find((brand) => brand.id === tech.brand).name, GREY_CHIP),
		...implied.map((name) => tag(`+ ${name}`, GREY_CHIP)),
	].filter(Boolean);
	if (tech.version)
		tags[0].setAttribute("aria-label", `Version ${tech.version}`);
	view(
		tech,
		{
			back:
				all.length === 1
					? "Back to the technology list"
					: `Back to all ${all.length} technologies`,
			badge: icon(tech, "w:6 h:6"),
			tags,
			heading: "Found in the page",
		},
		row,
	);
}

function openOffer(item, row) {
	view(
		item,
		{
			back: "Back to Site checks",
			badge: null,
			tags: [tag(item.summary, ACCENT_CHIP), tag("Site checks", GREY_CHIP)],
			heading: "What was found",
		},
		row,
		offersPage,
	);
}

// One thing the site can offer: found, a row that opens what was found, with
// it in a tag; not found, a quiet row with a grey "Not found" tag.
function offerRow(item) {
	const li = document.createElement("li");
	li.className = "bbw:1 bbc:line";
	const name = document.createElement("span");
	name.className = `fg:1 min-w:0 o:h to:e ws:nw ${item.found ? "c:label" : "c:hint"}`;
	name.textContent = item.name;

	if (!item.found) {
		const row = document.createElement("span");
		row.className = "d:f ai:c g:3 min-h:12 px:1 fs:sm";
		row.append(name, tag("Not found", GREY_CHIP));
		li.append(row);
		return li;
	}
	const summary = tag(item.summary, `${ACCENT_CHIP} fs:0 max-w:40 o:h to:e`);
	summary.className = summary.className.replace("d:if", "d:b lh:6");
	const button = document.createElement("button");
	button.type = "button";
	button.className = OFFER;
	button.setAttribute(
		"aria-label",
		`${item.name}, ${item.summary}. Show what was found`,
	);
	button.append(name, summary);
	button.addEventListener("click", () => openOffer(item, button));
	li.append(button);
	return li;
}

// The site checks, read once when they are on: the page's own
// tags, then robots.txt and sitemap.xml.
let offerTab = null;
let offerItems = null;

async function readOffers() {
	if (!offerTab || offerItems) return;
	const tab = offerTab;
	let page;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: offers,
		});
		page = result.result;
	} catch {
		return;
	}
	if (!page || offerItems) return;
	offerItems = offered(page, tab.favIconUrl);
	const found = offerItems.filter((item) => item.found).length;
	$("offers-count").textContent = `${found} of ${offerItems.length}`;
	$("offers-summary").textContent =
		`${hostOf(tab.url)} has ${found} of the ${offerItems.length} things checked`;
	$("offers-list").replaceChildren(...offerItems.map(offerRow));
	paintOffers();
}

// The site checks, on their page.
const offersOpen = $("offers-open");
offersOpen.addEventListener("click", () => {
	returnTo = offersOpen;
	go(offersPage, "translateX(16px)");
	$("offers-back").focus();
});

function paintOffers() {
	const hide = !setting("showOffers") || !offerItems;
	if (offersLink.hidden === hide) return;
	if (home.hidden) offersLink.hidden = hide;
	else resize(() => (offersLink.hidden = hide));
}

// A technology in the list: its logo and name, which opens its evidence.
function cell(tech, all) {
	const button = document.createElement("button");
	button.type = "button";
	button.className = CELL;
	button.setAttribute(
		"aria-label",
		`${label(tech)}, ${tech.category}. Show the evidence`,
	);
	const name = document.createElement("span");
	name.className = "min-w:0 ff:sans fs:lg lh:2 c:label ow:bw";
	name.textContent = tech.name;
	button.append(icon(tech, "w:6 h:6"), name);
	button.addEventListener("click", () => open(tech, all, button));
	const item = document.createElement("li");
	item.className = "min-w:0";
	item.append(button);
	return item;
}

// The list: every technology found, two to a row, in category order.
function paintList() {
	if (!found) return;
	const { all } = found;
	list.replaceChildren(...all.map((tech) => cell(tech, all)));
}

// The copy buttons show only when turned on in Settings. As a list, "Copy
// the list" shows only when something found is an npm package.
function paintCopies() {
	const empty = setting("format") !== "markdown" && !packages(found?.all ?? []);
	copies.hidden = !setting("showCopy") || list.hidden || empty;
	copyEvidence.hidden = !setting("showCopy");
}

let found = null;
// The address of the page that was read.
let pageUrl = "";

function show(all, hostname) {
	found = { all, hostname };
	go(home, undefined, () => {
		// "7 technologies", small beside the menu: the toolbar icon can show
		// the count before the popup opens
		status.textContent = `${all.length} ${
			all.length === 1 ? "technology" : "technologies"
		}`;
		paintList();
		list.hidden = false;
		paintCopies();
	});
}

copy.addEventListener("click", () => {
	if (!found) return;
	const { all, hostname } = found;
	copied(
		copy,
		setting("format") === "markdown" ? markdown(hostname, all) : packages(all),
	);
});

// Settings

// The choices of a setting with more than two values, in order.
const CHOICES = {
	format: [
		["list", "List"],
		["markdown", "Markdown"],
	],
	theme: [
		["auto", "Auto"],
		["light", "Light"],
		["dark", "Dark"],
	],
};

// Keeps a setting and redraws what it changes.
function change(name, value) {
	set(name, value);
	if (name === "theme") applyTheme();
	if (name === "format" || name === "showCopy") paintCopies();
	if (name === "showOffers") {
		paintOffers();
		if (value) void readOffers();
	}
}

for (const button of document.querySelectorAll("[data-switch]")) {
	const name = button.dataset.switch;
	button.className = SWITCH;
	button.ariaChecked = String(setting(name));
	button.addEventListener("click", () => {
		change(name, !setting(name));
		button.ariaChecked = String(setting(name));
	});
}

// A group of radios: Tab reaches the one picked, and the arrow keys pick the
// one before or after it.
for (const group of document.querySelectorAll("[data-choice]")) {
	const name = group.dataset.choice;
	group.className = CHOICE;
	const radios = CHOICES[name].map(([value, text]) => {
		const radio = document.createElement("button");
		radio.type = "button";
		radio.role = "radio";
		radio.className = RADIO;
		radio.textContent = text;
		radio.addEventListener("click", () => {
			change(name, value);
			paint();
		});
		return radio;
	});
	const paint = () => {
		// a value this version doesn't know shows as the first
		const picked = Math.max(
			0,
			CHOICES[name].findIndex(([value]) => value === setting(name)),
		);
		for (const [index, radio] of radios.entries()) {
			radio.ariaChecked = String(index === picked);
			radio.tabIndex = index === picked ? 0 : -1;
		}
	};
	group.addEventListener("keydown", (event) => {
		const step = {
			ArrowRight: 1,
			ArrowDown: 1,
			ArrowLeft: -1,
			ArrowUp: -1,
		}[event.key];
		if (!step) return;
		event.preventDefault();
		const next = radios.at(
			(radios.indexOf(document.activeElement) + step) % radios.length,
		);
		next.focus();
		next.click();
	});
	paint();
	group.replaceChildren(...radios);
}

$("version").textContent = `Prisharp ${chrome.runtime.getManifest().version}`;

const openSettings = $("open-settings");
openSettings.addEventListener("click", () => {
	returnTo = openSettings;
	go(settings, "translateX(16px)");
	$("settings-back").focus();
});

async function run() {
	const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
	const url = tab?.url ? new URL(tab.url) : null;
	// A blank tab or a browser page: nothing to show. The background takes
	// the popup off these, so this is only for a click before it did.
	if (!url || !/^https?:$/.test(url.protocol)) {
		if (tab?.id) await idle(tab.id).catch(() => {});
		window.close();
		return;
	}
	const hostname = url.hostname.replace(/^www\./, "");
	$("host").textContent = hostname;

	let page;
	try {
		const [result] = await chrome.scripting.executeScript({
			target: { tabId: tab.id },
			world: "MAIN",
			func: collect,
			args: [probes(technologies)],
		});
		page = result.result;
		tabId = tab.id;
		pageUrl = page.url;
	} catch {
		// a page the browser keeps extensions out of: the red cross says so
		await blocked(tab.id).catch(() => {});
		window.close();
		return;
	}

	// read beside the list, so robots.txt never holds it up
	offerTab = tab;
	if (setting("showOffers")) void readOffers();

	// with what the background found on this page since it loaded
	const all = merge(
		[await recall(tab.id, tab.url), detect(page, technologies, categories)],
		technologies,
		categories,
	);
	void remember(tab.id, tab.url, all);
	// keep the icon's count in step with the list
	void badge(tab.id, all.length).catch(() => {});
	if (all.length === 0) {
		status.textContent = "No known technology found on this page.";
		return;
	}
	show(all, hostname);
}

void run();
