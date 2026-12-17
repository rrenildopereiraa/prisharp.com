import { blocked, idle, show as badge } from "../background/badge.js";
import { collect, offers } from "../page/collect.js";
import { detect, probes } from "../engine/detect.js";
import { icons } from "../catalog/icons.js";
import { markdown } from "./markdown.js";
import { offered } from "../engine/offers.js";
import { outline } from "../page/outline.js";
import { packages } from "./packages.js";
import { set, setting } from "./settings.js";
import { symbol } from "./symbols.js";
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
const showCopy = $("show-copy");
const showInspect = $("show-inspect");
const showOffers = $("show-offers");
const offersLink = $("offers-link");

// The tab the popup read, for "Show on page".
let tabId;

// A square button with only an icon: Settings and Close.
const ICON =
	"d:f ai:c jc:c fs:0 w:8 h:8 bw:0 p:0 bg:transparent c:hint c:p h:c:label fv:os:s fv:ow:2 fv:oc:focus";

// A quiet button that reads as text: Copy, Copy the list.
const TEXT =
	"d:if ai:c g:2 bw:0 p:0 bg:transparent c:accent ff:sans fs:xs c:p h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

// Back to the page before, in the hint's color: "All 7", "Back".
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

// A site check's row, found: lower than a technology's.
const OFFER =
	"d:f ai:c g:3 w:100% h:10 px:1 bw:0 bg:transparent c:label ff:sans fs:xs ta:l c:p h:bg:paper fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus";

// A switch drawn as one of prisharp.com's keys: raised and white with "Off",
// filled with the accent with "On".
const KEY =
	"min-w:11 h:6 px:2 bw:1 ff:sans fs:xs c:p a:s:98 tp:a tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";
const KEY_STATE = {
	off: "bc:rim bg:raised c:hint bs-o:key h:c:label",
	on: "bc:edge bg:accent c:on-fill bs-o:key-fill",
};

// A setting with several values: one tinted button with the value's icon
// and name, which steps to the next value on each click.
const CYCLE =
	"p:r d:f ai:c g:2 h:8 px:3 bw:0 bg:accent/10 c:accent ff:sans fs:sm fw:500 ws:nw c:p h:bg:accent/15 a:s:97 tp:a tdu:150 @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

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
	span.className = `py:px px:2 ${classes}`;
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
		button.className = `${TEXT} fs:0`;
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
	$("badge").replaceChildren(badge);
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
		tech.version && tag(`v${tech.version}`, "bg:accent/10 c:accent"),
		tag(tech.category, "bw:1 bc:line c:hint"),
		tech.brand &&
			tag(
				brands.find((brand) => brand.id === tech.brand).name,
				"bw:1 bc:line c:hint",
			),
		...implied.map((name) => tag(`+ ${name}`, "bw:1 bc:line c:hint")),
	].filter(Boolean);
	if (tech.version)
		tags[0].setAttribute("aria-label", `Version ${tech.version}`);
	view(
		tech,
		{
			back: `All ${all.length}`,
			badge: icon(tech, "w:8 h:8"),
			tags,
			heading: "Found in the page",
		},
		row,
	);
}

// A tick in the accent for a site check found, a cross in the hint for
// what it doesn't, each named for screen readers.
function mark(found, size) {
	const svg = symbol(
		found ? "check" : "close",
		`d:b fs:0 ${size} ${found ? "c:accent" : "c:hint"}`,
	);
	svg.removeAttribute("aria-hidden");
	svg.setAttribute("role", "img");
	svg.setAttribute("aria-label", found ? "Found" : "Not found");
	return svg;
}

function openOffer(item, row) {
	view(
		item,
		{
			back: "Back",
			badge: mark(true, "w:8 h:8"),
			tags: [
				tag(item.summary, "bg:accent/10 c:accent"),
				tag("Site checks", "bw:1 bc:line c:hint"),
			],
			heading: "What was found",
		},
		row,
		offersPage,
	);
}

// One thing the site can offer: found, a row that opens what was found;
// not found, a quiet row with a cross.
function offerRow(item) {
	const li = document.createElement("li");
	li.className = "bbw:1 bbc:line";
	const name = document.createElement("span");
	name.className = `min-w:0 o:h to:e ws:nw ${item.found ? "c:label" : "c:hint"}`;
	name.textContent = item.name;
	const spacer = document.createElement("span");
	spacer.className = "fg:1";
	const parts = [mark(item.found, "w:4 h:4"), name, spacer];

	if (!item.found) {
		const row = document.createElement("span");
		row.className = "d:f ai:c g:3 h:10 px:1 fs:xs";
		row.append(...parts);
		li.append(row);
		return li;
	}
	const summary = document.createElement("span");
	summary.className = "fs:0 max-w:36 c:hint o:h to:e ws:nw";
	summary.textContent = item.summary;
	const button = document.createElement("button");
	button.type = "button";
	button.className = OFFER;
	button.setAttribute(
		"aria-label",
		`${item.name}, ${item.summary}. Show what was found`,
	);
	button.append(...parts, summary);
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
		`${found} of ${offerItems.length} found on ${hostOf(tab.url)}`;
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

function paintSwitch(button, on) {
	button.setAttribute("aria-checked", String(on));
	button.className = `${KEY} ${on ? KEY_STATE.on : KEY_STATE.off}`;
	button.textContent = on ? "On" : "Off";
}

// Each value of a setting with several, in the order a click steps through
// them: its name and its icon.
const CHOICES = {
	format: [
		["list", "List", "list"],
		["markdown", "Markdown", "markdown"],
	],
	theme: [
		["auto", "Auto", "contrast"],
		["light", "Light", "sun"],
		["dark", "Dark", "moon"],
	],
};

// Draws a setting's button for its value. On a click, the old name rolls up
// and out, blurring, as the new one rolls in from below, and the button
// eases to its new width. Nothing moves under reduced motion.
function paintCycle(button, roll = false) {
	const name = button.dataset.cycle;
	const choices = CHOICES[name];
	const index = Math.max(
		0,
		choices.findIndex(([value]) => value === setting(name)),
	);
	const [, text, icon] = choices[index];
	const next = choices[(index + 1) % choices.length][1];
	button.className = CYCLE;
	button.setAttribute("aria-label", `${text}. Change to ${next}`);

	const old = button.querySelector("[data-name]");
	const width = button.getBoundingClientRect().width;
	const glyph = symbol(icon, "d:b fs:0 w:4 h:4");
	const frame = document.createElement("span");
	frame.className = "p:r d:b h:5 lh:5 o:h";
	const label = document.createElement("span");
	label.className = "d:b";
	label.dataset.name = "";
	label.textContent = text;
	// on hover, the other values stacked above the button in the order a
	// click reaches them, the nearest the clearest: for Auto, Light then Dark
	const stack = document.createElement("span");
	stack.className =
		"p:a b:100% r:0 min-w:100% d:f fd:c py:1 pl:9 pr:3 bg:raised ws:nw pe:none tp:a tdu:150 @prm:tp:none";
	stack.dataset.peek = "";
	stack.ariaHidden = "true";
	const others = choices.length - 1;
	for (let step = 1; step <= others; step++) {
		const span = document.createElement("span");
		span.className = `d:b lh:5 ${step === others ? "o:50" : "o:30"}`;
		span.textContent = choices[(index + step) % choices.length][1];
		stack.append(span);
	}
	frame.append(label);
	button.replaceChildren(glyph, frame, stack);
	paintPeeks(button);
	if (!roll || !old || still.matches) return;

	const after = button.getBoundingClientRect().width;
	old.className = "p:a l:0 t:0 d:b";
	frame.append(old);
	const timing = { duration: 320, easing: EASE };
	button.animate([{ width: `${width}px` }, { width: `${after}px` }], timing);
	label.animate(
		[
			{ transform: "translateY(100%)", opacity: 0, filter: "blur(3px)" },
			{ transform: "none", opacity: 1, filter: "none" },
		],
		timing,
	);
	glyph.animate(
		[
			{ transform: "scale(0.6)", opacity: 0 },
			{ transform: "none", opacity: 1 },
		],
		timing,
	);
	old
		.animate(
			[
				{ transform: "none", opacity: 1, filter: "none" },
				{ transform: "translateY(-100%)", opacity: 0, filter: "blur(3px)" },
			],
			timing,
		)
		.finished.then(
			() => old.remove(),
			() => old.remove(),
		);
}

// The peeks show while the pointer is over the button or it has the focus.
function paintPeeks(button) {
	const on = button.matches(":hover, :focus-visible");
	for (const stack of button.querySelectorAll("[data-peek]")) {
		stack.classList.toggle("o:0", !on);
		stack.classList.toggle("tty:1", !on);
	}
}

for (const button of document.querySelectorAll("[data-cycle]")) {
	const name = button.dataset.cycle;
	paintCycle(button);
	for (const event of ["pointerenter", "pointerleave", "focus", "blur"]) {
		button.addEventListener(event, () => paintPeeks(button));
	}
	button.addEventListener("click", () => {
		const values = CHOICES[name].map(([value]) => value);
		const now = values.indexOf(setting(name));
		set(name, values[(now + 1) % values.length]);
		paintCycle(button, true);
		if (name === "theme") applyTheme();
		if (name === "format") paintCopies();
	});
}

paintSwitch(showInspect, setting("showInspect"));
showInspect.addEventListener("click", () => {
	set("showInspect", !setting("showInspect"));
	paintSwitch(showInspect, setting("showInspect"));
});

paintSwitch(showOffers, setting("showOffers"));
showOffers.addEventListener("click", () => {
	set("showOffers", !setting("showOffers"));
	paintSwitch(showOffers, setting("showOffers"));
	paintOffers();
	if (setting("showOffers")) void readOffers();
});

paintSwitch(showCopy, setting("showCopy"));
showCopy.addEventListener("click", () => {
	set("showCopy", !setting("showCopy"));
	paintSwitch(showCopy, setting("showCopy"));
	paintCopies();
});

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

	const all = detect(page, technologies, categories);
	// keep the icon's count in step with the list
	void badge(tab.id, all.length).catch(() => {});
	if (all.length === 0) {
		status.textContent = "No known technology found on this page.";
		return;
	}
	show(all, hostname);
}

void run();
