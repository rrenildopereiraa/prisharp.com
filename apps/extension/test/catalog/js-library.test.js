import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("small libraries read their version from their global", () => {
	const found = names(
		detect(
			page({
				js: {
					"Alpine.version": "3.14.9",
					"htmx.version": "2.0.4",
					"gsap.version": "3.13.0",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Alpine.js 3.14.9",
		"GSAP 3.13.0",
		"htmx 2.0.4",
	]);
});

test("an attribute alone does not claim Alpine.js or htmx", () => {
	const found = names(
		detect(
			page({ dom: { "[x-data]|": true }, attrPrefix: ["hx-"] }),
			technologies,
		),
	);
	assert.deepEqual(found, []);
});

test("an Adobe stack: AEM, Launch, React Aria, MobX, core-js and S3", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://account.adobe.com/etc.clientlibs/account/clientlibs/main.js",
					"https://assets.adobedtm.com/abc/launch-123.min.js",
				],
				js: {
					"_satellite.buildInfo.turbineVersion": "29.0.0",
					__mobxGlobals: true,
					"__core-js_shared__.versions.0.version": "3.46.0",
				},
				attrPrefix: ["data-react-aria-"],
				headers: { server: "AmazonS3" },
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Adobe Experience Manager",
		"Adobe Launch",
		"Amazon S3",
		"Amazon Web Services",
		"MobX",
		"React",
		"React Aria",
		"core-js 3.46.0",
	]);
});

test("libraries, from the globals, classes and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.ui.version": "1.14.2",
					"jQuery.migrateVersion": "4.0.2",
					"jQuery.fn.slick": true,
					"Modernizr._version": "3.13.1",
					"lazySizes.cfg": true,
					"Popper.createPopper": true,
					"_.VERSION": "1.13.8",
					"moment.version": "2.31.0",
				},
				script: {
					[String.raw`Swiper (\d+\.\d+\.\d+)\s+\*\s+Most modern mobile touch slider/`]:
						"14.4.0",
					[String.raw`\/\*! lazysizes - v(\d+\.\d+\.\d+)/`]: "5.3.2",
					[String.raw`@popperjs\/core v(\d+\.\d+\.\d+)/`]: "2.11.8",
				},
				domKey: ["__k"],
			}),
			technologies,
		),
	);
	for (const name of [
		"jQuery UI 1.14.2",
		"jQuery Migrate 4.0.2",
		"Slick",
		"Swiper 14.4.0",
		"Modernizr 3.13.1",
		"LazySizes 5.3.2",
		"Popper 2.11.8",
		"Underscore.js 1.13.8",
		"Moment.js 2.31.0",
		"Preact",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Lodash's _.VERSION is not Underscore.js", () => {
	const found = names(
		detect(
			page({
				js: {
					"_.VERSION": "4.17.21",
					"_.runInContext": true,
					"_.flatMapDeep": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Lodash 4.17.21"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

// GoDaddy's site builder ships a custom Lodash with neither runInContext
// nor flatMapDeep
test("a custom Lodash build is Lodash, not Underscore.js", () => {
	const found = names(
		detect(page({ js: { "_.VERSION": "4.17.5" } }), technologies),
	);
	assert.ok(found.includes("Lodash 4.17.5"), found.join(", "));
	assert.ok(!found.some((name) => name.startsWith("Underscore.js")));
});

test("the lazyloaded class alone is not LazySizes", () => {
	const found = names(detect(page({ classes: ["lazyloaded"] }), technologies));
	assert.ok(!found.includes("LazySizes"));
});

test("ten more libraries, from the globals and banners they leave", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fancybox.version": "3.5.7",
					"lightbox.imageCountLabel": true,
					"jQuery.fn.owlCarousel": true,
					"Isotope.LayoutMode": true,
					"jQuery.fn.select2.defaults": true,
					PhotoSwipeUI_Default: true,
					"AOS.refreshHard": true,
					"Flickity.Cell": true,
					"Hammer.VERSION": "2.0.8",
				},
				script: scripts(
					"/*!\n * Lightbox v2.12.0\n * by Lokesh Dhakar",
					"/**\n * Owl Carousel v2.3.4\n * Copyright 2013-2018 David Deutsch",
					"/*!\n * Isotope PACKAGED v3.0.6\n *",
					"/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2 */",
					"/*! PhotoSwipe - v4.1.3 - 2019-01-08",
					"/*!\n * Flickity PACKAGED v3.0.0\n * Touch, responsive, flickable carousels",
				),
				css: "/*!\n * animate.css - https://animate.style/\n * Version - 4.1.1\n",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox 3.5.7",
		"Lightbox 2.12.0",
		"Owl Carousel 2.3.4",
		"Isotope 3.0.6",
		"Select2 4.1.0",
		"Animate.css 4.1.1",
		"PhotoSwipe 4.1.3",
		"AOS",
		"Flickity 3.0.0",
		"Hammer.js 2.0.8",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("Motion, GSAP and web-vitals, from what they keep on window once bundled", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ js: { MotionIsMounted: true } }).includes("Motion"));
	assert.ok(on({ js: { "gsapVersions.0": "3.12.5" } }).includes("GSAP 3.12.5"));
	assert.ok(on({ js: { "webVitals.onLCP": true } }).includes("web-vitals"));
	assert.ok(
		on({
			resources: ["https://unpkg.com/web-vitals@4.2.4/dist/web-vitals.iife.js"],
		}).includes("web-vitals 4.2.4"),
	);
	// a page with neither, its own animation code named alike
	const plain = on({ js: { motionConfig: true, webVitalsReport: true } });
	for (const name of ["Motion", "GSAP", "web-vitals"])
		assert.ok(!plain.some((found) => found.startsWith(name)), name);
});

test("charts, dates, animation and streams, from their globals and the keys they write", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	const cases = [
		[{ js: { "dayjs.extend": true } }, "Day.js"],
		[
			{
				resources: ["https://cdn.jsdelivr.net/npm/dayjs@1.11.13/dayjs.min.js"],
			},
			"Day.js 1.11.13",
		],
		[{ script: scripts('const k="$isDayjsObject",p=function(e){') }, "Day.js"],
		[{ js: { "d3.version": "7.9.0", "d3.select": true } }, "D3.js 7.9.0"],
		[{ js: { "d3.select": true } }, "D3.js"],
		[{ js: { "Chart.version": "4.4.1" } }, "Chart.js 4.4.1"],
		[{ domKey: ["$chartjs"] }, "Chart.js"],
		[{ js: { "AnimeJS.0.version": "4.5.0" } }, "Anime.js 4.5.0"],
		[{ js: { "anime.version": "3.2.2" } }, "Anime.js 3.2.2"],
		[
			{
				script: scripts(
					"(this),this.name=`ObjectUnsubscribedError`,this.message=`object unsubscribed`})",
				),
			},
			"RxJS",
		],
		[{ js: { "tippy.version": "6.3.7" } }, "Tippy.js 6.3.7"],
		[{ domKey: ["_tippy"] }, "Tippy.js"],
		[{ domKey: ["_flatpickr"] }, "Flatpickr"],
		[{ dom: { ".flatpickr-calendar|": true } }, "Flatpickr"],
		[{ js: { "Choices.version": "11.2.4" } }, "Choices.js 11.2.4"],
		[{ dom: { ".choices[data-type] > .choices__inner|": true } }, "Choices.js"],
		[{ js: { "Sortable.version": "1.15.6" } }, "SortableJS 1.15.6"],
		[{ domKey: ["Sortable1"] }, "SortableJS"],
		[{ js: { "Dropzone.version": "6.0.0-beta.2" } }, "Dropzone 6.0.0-beta.2"],
		[{ domKey: ["dropzone"] }, "Dropzone"],
	];
	for (const [overrides, name] of /** @type {[object, string][]} */ (cases))
		assert.ok(
			on(overrides).includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
});

test("look-alikes of these libraries are not them", () => {
	const found = names(
		detect(
			page({
				js: { d3: true, dayjsLocale: true, Chart: true },
				// a site's own error with the same words, and docs that name them
				script: scripts(
					'throw new Error("object unsubscribed")',
					'const link="https://day.js.org/docs/en/plugin/plugin"',
				),
				classes: ["dropzone", "choices"],
			}),
			technologies,
		),
	);
	for (const name of [
		"Day.js",
		"D3.js",
		"Chart.js",
		"RxJS",
		"Dropzone",
		"Choices.js",
		"SortableJS",
	])
		assert.ok(!found.some((one) => one.startsWith(name)), name);
});

test("KaTeX from its own stylesheet, not a site's styles for its output", () => {
	const found = (css) => names(detect(page({ css }), technologies));
	assert.ok(
		found(
			"@font-face{font-display:block;font-family:KaTeX_AMS;font-style:normal}",
		).includes("KaTeX"),
	);
	assert.ok(
		found(
			'.katex{font:normal 1.21em KaTeX_Main,"Times New Roman",serif}',
		).includes("KaTeX"),
	);
	// lovable.dev styles KaTeX's output in its chat, with no KaTeX on the page
	assert.ok(
		!found(
			".prose-chat .katex-display{overscroll-behavior-x:contain}",
		).includes("KaTeX"),
	);
});

test("Polyfill.io from its path, on a site's own copy too, and its banner", () => {
	finds([
		{
			name: "Polyfill.io",
			page: {
				resources: [
					"https://assets.guim.co.uk/polyfill.io/v3/polyfill.min.js?rum=0&features=es6",
				],
			},
		},
		{
			name: "Polyfill.io",
			version: "3.111.0",
			page: {
				script: scripts(
					"/*\n * Polyfill service v3.111.0\n * Disable minification (remove `.min` from URL path) for more info */",
				),
			},
		},
	]);
	// a file of a site's own polyfills is not the service
	const found = names(
		detect(
			page({ resources: ["https://example.com/js/polyfill.min.js"] }),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Polyfill.io")));
});

test("38 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{ name: "js-cookie", page: { js: { "Cookies.withConverter": true } } },
		{ name: "Zod", page: { js: { __zod_globalRegistry: true } } },
		{
			name: "vanilla-lazyload",
			page: { js: { "LazyLoad.resetStatus": true } },
		},
		{
			name: "DOMPurify",
			version: "3.3.3",
			page: { js: { "DOMPurify.removed": true, "DOMPurify.version": "3.3.3" } },
		},
		{ name: "Waypoints", page: { js: { "Waypoint.invokeAll": true } } },
		{ name: "iframe-resizer", page: { js: { iFrameResize: true } } },
		{ name: "Picturefill", page: { js: { "picturefill._.supSrcset": true } } },
		{ name: "CryptoJS", page: { js: { "CryptoJS.lib.WordArray": true } } },
		{ name: "js-xss", page: { js: { "filterXSS.whiteList": true } } },
		{ name: "JSON3", page: { js: { "JSON3.runInContext": true } } },
		{ name: "Lottie", page: { js: { "lottie.loadAnimation": true } } },
		{
			name: "hls.js",
			version: "1.6.15",
			page: {
				js: {
					"Hls.Events.MEDIA_ATTACHED": "hlsMediaAttached",
					"Hls.version": "1.6.15",
				},
			},
		},
		{
			name: "Axios",
			page: { js: { "axios.defaults.transformRequest": true } },
		},
		{
			name: "Mustache.js",
			version: "4.2.0",
			page: { js: { "Mustache.tags": true, "Mustache.version": "4.2.0" } },
		},
		{ name: "sprintf.js", page: { js: { sprintf: true, vsprintf: true } } },
		{ name: "PubSubJS", page: { js: { "PubSub.subscribeOnce": true } } },
		{
			name: "UAParser.js",
			version: "1.0.36",
			page: {
				js: { "UAParser.BROWSER.NAME": "name", "UAParser.VERSION": "1.0.36" },
			},
		},
		{ name: "FileSaver.js", page: { js: { "saveAs.saveAs": true } } },
		{ name: "IMask", page: { js: { "IMask.Masked": true } } },
		{ name: "Mousetrap", page: { js: { "Mousetrap.stopCallback": true } } },
		{
			name: "Lenis",
			version: "1.3.26",
			page: { js: { lenisVersion: "1.3.26" } },
		},
		{ name: "Micromodal.js", page: { js: { "MicroModal.show": true } } },
		{ name: "SweetAlert2", page: { js: { "swal.clickConfirm": true } } },
		{
			name: "MathJax",
			version: "3.2.2",
			page: { js: { "MathJax.version": "3.2.2" } },
		},
		{
			name: "ScrollMagic",
			version: "2.0.8",
			page: {
				js: { "ScrollMagic.Controller": true, "ScrollMagic.version": "2.0.8" },
			},
		},
		{ name: "Autosize", page: { js: { "autosize.destroy": true } } },
		{ name: "Nano Stores", page: { js: { "nanostoresGlobal.epoch": 6 } } },
		{ name: "detectIncognito", page: { js: { detectIncognito: true } } },
		{
			name: "webcomponents.js",
			page: { js: { "WebComponents.waitFor": true } },
		},
		{
			name: "Punycode.js",
			version: "1.3.2",
			page: { js: { "punycode.toASCII": true, "punycode.version": "1.3.2" } },
		},
		{ name: "Google API Client", page: { js: { "gapi.load": true } } },
		{ name: "js-sha256", page: { js: { "sha256.sha224.hmac": true } } },
		{
			name: "focus-visible",
			page: { js: { applyFocusVisiblePolyfill: true } },
		},
		{ name: "loadCSS", page: { js: { "loadCSS.relpreload": true } } },
		{ name: "QRCode.js", page: { js: { "QRCode.CorrectLevel.H": 2 } } },
		{ name: "SystemJS", page: { js: { "System.prepareImport": true } } },
		{
			name: "js-base64",
			version: "2.6.4",
			page: { js: { "Base64.extendString": true, "Base64.VERSION": "2.6.4" } },
		},
		{ name: "Lozad.js", page: { js: { lozad: true } } },
	]);
});

test("13 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{ name: "Howler.js", page: { js: { "Howler._html5AudioPool": true } } },
		{ name: "YUI", page: { js: { "YUI.applyConfig": true } } },
		{ name: "JSZip", page: { js: { "JSZip.support": true } } },
		{ name: "jsrsasign", page: { js: { "KJUR.asn1": true } } },
		{ name: "ES6-Promise", page: { js: { "ES6Promise.polyfill": true } } },
		{
			name: "ES Module Shims",
			page: { js: { "importShim.addImportMap": true } },
		},
		{ name: "JsBarcode", page: { js: { "JsBarcode.getModule": true } } },
		{
			name: "JSEncrypt",
			version: "3.1.1",
			page: { js: { "JSEncrypt.version": "3.1.1" } },
		},
		{
			name: "Google Code Prettify",
			page: { js: { PR_SHOULD_USE_CONTINUATION: true } },
		},
		{ name: "browser-update.org", page: { js: { $buoop: true } } },
		{ name: "pako", page: { js: { "pako.Deflate": true } } },
		{ name: "Marked", page: { js: { "marked.setOptions": true } } },
		{
			name: "hotkeys-js",
			page: { js: { "hotkeys.getPressedKeyCodes": true } },
		},
	]);
});

test("Shiki and tRPC, from what they leave in the page and its requests", () => {
	finds([
		{ name: "Shiki", page: { dom: { "pre.shiki|": true } } },
		{ name: "Shiki", page: { dom: { "span[style*='--shiki-']|": true } } },
		{
			name: "tRPC",
			page: {
				resources: [
					"https://crushon.ai/api/trpc/banner.getBannerList?batch=1&input=%7B%220%22%3A%7B%7D%7D",
				],
			},
		},
	]);
});

test("look-alikes of Shiki and tRPC are not them", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	// a site's own styles for Shiki's output, with no block on the page
	assert.deepEqual(
		found({ css: "pre.shiki{background:var(--shiki-dark-bg)}" }),
		[],
	);
	// a /trpc/ path without a batch
	assert.deepEqual(
		found({ resources: ["https://acme.com/docs/trpc/getting-started"] }),
		[],
	);
	// its client's error name alone, which widgets that bundle it carry too
	assert.deepEqual(
		found({
			script: scripts(
				'this.data=r?.result?.error.data,this.name="TRPCClientError"',
			),
		}),
		[],
	);
});

test("Partytown, from the scripts it moves, its settings and its files", () => {
	finds([
		{
			name: "Partytown",
			page: { dom: { "script[type^='text/partytown']|": true } },
		},
		{ name: "Partytown", page: { js: { "partytown.forward": true } } },
		{
			name: "Partytown",
			page: {
				resources: [
					"https://www.redgifs.com/~partytown/partytown-sandbox-sw.html?1797179462843",
				],
			},
		},
	]);
});

test("Next.js's own script loader, which can hand work to Partytown, is not it", () => {
	const found = names(
		detect(
			page({
				script: scripts(
					'"worker"===l&&g.setAttribute("type","text/partytown")',
				),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Partytown"), found.join(", "));
});

test("TanStack Query, Jotai, Yjs, XRegExp and Polymer, from their globals", () => {
	finds([
		{
			name: "TanStack Query",
			page: { js: { "__TANSTACK_QUERY_CLIENT__.getQueryData": true } },
		},
		{
			name: "TanStack Query",
			page: { js: { "__REACT_QUERY_STATE__.queries": true } },
		},
		{ name: "Jotai", page: { js: { __JOTAI_DEFAULT_STORE__: true } } },
		{ name: "Yjs", page: { js: { "__ $YJS$ __": true } } },
		{
			name: "XRegExp",
			version: "3.2.0",
			page: { js: { "XRegExp.version": "3.2.0" } },
		},
		{
			name: "Polymer",
			version: "3.5.0",
			page: { js: { "Polymer.version": "3.5.0" } },
		},
	]);
});

test("code that only names those libraries is none of them", () => {
	const found = names(
		detect(
			page({
				js: { "SyntaxHighlighter.regexLib": true },
				script: scripts(
					'throw Error("No QueryClient set, use QueryClientProvider to set one");"polymer-element.js";"https://github.com/pmndrs/jotai";"xregexp"',
				),
			}),
			technologies,
		),
	);
	for (const name of ["TanStack Query", "Jotai", "Yjs", "XRegExp", "Polymer"])
		assert.ok(!found.includes(name), name);
});

test("Apache ECharts, Recharts and visx, from the charts they draw", () => {
	finds([
		{
			name: "Apache ECharts",
			version: "5.5.0",
			page: { js: { "echarts.version": "5.5.0" } },
		},
		{
			name: "Apache ECharts",
			page: { dom: { "[_echarts_instance_]|": true } },
		},
		{
			name: "Recharts",
			page: { dom: { ".recharts-wrapper .recharts-surface|": true } },
		},
		{ name: "visx", page: { dom: { "g.visx-group|": true } } },
	]);
});

test("styles written for charts, with no chart drawn, are not a chart library", () => {
	const found = names(
		detect(
			page({
				classes: ["[&_.recharts-wrapper]:cursor-pointer!", "echarts"],
				css: ".recharts-wrapper .recharts-tooltip-wrapper{z-index:1}.visx-group{fill:red}",
			}),
			technologies,
		),
	);
	for (const name of ["Apache ECharts", "Recharts", "visx"])
		assert.ok(!found.includes(name), name);
});

test("Floating UI, from its attributes, and not from styles that name them", () => {
	finds([{ name: "Floating UI", page: { attrPrefix: ["data-floating-ui-"] } }]);
	const found = names(
		detect(
			page({ css: ":root [data-floating-ui-portal]{z-index:9}" }),
			technologies,
		),
	);
	assert.ok(!found.includes("Floating UI"), found.join(", "));
});

test("React Three Fiber, from its errors beside a Three.js canvas", () => {
	const canvas = { "canvas[data-engine^='three.js']|": true };
	const code = scripts(
		'throw Error(`R3F: Cannot set "${n}". Ensure it is an object before setting "${u}".`)',
	);
	finds([
		{ name: "React Three Fiber", page: { dom: canvas, script: code } },
		{ name: "Three.js", page: { dom: canvas, script: code } },
	]);
	const found = (overrides) => names(detect(page(overrides), technologies));
	// TresJS, for Vue: the same canvas, and code that names `__r3f`
	assert.ok(
		!found({
			dom: canvas,
			script: scripts("if(t.__r3f)return t.__r3f.root"),
		}).includes("React Three Fiber"),
	);
	// its code in a bundle, with nothing drawn on the page
	assert.ok(!found({ script: code }).includes("React Three Fiber"));
});

test("Shiki is not found from code blocks Prism highlights", () => {
	const found = names(
		detect(
			page({
				js: { "Prism.languages": true },
				dom: {
					"pre[class*='language-'] .token, code[class*='language-'] .token|": true,
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found, ["Prism"]);
});

test("Apollo Client, from the client and the cache it leaves on window", () => {
	finds([
		{
			name: "Apollo Client",
			version: "3.14.1",
			page: {
				js: {
					"__APOLLO_CLIENT__.version": "3.14.1",
					"__APOLLO_CLIENT__.cache": true,
				},
			},
		},
		{
			name: "Apollo Client",
			page: {
				js: { __APOLLO_STATE__: true, "__APOLLO_STATE__.ROOT_QUERY": true },
			},
		},
		// the cache as text, as autohero.com writes it
		{
			name: "Apollo Client",
			page: {
				js: { __APOLLO_STATE__: '{"ROOT_QUERY":{"__typename":"Query"}}' },
			},
		},
	]);
});

test("Apollo Client is not found from Apollo.io's tracker, or a name left empty", () => {
	const found = (overrides) => names(detect(page(overrides), technologies));
	assert.deepEqual(
		found({
			resources: [
				"https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache=abc",
			],
		}),
		["Apollo.io"],
	);
	// the placeholder 500px.com leaves unfilled
	assert.deepEqual(found({ js: { __APOLLO_STATE__: "__APOLLO_STATE__" } }), []);
});

test("Cloudflare Rocket Loader, from its script", () => {
	finds([
		{
			name: "Cloudflare Rocket Loader",
			page: {
				resources: [
					"https://thehackernews.com/cdn-cgi/scripts/7d0fa10a/cloudflare-static/rocket-loader.min.js",
				],
			},
		},
	]);
});

test("Cloudflare Rocket Loader is not found from Cloudflare's other scripts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://example.com/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Cloudflare Rocket Loader"), found.join(", "));
});
