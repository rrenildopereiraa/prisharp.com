import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Swiper, from the class it adds to a carousel it starts", () => {
	const found = names(
		detect(
			page({
				dom: {
					".swiper-initialized, .swiper-container-initialized|": true,
				},
			}),
			technologies,
		),
	);
	assert.ok(found.includes("Swiper"));
});

test("react-slick's .slick-initialized is neither Slick nor jQuery", () => {
	const found = names(
		detect(
			page({
				classes: ["slick-initialized"],
				html: '<div class="slick-slider slick-initialized">',
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Slick"), found.join(", "));
	assert.ok(!found.includes("jQuery"), found.join(", "));
});

test("Fancybox 4 onwards and PhotoSwipe 5, without jQuery", () => {
	const found = names(
		detect(
			page({
				js: { "Fancybox.version": "6.1.15" },
				script: scripts(
					"/*!\n  * PhotoSwipe Lightbox 5.4.4 - https://photoswipe.com\n  * (c) 2024",
				),
			}),
			technologies,
		),
	);
	assert.ok(found.includes("FancyBox 6.1.15"));
	assert.ok(found.includes("PhotoSwipe 5.4.4"));
	assert.ok(!found.includes("jQuery"));
});

test("carousels and widgets, from the markup and styles they leave", () => {
	const dom = Object.fromEntries(
		[
			"#lightboxOverlay + #lightbox .lb-outerContainer",
			".owl-carousel.owl-loaded, .owl-wrapper-outer",
			"select.select2-hidden-accessible",
			"a[data-pswp-width], .pswp .pswp__scroll-wrap",
			"[data-aos].aos-init",
			".flickity-enabled",
		].map((selector) => [`${selector}|`, true]),
	);
	const found = names(
		detect(
			page({
				dom,
				classes: ["animate__animated"],
				css: ".fancybox__container{direction:ltr}",
			}),
			technologies,
		),
	);
	for (const name of [
		"FancyBox",
		"Lightbox",
		"Owl Carousel",
		"Select2",
		"PhotoSwipe",
		"AOS",
		"Flickity",
		"Animate.css",
	]) {
		assert.ok(found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("SelectWoo, WooCommerce's fork of Select2, is not Select2", () => {
	const found = names(
		detect(
			page({
				js: {
					"jQuery.fn.jquery": "3.7.1",
					"jQuery.fn.selectWoo": true,
					"jQuery.fn.select2.defaults": true,
				},
				dom: { "select.select2-hidden-accessible|": true },
				script: scripts("/*!\n * SelectWoo 1.0.11\n"),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Select2"));
});

test("Tom Select, SlimSelect and noUiSlider, from what they put on the elements they replace", () => {
	const on = (overrides) => names(detect(page(overrides), technologies));
	assert.ok(on({ domKey: ["tomselect"] }).includes("Tom Select"));
	assert.ok(
		on({ dom: { ".ts-wrapper > .ts-control|": true } }).includes("Tom Select"),
	);
	assert.ok(
		on({ dom: { ".ss-main[data-id^='ss-']|": true } }).includes("SlimSelect"),
	);
	assert.ok(on({ domKey: ["noUiSlider"] }).includes("noUiSlider"));
	assert.ok(
		on({ dom: { ".noUi-target > .noUi-base|": true } }).includes("noUiSlider"),
	);
	// a site's own classes of these names, with none of their structure
	const plain = on({ classes: ["ts-control", "ss-main", "noUi-target"] });
	for (const name of ["Tom Select", "SlimSelect", "noUiSlider"])
		assert.ok(!plain.includes(name), name);
});

test("Jetboost from its script on a Webflow site", () => {
	finds([
		{
			name: "Jetboost",
			page: { resources: ["https://cdn.jetboost.io/jetboost.js"] },
		},
	]);
	// a link to its site is not the script
	const found = names(
		detect(
			page({ resources: ["https://www.jetboost.io/pricing"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Jetboost"));
});

test("cmdk, from its code before a menu opens, and from a menu it draws", () => {
	// as linear.app and zed.dev ship it, minified
	const code = scripts(
		'var Ln=`[cmdk-group=""]`,Rn=`[cmdk-group-items=""]`,Vn=`cmdk-item-select`,Hn=`data-value`',
	);
	assert.ok(
		names(detect(page({ script: code }), technologies)).includes("cmdk"),
	);
	assert.ok(
		names(
			detect(page({ dom: { "[cmdk-root]|": true } }), technologies),
		).includes("cmdk"),
	);
});

test("Tailwind classes for cmdk's markup, and a page about it, are not cmdk", () => {
	// as ui.shadcn.com styles its menus: the classes name cmdk's attributes
	const styled = scripts(
		'className:"px-0! **:[[cmdk-group-heading]]:scroll-mt-16 **:[[cmdk-input]]:h-12"',
	);
	const found = names(
		detect(
			page({
				script: styled,
				html: "<p>A command menu built with cmdk fires cmdk-item-select.</p>",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("cmdk"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("AddToAny, from their scripts and calls", () => {
	finds([
		{
			name: "AddToAny",
			page: { resources: ["https://static.addtoany.com/menu/page.js"] },
		},
		{
			name: "AddToAny",
			page: {
				resources: ["https://static.addtoany.com/menu/svg/icons.39.svg.js"],
			},
		},
	]);
});

test("AddToAny is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.addtoany.com/buttons/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AddToAny"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("ShareThis, VK Open API, Instagram Embed, from their scripts and calls", () => {
	finds([
		{
			name: "ShareThis",
			page: {
				resources: [
					"https://platform-api.sharethis.com/js/sharethis.js#property=5f2c&product=inline-share-buttons",
				],
			},
		},
		{
			name: "VK Open API",
			page: { resources: ["https://vk.com/js/api/openapi.js?168"] },
		},
		{
			name: "Instagram Embed",
			page: { resources: ["https://www.instagram.com/embed.js"] },
		},
	]);
});

test("ShareThis is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://count-server.sharethis.com/v2.0/get_counts"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("ShareThis"), found.join(", "));
});

test("VK Open API is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://vk.ru/js/lang0_0.js"] }), technologies),
	);
	assert.ok(!found.includes("VK Open API"), found.join(", "));
});

test("Instagram Embed is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.instagram.com/p/abc123/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Instagram Embed"), found.join(", "));
});

test("Splide from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "Splide", page: { js: { "Splide.STATES": true } } }]);
});

test("3 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Embla Carousel",
			page: { js: { EmblaCarousel: true } },
		},
		{ name: "Awesomplete", page: { js: { "Awesomplete.all": true } } },
		{
			name: "intl-tel-input",
			page: { js: { "intlTelInputGlobals.getCountryData": true } },
		},
	]);
});

test("27 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "X for Websites",
			page: { resources: ["https://platform.twitter.com/widgets.js"] },
		},
		{
			name: "Facebook SDK for JavaScript",
			page: { resources: ["https://connect.facebook.net/en_US/sdk.js"] },
		},
		{
			name: "Kakao SDK for JavaScript",
			page: {
				resources: ["https://t1.kakaocdn.net/kakao_js_sdk/v1/kakao.min.js"],
			},
		},
		{
			name: "TradingView Widgets",
			page: {
				resources: [
					"https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js",
				],
			},
		},
		{
			name: "Elfsight",
			page: { resources: ["https://static.elfsight.com/platform/platform.js"] },
		},
		{
			name: "Juicer",
			page: {
				resources: [
					"https://www.juicer.io/embed-8f95738c9a4e21269343ef007779165ea0a311d1b7d21e622513e89d608bdabe.css",
				],
			},
		},
		{
			name: "Curator",
			page: {
				resources: [
					"https://cdn.curator.io/published/2e04f1f4-8a43-461a-815b-5b42e5d919ec.js",
				],
			},
		},
		{
			name: "Flockler",
			page: {
				resources: ["https://plugins.flockler.com/embed/v3/embed-grid.js"],
			},
		},
		{
			name: "StorifyMe",
			page: {
				resources: [
					"https://c77.cdn.storifyme.com/static/web-components/storifyme-elements-v2.min.js?v=93d3d30227",
				],
			},
		},
		{
			name: "Embedly",
			page: {
				resources: [
					"https://cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fplayer.vimeo.com%2Fvideo%2F1151074579%3Fapp_id%3D122963&dntp=1&display_name=Vimeo&url=https%3A%2F%2Fvimeo.com%2F1151074579&image=https%3A%2F%2Fi.vimeocdn.com%2Fvideo%2F2102134133-a70ed0e1ed837789b74d6c6e9e556166d96fcae50ed80e1541c1412dc13e260a-d_1280%3Fregion%3Dus&type=text%2Fhtml&schema=vimeo",
				],
			},
		},
		{
			name: "SoundCloud Widget",
			page: { resources: ["https://w.soundcloud.com/player/api.js"] },
		},
		{
			name: "Spreaker",
			page: {
				resources: [
					"https://widget.spreaker.com/player?episode_id=69098857&theme=light&playlist=false&playlist-continuous=false&chapters-image=true&episode_image_position=left&hide-logo=false&hide-likes=false&hide-comments=true&hide-sharing=false&hide-download=false&color=eb144c",
				],
			},
		},
		{
			name: "Infogram",
			page: {
				resources: ["https://e.infogram.com/js/dist/embed-loader-min.js"],
			},
		},
		{
			name: "Flourish",
			page: {
				resources: ["https://public.flourish.studio/resources/embed.js"],
			},
		},
		{
			name: "Pinterest Widgets",
			page: {
				resources: [
					"https://assets.pinterest.com/js/pinit_main.js?0.64273504497811",
				],
			},
		},
		{
			name: "Telegram Widgets",
			page: {
				resources: [
					"https://oauth.telegram.org/embed/Bitget3rd_bot?origin=https%3A%2F%2Fwww.bitget.com&return_to=https%3A%2F%2Fwww.bitget.com%2F&size=large&userpic=true&request_access=write",
				],
			},
		},
		{
			name: "Apple Podcasts Embed",
			page: {
				resources: [
					"https://embed.podcasts.apple.com/us/podcast/the-macrumors-show/id1602394741?size=large",
				],
			},
		},
		{
			name: "Altmetric",
			page: {
				resources: [
					"https://embed.altmetric.com/assets/altmetric_badges-cd1c3c29e4c10b069681feca3b330ee975180299de2c8fdb1bc0cf7426385ac6.js",
				],
			},
		},
		{
			name: "Discord Widget",
			page: {
				resources: [
					"https://discord.com/widget?id=1270224963265364008&theme=dark",
				],
			},
		},
		{
			name: "Glide.js",
			page: {
				resources: ["https://unpkg.com/@glidejs/glide@3.4.1/dist/glide.min.js"],
			},
		},
		{
			name: "GLightbox",
			page: {
				resources: [
					"https://www.ccc.de/stylesheets/glightbox.min.css?v=1782837706",
				],
			},
		},
		{
			name: "Tiny Slider",
			page: {
				resources: [
					"https://cdnjs.cloudflare.com/ajax/libs/tiny-slider/2.9.2/min/tiny-slider.js",
				],
			},
		},
		{
			name: "Keen-Slider",
			page: {
				resources: [
					"https://cdn.jsdelivr.net/npm/keen-slider@latest/keen-slider.min.css",
				],
			},
		},
		{
			name: "Masonry",
			page: {
				resources: ["https://c0.wp.com/c/7.2/wp-includes/js/masonry.min.js"],
			},
		},
		{
			name: "mmenu.js",
			page: { resources: ["https://www.babepedia.com/mmenu/mmenu-light.css"] },
		},
		{
			name: "DataTables",
			page: {
				resources: [
					"https://raptive.com/wp-content/plugins/tablepress-premium/modules/css/build/datatables.buttons.css?ver=3.4.1",
				],
			},
		},
		{
			name: "lightGallery",
			page: {
				resources: [
					"https://cdnjs.cloudflare.com/ajax/libs/lightgallery/1.6.11/css/lightgallery.min.css",
				],
			},
		},
	]);
});

test("Instagram Embed, also from the name its script sets", () => {
	finds([
		{
			name: "Instagram Embed",
			page: { js: { "instgrm.Embeds.process": true } },
		},
	]);
});

test("Ad pixels and apps of the same companies, and the Masonry name Isotope sets, are not these widgets", () => {
	const found = names(
		detect(
			page({
				resources: ["https://connect.facebook.net/en_US/fbevents.js"],
				js: {
					"twttr.conversion.track": true,
					"Telegram.WebApp.ready": true,
					Masonry: true,
				},
			}),
			technologies,
		),
	);
	for (const name of [
		"Facebook SDK for JavaScript",
		"X for Websites",
		"Telegram Widgets",
		"Masonry",
	])
		assert.ok(!found.includes(name), found.join(", "));
});

test("Sonner and Vaul, from the toasts and drawers they draw", () => {
	finds([
		{ name: "Sonner", page: { dom: { "[data-sonner-toaster]|": true } } },
		{
			name: "Vaul",
			page: {
				dom: {
					"[data-vaul-drawer], [data-vaul-overlay], [data-vaul-drawer-wrapper]|": true,
				},
			},
		},
	]);
});

test("styles written for a toast or a drawer are neither Sonner nor Vaul", () => {
	const found = names(
		detect(
			page({
				css: ".group-data-\\[vaul-drawer-direction\\=bottom\\]\\/drawer-content\\:block{display:block}[data-sonner-toaster]{z-index:9}",
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Sonner"), found.join(", "));
	assert.ok(!found.includes("Vaul"), found.join(", "));
});
