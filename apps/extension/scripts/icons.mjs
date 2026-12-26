// Writes the svgl logos Prisharp ships into assets/icons/tech, so the popup draws
// them from the extension itself. A technology without one here falls back
// to its site's favicon. Run `pnpm icons` after adding a technology.

import { writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const svgl = await import("@ridemountainpig/svgl-react");
const simple = await import("simple-icons");

// Icon name, then its Simple Icons mark, drawn in the brand's own color. The
// marks share one 24px grid, so they sit alike in the popup's boxes.
const marks = {
	ariakit: "siAriakit",
	stencil: "siStencil",
	"apollo-client": "siApollographql",
	polymer: "siPolymerproject",
	echarts: "siApacheecharts",
	ionicons: "siIonic",
	php: "siPhp",
	plesk: "siPlesk",
	"wp-engine": "siWpengine",
	pantheon: "siPantheon",
	"spotify-pixel": "siSpotify",
	"baidu-tongji": "siBaidu",
	"quora-pixel": "siQuora",
	"line-tag": "siLine",
	"nextdoor-ads": "siNextdoor",
	adfit: "siKakao",
	adroll: "siAdroll",
	"instagram-embed": "siInstagram",
	"vk-open-api": "siVk",
	fred: "siMdnwebdocs",
	crowdin: "siCrowdin",
	mailchimp: "siMailchimp",
	afterpay: "siAfterpay",
	airbrake: "siAirbrake",
	akamai: "siAkamai",
	algolia: "siAlgolia",
	alpinejs: "siAlpinedotjs",
	amp: "siAmp",
	animejs: "siAnimedotjs",
	apple: "siApple",
	applepay: "siApplepay",
	backbonedotjs: "siBackbonedotjs",
	"base-ui": "siBaseui",
	bigcommerce: "siBigcommerce",
	blazor: "siBlazor",
	braintree: "siBraintree",
	brevo: "siBrevo",
	bulma: "siBulma",
	"bunny-fonts": "siBunnydotnet",
	calendly: "siCalendly",
	"campaign-manager-360": "siGooglecampaignmanager360",
	chakraui: "siChakraui",
	chatwoot: "siChatwoot",
	clerk: "siClerk",
	cloudflare: "siCloudflare",
	cloudinary: "siCloudinary",
	codemirror: "siCodemirror",
	codesandbox: "siCodesandbox",
	stackblitz: "siStackblitz",
	contentful: "siContentful",
	craftcms: "siCraftcms",
	datadog: "siDatadog",
	datocms: "siDatocms",
	deno: "siDeno",
	disqus: "siDisqus",
	docsify: "siDocsify",
	dotnet: "siDotnet",
	drupal: "siDrupal",
	eleventy: "siEleventy",
	elm: "siElm",
	ember: "siEmberdotjs",
	envoyproxy: "siEnvoyproxy",
	express: "siExpress",
	fastly: "siFastly",
	fathom: "siFathom",
	fly: "siFlydotio",
	fontawesome: "siFontawesome",
	formspree: "siFormspree",
	fresh: "siFresh",
	g2: "siG2",
	gatsby: "siGatsby",
	ghost: "siGhost",
	gitbook: "siGitbook",
	github: "siGithub",
	godaddy: "siGodaddy",
	google: "siGooglefonts",
	"google-ads": "siGoogleads",
	googleadsense: "siGoogleadsense",
	googlechrome: "siGooglechrome",
	googlesignin: "siGoogle",
	googletagmanager: "siGoogletagmanager",
	greenhouse: "siGreenhouse",
	gumroad: "siGumroad",
	hexo: "siHexo",
	honeybadger: "siHoneybadger",
	hostinger: "siHostinger",
	hotjar: "siHotjar",
	hotwire: "siHotwire",
	htmx: "siHtmx",
	hubspot: "siHubspot",
	hugo: "siHugo",
	inertia: "siInertia",
	intercom: "siIntercom",
	jekyll: "siJekyll",
	jquery: "siJquery",
	keycdn: "siKeycdn",
	klarna: "siKlarna",
	laravel: "siLaravel",
	lemonsqueezy: "siLemonsqueezy",
	leptos: "siLeptos",
	lit: "siLit",
	livechat: "siLivechat",
	lodash: "siLodash",
	mantine: "siMantine",
	mapbox: "siMapbox",
	maplibre: "siMaplibre",
	materialformkdocs: "siMaterialformkdocs",
	matomo: "siMatomo",
	meilisearch: "siMeilisearch",
	meta: "siMeta",
	meteor: "siMeteor",
	mixpanel: "siMixpanel",
	mobx: "siMobx",
	mui: "siMui",
	"naver-analytics": "siNaver",
	netlify: "siNetlify",
	newrelic: "siNewrelic",
	nextjs: "siNextdotjs",
	nextra: "siNextra",
	nginx: "siNginx",
	nuxt: "siNuxt",
	osano: "siOsano",
	payloadcms: "siPayloadcms",
	phoenixframework: "siPhoenixframework",
	phosphor: "siPhosphoricons",
	pinterest: "siPinterest",
	platformdotsh: "siPlatformdotsh",
	plausibleanalytics: "siPlausibleanalytics",
	preact: "siPreact",
	primeng: "siPrimeng",
	primereact: "siPrimereact",
	primevue: "siPrimevue",
	prismic: "siPrismic",
	pusher: "siPusher",
	qualtrics: "siQualtrics",
	radix: "siRadixui",
	rails: "siRubyonrails",
	railway: "siRailway",
	"rakuten-advertising": "siRakuten",
	react: "siReact",
	readthedocs: "siReadthedocs",
	reddit: "siReddit",
	rekaui: "siRekaui",
	render: "siRender",
	replit: "siReplit",
	rollbar: "siRollbar",
	sanity: "siSanity",
	sentry: "siSentry",
	shadcn: "siShadcnui",
	shopware: "siShopware",
	simpleanalytics: "siSimpleanalytics",
	snapchat: "siSnapchat",
	sphinx: "siSphinx",
	square: "siSquare",
	stimulus: "siStimulus",
	storyblok: "siStoryblok",
	svelte: "siSvelte",
	tailwind: "siTailwindcss",
	tanstack: "siTanstack",
	threejs: "siThreedotjs",
	trustpilot: "siTrustpilot",
	uikit: "siUikit",
	umami: "siUmami",
	umbraco: "siUmbraco",
	underscoredotjs: "siUnderscoredotjs",
	unpkg: "siUnpkg",
	v0: "siV0",
	vaadin: "siVaadin",
	vercel: "siVercel",
	vimeo: "siVimeo",
	webawesome: "siWebawesome",
	webflow: "siWebflow",
	wistia: "siWistia",
	wix: "siWix",
	wordpress: "siWordpress",
	wprocket: "siWprocket",
	x: "siX",
	youtube: "siYoutube",
	zendesk: "siZendesk",
	axios: "siAxios",
	nanostores: "siNanostores",
	webcomponentsjs: "siWebcomponentsdotorg",
	zoho: "siZoho",
	statuspage: "siStatuspage",
	gigya: "siSap",
	tilda: "siTildapublishing",
	dailymotion: "siDailymotion",
	typo3: "siTypo3",
	kong: "siKong",
	capacitor: "siCapacitor",
	profitwell: "siPaddle",
};

// Icon name, then the svgl component, for marks Simple Icons lacks: one for
// both themes, or a light and a dark one.
const icons = {
	mediawiki: "MediaWiki",
	"react-router": "ReactRouter",
	qwik: "Qwik",
	flutter: "Flutter",
	vue: "Vue",
	docusaurus: "Docusaurus",
	shopify: "Shopify",
	angular: "Angular",
	d3: "D3js",
	chartjs: "Chartjs",
	rxjs: "RxJS",
	headlessui: "HeadlessUI",
	antdesign: "AntDesign",
	bootstrap: "Bootstrap",
	unocss: "UnoCSS",
	rolldown: "Rolldown",
	vite: "Vite",
	"google-cloud": "GoogleCloud",
	supabase: "Supabase",
	firebase: "Firebase",
	keycloak: "Keycloak",
	paypal: "PayPal",
	posthog: "PostHog",
	"google-analytics": "GoogleAnalytics",
	mintlify: "Mintlify",
	strapi: "Strapi",
	directus: "Directus",
	framer: ["FramerLight", "FramerDark"],
	figma: "Figma",
	grafana: "Grafana",
	tiktok: ["TikTokLight", "TikTokDark"],
	shiki: "Shiki",
	trpc: "TRPC",
	"better-auth": ["BetterAuthLight", "BetterAuthDark"],
	rspack: "Rspack",
	adobe: "Adobe",
	adobefonts: "AdobeFonts",
	ahrefs: "Ahrefs",
	authjs: "Authjs",
	bolt: ["BoltLight", "BoltDark"],
	aws: ["AmazonWebServicesLight", "AmazonWebServicesDark"],
	bing: "Bing",
	azure: "MicrosoftAzure",
	builder: "Builder",
	flowbite: "Flowbite",
	googlelogo: "Google",
	heroku: "Heroku",
	linkedin: "LinkedIn",
	lovable: "Lovable",
	microsoft: "Microsoft",
	motion: ["MotionLight", "MotionDark"],
	hcaptcha: "HCaptcha",
	pandacss: "PandaCSS",
	parcel: "Parcel",
	polar: ["PolarLight", "PolarDark"],
	workos: ["WorkOSLight", "WorkOSDark"],
	salesforce: "Salesforce",
	turbopack: ["TurbopackLight", "TurbopackDark"],
	typesense: "Typesense",
	"openai-ads": ["OpenAILight", "OpenAIDark"],
};

// svgl logos with one black part that would vanish into the dark panel: the
// color of that part, drawn in the panel's ink in a second file.
const inked = { "react-router": "#121212", posthog: "#000" };

// Logos neither has, or has only in an earlier version, kept in assets/icons/tech as files: whether each has a dark
// variant. Each is the project's own, and a mark drawn in black gets a
// second file in the panel's dark ink.
// - Stylecent: the Stylecent mark from its site, the same in both themes.
// - Tabler Icons, Iconoir, Hugeicons: each project's mark from its icon set
//   (brand-tabler, iconoir, HugeiconsIcon; all MIT), in the panel's ink.
// - Emotion: its drawing from the Emotion repository, scaled to 64px.
// - Prism: its triangle from its repository, in the panel's ink.
// - KaTeX: its wordmark from the KaTeX repository, in the panel's ink.
// - React Aria: its favicon from the React Spectrum repository, in its own
//   purple for each theme.
// - _hyperscript: its editor icon from its repository, with the "_" drawn
//   as a shape rather than set in a font.
// - Prebid: the orange mark of its logo from prebid.github.io.
// - core-js: Devicon's mark; StyleX: the mark from the svg-logos set; Amazon
//   Ads: Amazon's mark from Simple Icons' earlier releases, in its orange.
// - Crisp, OneTrust, OutSystems: the marks from their own websites,
//   OneTrust's in the panel's ink.
// - Element Plus, Kobalte, Carbon: from their own repositories, Kobalte's
//   as its app icon PNG; Angular Material: its pinned-tab mark from the
//   angular/components repository, in the panel's ink.
// - Rspress: the icon rspress.rs itself uses, from assets.rspack.rs.
// - Hydrogen: the mark of its logo from Shopify/hydrogen, with a dark ink
//   for its black half. Datastar: the rocket data-star.dev uses, kept as
//   pixel art. Knockout: the wordmark knockoutjs.com shows, without its
//   shadow, in the panel's ink.
// - Base44: the icon base44.com uses, as a PNG.
// - DataDome: its app icon from its documentation, which publishes it only
//   as a 180px PNG, so the file wraps that PNG with its corners rounded.
// - Modernizr: the mark of its logo from Modernizr/modernizr-neue, the
//   repository of modernizr.com, without the wordmark. Popper: its logo from
//   popperjs/website, the repository of popper.js.org. Moment.js: the favicon
//   from moment/momentjs.com, which publishes it only as a 32px PNG.
// - Slick, LazySizes: neither project has ever published a logo, so each is
//   its initial, drawn for Prisharp in the panel's ink.
// - Microsoft Clarity: the favicon clarity.microsoft.com serves, which it
//   publishes only as a 32px icon. Snowplow: the favicon snowplow.io serves.
// - Yandex Metrica: its site answers automated requests with a captcha and
//   its tag's repository has no logo, so it is its initial, in the panel's
//   ink, until its own mark is added.
// - cdnjs: the favicon cdnjs.com serves. LiteSpeed: the icon
//   litespeedtech.com serves, and Varnish the one varnish-cache.org serves,
//   both published only as PNGs.
// - FancyBox: the favicon fancyapps.com serves. Isotope, Flickity: the
//   drawing of each that Metafizzy's own sites show. Owl Carousel: Mr. Owl
//   from its site's header; Select2: the logo select2.org shows; both
//   published only as PNGs. Hammer.js, PhotoSwipe, Animate.css: the favicons
//   their sites serve, published only as 32px and 16px PNGs, Animate.css's
//   black diamond in the panel's dark ink for the dark theme.
// - Lightbox, AOS: neither project has published a logo, so each is its
//   initial, in the panel's ink.
// - AngularJS: its shield from the angular/angular.js repository, drawn
//   from the PDF it ships, the same in both themes.
// - Cookiebot, Video.js: the favicons cookiebot.com and videojs.org serve,
//   as drawings. CookieYes, iubenda, Didomi: the favicons their own sites
//   serve, published only as PNGs.
// - Fumadocs: the circle fumadocs.dev draws beside its name, shaded from its
//   background to its primary color, in the panel's ink for each theme.
// - Orama: the mark docs.orama.com serves as its logo, the same in both
//   themes.
// - Fontsource: the square of the logo fontsource.org draws in its header,
//   the same in both themes.
// - Found by the head-to-head with Wappalyzer, the same way as the batches
//   above, each its own site's icon: Goober, WordPress VIP, Global-e,
//   Treasure Data (the mark of treasure.ai, its new name), Statsig,
//   The Trade Desk, Concert, Rokt, Skimlinks, FirstPromoter, PartnerStack,
//   StackAdapt, Firework, Kasada, HUMAN, Transcend and RequireJS. AB Tasty,
//   33Across, Forter and Sift refuse automated requests, so theirs is the
//   icon Google's favicon service keeps for each site. Sailthru's site now
//   redirects to Zeta Global, which owns it, so it shows Zeta's. Intellimize
//   belongs to Webflow, whose icon its site now serves. Concert's and
//   Kasada's black marks get a second file in the panel's ink. Instant.page
//   and Twemoji have never published a logo, so each is its initial, in the
//   panel's ink. Boomerang is Akamai's, and shows Akamai's mark.
// - Analytics, A/B testing, monitoring and support chat added for 2.0: the
//   icon each one's own website serves, as a drawing where it has one and
//   otherwise as its largest PNG, cut down to 128px. A mark drawn in black
//   gets a second file in the panel's ink. Amplitude, Chartbeat, Clicky,
//   Contentsquare, Crazy Egg, Featurebase, FullStory, GoatCounter, Gorgias,
//   GrowthBook, Heap, JivoChat, LogRocket, Lucky Orange, Mouseflow, Olark,
//   OpenReplay, Optimizely, Parse.ly, Pendo, Raygun, RudderStack, Smartsupp,
//   SpeedCurve, Statcounter, Tawk.to, Tidio, TrackJS and VWO.
// - Forms, reviews, email, video and code editors, the same way: Ace,
//   beehiiv, Chili Piper, Jotform, Klaviyo, Mux, OneSignal, Tally, Vidyard
//   and Yotpo. Ace's site serves only a 16px icon. Monaco Editor has no
//   logo of its own, so it shows Microsoft's.
// - Sites' own platforms, the same way: All in One SEO, Contact Form 7,
//   Divi, Ecwid, Hygraph, Jetpack, Rank Math, Slider Revolution and WPML.
//   Contact Form 7's site serves only a 32px icon. Divi's is the one its
//   page on elegantthemes.com serves, not Elegant Themes' own. WPML's grey
//   mark gets a second file in the panel's ink. Magento shows Adobe's mark,
//   as Adobe Experience Manager does.
// - Ads, payments, search and cookie consent, the same way: Affirm,
//   Attentive, Axeptio, Comscore, CookieFirst, Coveo, Criteo, Doofinder,
//   imgix, impact.com, Permutive, Sourcepoint, Taboola, TrustArc and
//   Usercentrics. Affirm's is the one its page inlines; Sourcepoint's site
//   serves only a 16px icon. Axeptio's, imgix's and impact.com's black gets
//   a second file in the panel's ink.
// - Frameworks, UI and backends, the same way: Arco Design, Foundation,
//   Imperva, Melt UI, Naive UI, Pico CSS, Sucuri, UI SDK and Zag.js. MkDocs
//   has no logo of its own, so it is the book its site serves as its 16px
//   icon, with a second file in the panel's ink.
// - Sign-in, payments and shop add-ons, the same way: Chargebee, Elevar,
//   Intelligems, Judge.me, Junip, Loox, Nosto, Northbeam, Okendo, OptiMonk,
//   Postscript, Privy, Rebuy, Recharge, Sezzle, ShopMy, Stamped, Stytch,
//   SuperTokens, Tolstoy, Visually and Wisepops. Elevar's is the one its
//   documentation serves, as getelevar.com now leads to Audiense. Stamped's
//   black gets a second file in the panel's ink. Marketo and its forms show
//   Adobe's mark, as Magento does.
// - Visitor tags, chat, video and surveys, the same way: 6sense, Braze,
//   Brightcove, Capterra, Clearbit, Demandbase, Gladly, JW Player,
//   Leadfeeder, Outbrain, Qualified, Quantcast, RB2B, Segment, Tealium,
//   Warmly and ZoomInfo. Segment's is Twilio's, which segment.com now
//   serves, and JW Player's the one jwx.com serves. Outbrain's site serves
//   only a 48px icon and RB2B's a 32px one. Pardot shows Salesforce's mark,
//   and Adobe Target and Akamai mPulse their makers' own.
// - Product tours, surveys, shop search, translation and accessibility, the
//   same way: accessiBe, Appcues, Bazaarvoice, Boost Commerce, Chameleon,
//   EqualWeb, Genesys Cloud, GTranslate, Klevu, LivePerson, Localize,
//   Medallia, Navattic, PowerReviews, Quantum Metric, Searchanise,
//   Storylane, Survicate, Userpilot, UserWay, WalkMe and Weglot. Klevu's is
//   the Athos Commerce icon klevu.com now serves, Ensighten's the CHEQ icon
//   ensighten.com now leads to, and Usabilla's SurveyMonkey's, which owns
//   it. LivePerson's site serves only a 25px icon and Medallia's a 32px
//   one. Dynamic Yield's site was down, so its icon is the 48px one dy.dev,
//   its developer site, serves. AudioEye's site turns automated visits
//   away, so its mark is the one portal.audioeye.com serves, in the panel's
//   ink for each theme. Navattic's and Survicate's dark marks get a second
//   file in the panel's ink. Decibel shows Medallia's mark, which owns it,
//   and Adobe Analytics and Salesforce Personalization their makers' own.
// - Ad tags, paywalls, comments and hiring tools, the same way: Ad
//   Lightning, Ashby, Blockthrough, Confiant, Coral, DoubleVerify,
//   Eventbrite, Ezoic, Freestar, giscus, Integral Ad Science, Ketch, Lever,
//   LiveRamp, Magnite, Mediavine, mParticle, Nielsen, OpenWeb, Piano, Poool,
//   Raptive, Recite Me, SmartRecruiters, Teamtailor, Unbxd, utterances,
//   Viafoura, Workable and Wunderkind. mParticle's is the Rokt icon
//   mparticle.com now serves, and Zephr shows Zuora's, which owns it and
//   where zephr.com now leads. Unbxd's is the one netcoreunbxd.com serves,
//   where unbxd.com leads. Confiant's and Integral Ad Science's sites serve
//   only a 32px icon, OpenWeb's a 32px one and Lever's a 48px one. Mediavine's
//   site serves its icon as WebP, kept here as a PNG. LiveRamp's, OpenWeb's
//   and Wunderkind's dark marks get a second file in the panel's ink. Cxense
//   shows Piano's mark, which owns it, and AppDynamics Splunk's.
// - From the head-to-head's unchecked findings: FingerprintJS, the drawing
//   fingerprint.com serves, and LaunchDarkly, the 96px PNG launchdarkly.com
//   serves on its own dark square. Motion and Ahrefs Web Analytics come from
//   svgl. Shop Pay shows Shopify's mark, EmDash Cloudflare's, and
//   web-vitals, a library of the Chrome team, Chrome's.
// - Libraries and widgets from the owner's list, each its own site's icon:
//   Day.js, Tippy.js, Flatpickr, Choices.js, Dropzone and SlimSelect, and
//   SortableJS the logo its site shows. SlimSelect's site serves only a
//   16px icon. Tom Select and noUiSlider have never published a logo, so
//   each is its initial, in the panel's ink.
// - Starlight: the star starlight.astro.build serves as its favicon, in its
//   own gradient, the same in both themes.
// - Services, icon sets and Mithril from the owner's list, each its own
//   site's icon: Kameleoon, MailerLite, Userflow, Klaro, Termly, Complianz,
//   Remix Icon and Mithril. Termly's drops the rule that turns it white in a
//   dark theme, as its blue shows in both. Mithril's site serves only a
//   32px icon.
// - Bugsnag, found by a crawl of the top 5,000 sites: the icon bugsnag.com
//   serves, published only as a PNG.
// - Drift, found by the crawl of the top 10,000 sites: drift.com redirects to
//   Salesloft, which owns it, so it shows the icon salesloft.com serves, the
//   same in both themes.
// - Missed in the head-to-head with Wappalyzer: Admiral, the drawing
//   getadmiral.com serves; Foursixty and Jetboost, the largest PNG each
//   site serves, cut down to 128px. Polyfill.io's domain was sold and its
//   project has no logo, so it is its initial, in the panel's ink. Apple Pay
//   and Venmo come from Simple Icons, and Klaviyo Reviews and Yotpo Loyalty
//   show their makers' marks.
// - From the owner's list: Dioxus, the icon dioxuslabs.com serves, and
//   Silverstripe, the one silverstripe.com serves, each cut down to 128px.
// - Shops from the owner's list, each its own site's icon: Sylius, Spree and
//   Commerce Layer. Spree's and Commerce Layer's black marks get a second
//   file in the panel's ink.
// - More from the owner's list, each its own site's icon: ButterCMS, Flotiq,
//   Enhance and Wasp. Wasp's black mark gets a second file in the panel's
//   ink.
// - cmdk has never published a logo, and its site serves no icon, so it is
//   its initial, in the panel's ink.
// - Found by the crawl of the top 10,000 sites: Plyr, the drawing plyr.io
//   serves as its favicon, and Unleash, Pirsch and Fontshare, the largest
//   PNG each site serves, cut down to 128px. Mailchimp, Keycloak, Transifex
//   and HERE Maps come from Simple Icons, and Cloudflare Stream shows
//   Cloudflare's mark.
// - Found by a later search of the same crawl: Flagsmith, the largest PNG
//   its site serves, cut down to 128px. Crowdin and StackBlitz come from
//   Simple Icons, WorkOS from svgl, and Petite-Vue, which has no logo of its
//   own, shows Vue's. Open Props is the drawing its site serves as its
//   favicon, and Basin the mark of the logo its site shows, without the word.
// - Found by counting the outside hosts the crawled sites load files from:
//   each one's own site icon, the largest it serves, cut to 128px. Lotame,
//   Marfeel, Siteimprove, MNTN, Piano Analytics, Consentmanager, InMobi Choice,
//   Yahoo Ads (its white made clear), the Digital Analytics Program (digital.gov's),
//   Brandmetrics, AddToAny and Yahoo! JAPAN Ads. LiveInternet and Gemius serve
//   only 16px icons, scaled with hard edges. Echobox is the drawing its site
//   serves, with a second file in the panel's ink. Spotify Pixel, Baidu Tongji
//   and Quora Pixel come from Simple Icons, and the Adobe Experience Platform
//   Web SDK and Bizible show Adobe's mark.
// - A fourth batch from the same count: each one's own site icon, the largest
//   it serves, cut to 128px. Assertive Yield and AppLovin are the drawings
//   their sites serve, and VLibras the icon its widget shows. Sophi shows
//   Mather Economics', which runs sophi.io. Smartocto has a second file in the
//   panel's ink. Trackonomics, Clickagy and Knotch serve only small icons, used
//   as they are.
// - A third batch from the same count: each one's own site icon, the largest
//   it serves, cut to 128px, for GeoEdge, ClickCease, Invoca, Playwire, Browsi,
//   whos.amung.us and Skai, which has a second file in the panel's ink. Awin,
//   ShareThis and Silktide are the drawings their sites serve. GfK shows NIQ's,
//   the company it is now part of, Boomtrain Zeta's, which bought it, and
//   Top.Mail.Ru MyTracker's, which top.mail.ru now sends visitors to.
//   tvScientific, BrightEdge and Queryly serve only small icons, used as they
//   are. Eloqua shows the icon oracle.com serves. Instagram Embed and VK Open
//   API show their own marks, and Fred MDN's, all from Simple Icons.
// - A second batch from the same count: each one's own site icon, the largest
//   it serves, cut to 128px, for ExoClick, TechTarget, Clay, Podscribe, Slate,
//   Pushly, Adnami, AgeVerif, Dreamdata, DataGrail, Influ2 and Fundraise Up.
//   Pubstack's is the 32px mark its site serves as its favicon. Salesloft and
//   Apollo.io are the drawings their sites serve. Branch is the pair of drawings
//   its site serves for light and dark, and Common Room and Vector have a second
//   file in the panel's ink. LINE Tag and AdRoll come from Simple Icons.
// - Preline: the mark of the logo preline.co shows, without the word, in
//   its blue.
// - Found by listing what the crawl of the top 10,000 sites shows that no
//   technology claims: each one's own site icon, the largest it serves, cut
//   to 128px, for MathJax, SweetAlert2, Lenis, ScrollMagic, Splide,
//   UAParser.js, Arc XP, TrafficStars and Commanders Act. OpenResty,
//   Micromodal.js, iframe-resizer and DDoS-Guard serve only small icons, used
//   as they are. CNZZ shows the icon of Umeng, which runs it. Zod, Axios,
//   Nano Stores and webcomponents.js come from Simple Icons; the Google API
//   Client, AdSense for Search and Programmable Search Engine show Google's
//   marks, Algolia Insights Algolia's and Application Insights Azure's. The
//   rest have never published a logo, or their sites serve no icon, so each
//   is its initial, in the panel's ink: js-cookie, vanilla-lazyload,
//   DOMPurify, Waypoints, Picturefill, CryptoJS, js-xss, JSON3, hls.js,
//   Mustache.js, sprintf.js, PubSubJS, FileSaver.js, Mousetrap, Autosize,
//   detectIncognito, Punycode.js, js-sha256, focus-visible, loadCSS,
//   QRCode.js, SystemJS, js-base64, Lottie, Tengine, IMask, Lozad.js and
//   Revive Adserver.
// - A second batch from the same list: each one's own site icon, the largest
//   it serves, cut to 128px, for Cookie-Script, Securiti, Insider, Mapp
//   Intelligence, Jentis, ipapi, AdOcean, JuicyAds, i-mobile, Cludo,
//   Freshchat (Freshworks'), Speed Kit, Tencent EdgeOne and browser-update.org.
//   Smaato shows Verve Group's, the company it is now part of. Monotype
//   Fonts, Convert, UsableNet, Howler.js and intl-tel-input serve only small
//   icons, used as they are. Coralogix and Angie are the drawings their sites
//   serve, and Embla Carousel's black drawing gets a second file in the
//   panel's ink. Maze, Statuspage, Tilda, Dailymotion, TYPO3, Kong and
//   Capacitor come from Simple Icons, and Rspack from svgl. SAP Customer Data
//   Cloud shows SAP's mark, ProfitWell Paddle's, Zoho PageSense Zoho's,
//   Kestrel .NET's, Apache Traffic Server Apache's and Google Code Prettify
//   Google's. The rest have never published a logo, or their sites serve no
//   icon, so each is its initial, in the panel's ink: CDNFonts, GeoJS, Ada,
//   Marked, JsBarcode, YUI, JSZip, jsrsasign, ES6-Promise, ES Module Shims,
//   Awesomplete, JSEncrypt, pako and hotkeys-js.
// - Phase 2, ads, header bidding and identity: each one's own site icon,
//   the largest it serves, cut to 128px. Performax, Wemass, Primis, Connexity,
//   Vibe, European Unified ID and Yieldlove serve only small icons, used as
//   they are. ID5, Optable, TrafficJunky, Veritonic, HProfits and Stay22 are
//   the drawings their sites serve. Nextdoor Ads shows Nextdoor's mark and
//   AdFit Kakao's, from Simple Icons; Xandr shows Microsoft's, Yahoo ConnectID
//   Yahoo Ads', Yandex Advertising Network Yandex Metrica's, HubSpot Ads
//   HubSpot's, and Google Interactive Media Ads and Google Reader Revenue
//   Manager Google's. The sites of Adform, Admicro, ADMAN, Viously, Sparteo,
//   Curation Media, Intimate Merger and PubMatic serve no icon this crawl
//   could read, so each is its initial, in the panel's ink.
// - Phase 3, analytics, monitoring, consent and testing: each one's own site
//   icon, the largest it serves, cut to 128px. Medietall, User Insight,
//   Varioqub, CookieHub and AdOpt serve only small icons, used as
//   they are. Factors.ai, Request Metrics, Monetate and Sirdata are the
//   drawings their sites serve. AEM Operational Telemetry shows Adobe's mark
//   and HubSpot Cookie Banner HubSpot's. Bloomreach and Cookie Information
//   serve no icon this crawl could read, and the pages of GDPR Cookie
//   Compliance and UserReport show WordPress's, so each is its initial, in the
//   panel's ink.
// - Phase 4, social embeds, search, video, paywall, comments and publishing:
//   each one's own site icon, the largest it serves, cut to 128px. Kakao SDK
//   for JavaScript shows Kakao's, from kakaocorp.com, and SearchGov the icon of
//   Digital.gov, whose page it is. Glide.js, dash.js, Kaltura, Evolok and
//   Brightspot serve only small icons, used as they are. X for Websites,
//   Facebook SDK for JavaScript, Pinterest Widgets, Apple Podcasts Embed and
//   Bunny Stream show the marks of X, Meta, Pinterest, Apple and Bunny already
//   in the extension, and Bloomreach Discovery Bloomreach's. MediaElement.js
//   and Shaka Player have GitHub pages, and the pages of Sassy Social Share and
//   Ivory Search show WordPress's; Altmetric, GLightbox, Tiny Slider and
//   Bitmovin serve no icon this crawl could read, and Masonry only a 16px one,
//   so each is its initial, in the panel's ink.
// - Phase 17, newer developer tools: Heroicons and Media Chrome are their
//   own site icons, the largest each serves, cut to 128px. Material Symbols
//   shows Material Icons' mark, from Simple Icons, as both are Google's.
// - Phase 19, each its own site's icon: Vike, Partytown, Jotai (the ghost its
//   site writes as an emoji), Yjs and Kapa.ai as drawings; Sonner, Vaul,
//   Tiptap, Floating UI, Better Stack, Chatbase and ProseMirror as PNGs, the last of them
//   published only at 16px and set on a light circle in the dark
//   theme. Lexical: the mark of the logo in its repository,
//   without the wordmark, in the panel's ink. TanStack Query shows TanStack's.
//   Recharts, visx, XRegExp and React Three Fiber have no icon of their own,
//   so each is its initial, in the panel's ink.
// - Gravity Forms, WPBakery: the mark of the logo each one's site shows,
//   without the wordmark.
// - coss ui: the icon coss.com serves, its black tile in the panel's ink in
//   the dark theme.
// - Checked against each project's own website on 23 December 2026, whose icon
//   each of these is: Adyen, Apache, Astro, Auth0, BuySellAds, Caddy,
//   Contentstack, daisyUI, Dynatrace, Elastic, Elementor, Google Maps, GSAP,
//   Help Scout, HERE, HeroUI, Iconify, Joomla, jsDelivr, Kinsta, Kit, Leaflet,
//   Livewire, Lucide, Material Icons, Maze, Okta, OpenLayers, Paddle, Pingdom,
//   PrestaShop, Quasar, Razorpay, Remix, Solid, Splunk, Squarespace, Statamic,
//   Stripe, styled-components, Swiper, Transifex, Typeform, Venmo, webpack,
//   WooCommerce, Yoast, Zod. Vuetify: svgl's logo without its circle.
//   pnpm icons:compare lays them beside the websites' current ones.
const local = {
	astro: true,
	lucide: true,
	helpscout: true,
	"here-maps": true,
	stripe: false,
	apache: false,
	vuetify: false,
	remix: false,
	statamic: false,
	elementor: false,
	yoast: false,
	solidjs: false,
	daisyui: false,
	styledcomponents: false,
	jsdelivr: false,
	auth0: false,
	adyen: false,
	elastic: false,
	leaflet: false,
	openlayers: false,
	iconify: false,
	buysellads: false,
	heroui: false,
	"material-icons": false,
	livewire: false,
	joomla: false,
	contentstack: false,
	woocommerce: false,
	gsap: false,
	zod: false,
	swiper: false,
	kinsta: false,
	webpack: false,
	caddy: false,
	pingdom: false,
	razorpay: false,
	typeform: false,
	transifex: false,
	quasar: false,
	googlemaps: false,
	paddle: false,
	squarespace: false,
	maze: false,
	dynatrace: false,
	venmo: false,
	splunk: false,
	okta: false,
	prestashop: false,
	kit: false,
	"js-cookie": true,
	"vanilla-lazyload": true,
	dompurify: true,
	waypoints: true,
	picturefill: true,
	"crypto-js": true,
	"js-xss": true,
	json3: true,
	"hls-js": true,
	mustache: true,
	"sprintf-js": true,
	pubsubjs: true,
	filesaver: true,
	mousetrap: true,
	autosize: true,
	detectincognito: true,
	punycode: true,
	"js-sha256": true,
	"focus-visible": true,
	loadcss: true,
	qrcodejs: true,
	systemjs: true,
	"js-base64": true,
	lottie: true,
	tengine: true,
	imask: true,
	lozad: true,
	"revive-adserver": true,
	cdnfonts: true,
	geojs: true,
	ada: true,
	marked: true,
	jsbarcode: true,
	yui: true,
	jszip: true,
	jsrsasign: true,
	"es6-promise": true,
	"es-module-shims": true,
	awesomplete: true,
	jsencrypt: true,
	pako: true,
	"hotkeys-js": true,
	"embla-carousel": true,
	"cookie-script": false,
	securiti: false,
	"monotype-fonts": false,
	convert: false,
	insider: false,
	"mapp-intelligence": false,
	jentis: false,
	ipapi: false,
	coralogix: false,
	adocean: false,
	juicyads: false,
	smaato: false,
	"i-mobile": false,
	cludo: false,
	freshchat: false,
	"speed-kit": false,
	"tencent-edgeone": false,
	usablenet: false,
	angie: false,
	howler: false,
	"browser-update": false,
	"intl-tel-input": false,
	mathjax: false,
	sweetalert2: false,
	lenis: false,
	scrollmagic: false,
	openresty: false,
	splide: false,
	micromodal: false,
	"ua-parser-js": false,
	"iframe-resizer": false,
	"ddos-guard": false,
	"arc-xp": false,
	cnzz: false,
	trafficstars: false,
	tagcommander: false,
	adjust: true,
	"ip-api": true,
	"loop-returns": false,
	zipkin: false,
	applovin: false,
	appsflyer: false,
	"assertive-yield": false,
	clickagy: false,
	digioh: false,
	dotmetrics: false,
	flux: false,
	ispot: false,
	knotch: false,
	mediascope: false,
	microad: false,
	nativo: false,
	optinmonster: false,
	pathfactory: false,
	simplifi: false,
	"smartnews-ads": false,
	smartocto: true,
	sophi: false,
	trackonomics: false,
	vlibras: false,
	eloqua: false,
	awin: false,
	boomtrain: false,
	brightedge: false,
	browsi: false,
	clickcease: false,
	geoedge: false,
	gfk: false,
	invoca: false,
	playwire: false,
	queryly: false,
	sharethis: false,
	silktide: false,
	skai: true,
	"top-mail-ru": false,
	tvscientific: false,
	"whos-amung-us": false,
	exoclick: false,
	pubstack: false,
	techtarget: false,
	clay: false,
	podscribe: false,
	salesloft: false,
	vector: true,
	pushly: false,
	slate: false,
	branch: true,
	"common-room": true,
	apollo: false,
	adnami: false,
	ageverif: false,
	dreamdata: false,
	datagrail: false,
	influ2: false,
	"fundraise-up": false,
	lotame: false,
	marfeel: false,
	"siteimprove-analytics": false,
	liveinternet: false,
	"yahoo-ads": false,
	"yahoo-japan-ads": false,
	brandmetrics: false,
	"inmobi-choice": false,
	"digital-analytics-program": false,
	addtoany: false,
	consentmanager: false,
	"piano-analytics": false,
	gemius: false,
	mntn: false,
	echobox: true,
	preline: false,
	basin: false,
	"open-props": false,
	flagsmith: false,
	plyr: false,
	unleash: false,
	pirsch: false,
	fontshare: false,
	"33across": false,
	"6sense": false,
	"ab-tasty": false,
	accessibe: false,
	ace: false,
	"ad-lightning": false,
	admiral: false,
	affirm: false,
	aioseo: false,
	"amazon-ads": false,
	amplitude: false,
	"angular-material": true,
	angularjs: false,
	"animate-css": true,
	aos: true,
	appcues: false,
	"arco-design": false,
	ashby: false,
	attentive: false,
	audioeye: true,
	axeptio: true,
	base44: false,
	bazaarvoice: false,
	beehiiv: false,
	blockthrough: false,
	"boost-commerce": false,
	braze: false,
	brightcove: false,
	bugsnag: false,
	buttercms: false,
	capterra: false,
	carbon: false,
	cdnjs: false,
	chameleon: false,
	chargebee: false,
	chartbeat: false,
	chilipiper: false,
	choices: false,
	clearbit: false,
	clicky: true,
	cmdk: true,
	"commerce-layer": true,
	complianz: false,
	comscore: false,
	concert: true,
	confiant: false,
	contactform7: false,
	contentsquare: true,
	cookiebot: false,
	cookiefirst: false,
	cookieyes: false,
	coral: false,
	"core-js": true,
	coveo: false,
	crazyegg: false,
	crisp: false,
	criteo: false,
	datadome: false,
	datastar: false,
	dayjs: false,
	demandbase: false,
	didomi: false,
	dioxus: false,
	divi: false,
	doofinder: false,
	doubleverify: false,
	drift: false,
	dropzone: false,
	"dynamic-yield": false,
	ecwid: false,
	"element-plus": false,
	elevar: false,
	emotion: false,
	enhance: false,
	ensighten: false,
	equalweb: false,
	eventbrite: false,
	ezoic: false,
	fancybox: false,
	featurebase: false,
	fingerprintjs: false,
	firework: false,
	firstpromoter: false,
	flatpickr: false,
	flickity: false,
	flotiq: false,
	fontsource: false,
	forter: false,
	foundation: false,
	foursixty: false,
	freestar: false,
	fullstory: false,
	fumadocs: true,
	genesys: false,
	giscus: false,
	gladly: false,
	"global-e": false,
	goatcounter: true,
	goober: false,
	gorgias: false,
	growthbook: false,
	gtranslate: false,
	hammerjs: false,
	heap: true,
	hugeicons: true,
	human: false,
	hydrogen: true,
	hygraph: false,
	hyperscript: false,
	iconoir: true,
	imgix: true,
	impact: true,
	imperva: false,
	"instant-page": true,
	"integral-ad-science": false,
	intelligems: false,
	intellimize: false,
	isotope: false,
	iubenda: false,
	jetboost: false,
	jetpack: false,
	jivochat: false,
	jotform: false,
	judgeme: false,
	junip: false,
	"jw-player": false,
	kameleoon: false,
	kasada: true,
	katex: true,
	ketch: false,
	klaro: false,
	klaviyo: false,
	klevu: false,
	knockout: true,
	kobalte: false,
	launchdarkly: false,
	lazysizes: true,
	leadfeeder: false,
	lever: false,
	lightbox: true,
	litespeed: false,
	liveperson: false,
	liveramp: true,
	localize: false,
	logrocket: false,
	loox: false,
	"lucky-orange": false,
	magnite: false,
	mailerlite: false,
	medallia: false,
	mediavine: false,
	"melt-ui": false,
	"microsoft-clarity": false,
	mithril: false,
	mkdocs: true,
	modernizr: false,
	moment: false,
	mouseflow: false,
	mparticle: false,
	mux: false,
	"naive-ui": false,
	navattic: true,
	nielsen: false,
	northbeam: false,
	nosto: false,
	nouislider: true,
	okendo: false,
	olark: true,
	onesignal: true,
	onetrust: true,
	openreplay: false,
	openweb: true,
	optimizely: false,
	optimonk: false,
	orama: false,
	outbrain: false,
	outsystems: false,
	"owl-carousel": false,
	parsely: false,
	partnerstack: false,
	pendo: false,
	permutive: false,
	photoswipe: false,
	piano: false,
	"pico-css": false,
	"polyfill-io": true,
	poool: false,
	popper: false,
	postscript: false,
	powerreviews: false,
	prebid: false,
	prism: true,
	privy: false,
	qualified: false,
	quantcast: false,
	"quantum-metric": false,
	rankmath: false,
	raptive: false,
	raygun: false,
	rb2b: false,
	"react-aria": true,
	rebuy: false,
	recharge: false,
	"recite-me": false,
	"remix-icon": false,
	requirejs: false,
	revslider: false,
	rokt: false,
	rspress: false,
	rudderstack: true,
	sailthru: false,
	searchanise: false,
	segment: false,
	select2: false,
	sezzle: false,
	shopmy: false,
	sift: false,
	silverstripe: false,
	skimlinks: false,
	slick: true,
	"slim-select": false,
	smartrecruiters: false,
	smartsupp: false,
	snowplow: false,
	sortablejs: false,
	sourcepoint: false,
	speedcurve: false,
	spree: true,
	stackadapt: false,
	stamped: true,
	starlight: false,
	statcounter: false,
	statsig: false,
	storylane: false,
	stylecent: false,
	stylex: false,
	stytch: false,
	sucuri: false,
	supertokens: false,
	survicate: true,
	sylius: false,
	"tabler-icons": true,
	taboola: false,
	tally: true,
	tawk: false,
	tealium: false,
	teamtailor: false,
	termly: false,
	"the-trade-desk": false,
	tidio: true,
	tippy: false,
	tolstoy: false,
	"tom-select": true,
	trackjs: true,
	transcend: false,
	"treasure-data": false,
	trustarc: false,
	twemoji: true,
	"ui-sdk": false,
	unbxd: false,
	usabilla: false,
	usercentrics: false,
	userflow: false,
	userpilot: false,
	userway: false,
	utterances: false,
	varnish: false,
	viafoura: false,
	videojs: false,
	vidyard: false,
	visually: false,
	vwo: false,
	walkme: false,
	warmly: false,
	wasp: true,
	weglot: false,
	wisepops: false,
	"wordpress-vip": false,
	workable: false,
	wpml: true,
	wunderkind: true,
	"yandex-metrica": true,
	yotpo: false,
	zag: false,
	zoominfo: false,
	zuora: false,
	adform: true,
	admicro: true,
	adman: true,
	viously: true,
	sparteo: true,
	"curation-media": true,
	"intimate-merger": true,
	pubmatic: true,
	"a8-net": false,
	adagio: false,
	adcash: false,
	adforge: false,
	adhese: false,
	aditude: false,
	adnuntius: false,
	adpushup: false,
	adrecover: false,
	adriver: false,
	"ads-ninja": false,
	adscore: false,
	aniview: false,
	anonymised: false,
	audigent: false,
	bombora: false,
	captify: false,
	clickio: false,
	connexity: false,
	epsilon: false,
	equativ: false,
	euid: false,
	exco: false,
	fluct: false,
	fullcontact: false,
	geniee: false,
	hprofits: false,
	id5: false,
	innovid: false,
	insurads: false,
	kickfire: false,
	liveintent: false,
	"magellan-ai": false,
	"membrana-media": false,
	"metadata-io": false,
	mgid: false,
	mile: false,
	nitro: false,
	novatiq: false,
	onclicka: false,
	onetag: false,
	openx: false,
	optable: false,
	optad360: false,
	performax: false,
	primis: false,
	"project-agora": false,
	publift: false,
	roxot: false,
	"rtb-house": false,
	snigel: false,
	stay22: false,
	tapad: false,
	teads: false,
	trafficjunky: false,
	uid2: false,
	veritonic: false,
	viant: false,
	vibe: false,
	wemass: false,
	yieldlove: false,
	bloomreach: true,
	"cookie-information": true,
	"gdpr-cookie-compliance": true,
	userreport: true,
	adopt: false,
	blueconic: false,
	calibermind: false,
	catchpoint: false,
	clevertap: false,
	"cookie-compliance": false,
	"cookie-control": false,
	cookiehub: false,
	dub: false,
	etracker: false,
	"factors-ai": false,
	hockeystack: false,
	intentsify: false,
	"io-technologies": false,
	kilkaya: false,
	macromill: false,
	medietall: false,
	monetate: false,
	oktopost: false,
	"piwik-pro": false,
	pocus: false,
	"rambler-top100": false,
	"request-metrics": false,
	sirdata: false,
	unify: false,
	"user-insight": false,
	varioqub: false,
	wysistat: false,
	mediaelement: true,
	"shaka-player": true,
	"sassy-social-share": true,
	altmetric: true,
	glightbox: true,
	"tiny-slider": true,
	bitmovin: true,
	masonry: true,
	"ivory-search": true,
	"kakao-sdk": false,
	"tradingview-widgets": false,
	elfsight: false,
	juicer: false,
	curator: false,
	flockler: false,
	storifyme: false,
	embedly: false,
	"soundcloud-widget": false,
	spreaker: false,
	infogram: false,
	flourish: false,
	"telegram-widgets": false,
	"discord-widget": false,
	glide: false,
	"keen-slider": false,
	mmenu: false,
	datatables: false,
	lightgallery: false,
	"smash-balloon": false,
	elasticpress: false,
	searchwp: false,
	constructor: false,
	addsearch: false,
	pagefind: false,
	searchstax: false,
	"mars-flag": false,
	miso: false,
	searchgov: false,
	kaltura: false,
	glomex: false,
	digiteka: false,
	dashjs: false,
	supernext: false,
	caast: false,
	evolok: false,
	"tolstoy-comments": false,
	brightspot: false,
	quintype: false,
	"datalife-engine": false,
	"true-anthem": false,
	heroicons: false,
	"media-chrome": false,
	vike: false,
	partytown: false,
	jotai: false,
	yjs: true,
	sonner: false,
	vaul: false,
	tiptap: false,
	prosemirror: true,
	lexical: true,
	kapa: true,
	chatbase: false,
	"better-stack": false,
	"floating-ui": false,
	recharts: true,
	"react-three-fiber": true,
	visx: true,
	xregexp: true,
	gravityforms: false,
	wpbakery: false,
	"coss-ui": true,
};

const render = (name) => {
	const component = svgl[name];
	if (!component) throw new Error(`svgl has no ${name}`);
	return renderToStaticMarkup(
		createElement(component, { width: undefined, height: undefined }),
	);
};

/** How light a #rrggbb color is, 0 to 1. */
const lightness = (hex) => {
	const [r, g, b] = [0, 2, 4].map(
		(at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255,
	);
	return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const mark = (path, color) =>
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="${color}" d="${path}"/></svg>`;

const manifest = { ...local };
for (const [icon, name] of Object.entries(marks)) {
	const found = simple[name];
	if (!found) throw new Error(`Simple Icons has no ${name}`);
	const { path, hex } = found;
	// a brand color that would vanish into Chrome's panel, light or dark,
	// draws in that panel's ink instead
	const light = lightness(hex);
	const brand = `#${hex}`;
	await writeFile(
		`assets/icons/tech/${icon}.svg`,
		mark(path, light > 0.85 ? "#1f1f1f" : brand),
	);
	const variant = light < 0.25 || light > 0.85;
	if (variant) {
		await writeFile(
			`assets/icons/tech/${icon}-dark.svg`,
			mark(path, light < 0.25 ? "#e3e3e3" : brand),
		);
	}
	manifest[icon] = variant;
}
for (const [icon, source] of Object.entries(icons)) {
	const [light, dark] = Array.isArray(source) ? source : [source];
	await writeFile(`assets/icons/tech/${icon}.svg`, render(light));
	const ink = inked[icon];
	const second = ink
		? render(light).replaceAll(`"${ink}"`, '"#e3e3e3"')
		: dark && render(dark);
	if (second) await writeFile(`assets/icons/tech/${icon}-dark.svg`, second);
	manifest[icon] = Boolean(second);
}

await writeFile(
	"src/catalog/icons.js",
	`// Generated by scripts/icons.mjs: icon name, and whether it has a dark variant.\n\nexport const icons = ${JSON.stringify(manifest, null, "\t")};\n`,
);
console.log(`Wrote ${Object.keys(manifest).length} icons.`);
