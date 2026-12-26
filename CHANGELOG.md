# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- New technologies:
  - Component library: coss ui

### Changed

- A technology's page on prisharp.com names its 10 most visited sites, where it listed every one. The numbers and charts are the same, and those for a part of its sites, such as a domain ending, no longer open a list.

## [1.6.0] - 2026-12-25

Prisharp now detects 995 technologies, 39 more than 1.5.0, in a popup with a new design. It asks for access to every site when it is installed, for the count on its icon, so the browser may ask people who already have it to accept that before it runs again.

### Added

- A Language category. PHP shows when the server names it in its `x-powered-by` header, with the version it gives, marked "What the server reports", since a header can be out of date. PHP is not shown behind a WordPress site that doesn't say so.
- The text of every page on prisharp.com is in the HTML it sends, so it can be read without JavaScript. The technologies page names all of them there. The site also has a `sitemap.xml` and an `llms.txt`.
- A page on prisharp.com for each of the 50 technologies that show on the most top sites, under [prisharp.com/technologies](https://prisharp.com/technologies/): what it is, the evidence Prisharp looks for, and charts of how many sites use it: next to others of its kind, by how popular the site is, by domain ending, and with which other tools. A click on a number lists the sites behind it, and "Something wrong?" reports a mistake. The counts come from home pages opened on 13 December 2026, and addresses that lead to the same site count once.
- 81 logos now match the ones the projects use today, such as Netlify, Bootstrap, WooCommerce, Okta and Statamic, or have all their colors, such as Angular, Firebase and Google Maps.
- A "Recently added" list on the site's Technologies page, first in the menu. It holds the technologies in the dev build that no release has yet, each with its category.
- The theme of a WordPress site or a Shopify store. It shows as a tag on WordPress's or Shopify's page in the popup, with the files or the setting it was read from. A child theme also names its parent, a theme named after the site it is on is marked "Custom theme", and a Shopify theme shows its version. 50 WordPress themes show under their proper names, such as "Hello Elementor"; others show the name of their folder. The copied evidence and Markdown include the theme.
- New technologies:
  - Language: PHP
  - Hosting platform: WP Engine, Pantheon, Plesk
  - CMS: HubSpot CMS
  - WordPress plugin: Gravity Forms, WPBakery
  - Icon set: Heroicons, Iconify, Ionicons, Material Symbols
  - App framework: Vike
  - UI framework: Stencil
  - JS library: Shiki, tRPC, TanStack Query, Jotai, Yjs, React Three Fiber, XRegExp, Polymer, Partytown, Floating UI, Apache ECharts, Recharts, visx, Apollo Client, Cloudflare Rocket Loader
  - UI widget: Sonner, Vaul
  - Code editor: Tiptap, ProseMirror, Lexical
  - Customer support: Kapa.ai, Chatbase
  - Monitoring: Better Stack
  - Authentication: Better Auth
  - Video player: Media Chrome
  - Component library: Ariakit

### Changed

- The privacy page and the docs' list of permissions also say that what was found on a tab is kept with that page's address, until the tab loads another page or closes, or the browser closes.
- The store screenshots show the new popup.
- The site's search is a field in the header, in place of a dialog and of the Technologies page's own search. It finishes the name being typed in grey, for technologies, categories and the docs' pages, with its logo. Tab, the right arrow or Enter opens it, the up and down arrows go through the other matches, and ⌘K (Ctrl+K on Windows and Linux) goes to the field.
- On the site's Technologies page, a click on a technology opens its evidence in a drawer: from the right, or from the bottom on a phone. The list takes the space the evidence had, with three columns on a wide screen.
- The popup has a new design: raised cards with square corners and the blue accent. The list is grouped into Code, Content, Hosting, Features, Analytics, Marketing and Protection. A group shows how many technologies it holds and its first five logos, and a click opens it, two technologies to a row. Groups start open when they all fit without scrolling. The site's address leads, with the Prisharp logo on the right and the settings at the foot. Each piece of evidence is on its own card, and site checks have a ticked or an empty box. The settings are switches, and rows of square radios that show every choice at once.
- The site's buttons, search field and the version choice in "Add Prisharp" have the look of the popup's new switches and radios: a lit edge, a soft gradient, and a blue glow on the main action. The version choice is a pair of square radios.
- The count on the toolbar icon is always on, in a blue circle in the upper right of the Prisharp mark, up to 99+. A page no extension may read, such as the Chrome Web Store, shows a red cross and opens no popup. A blank tab or one of the browser's own pages shows the mark alone and opens nothing. Prisharp now asks for access to every site when it is installed, and for `storage`, to keep each tab's count until the browser closes.
- The popup's text is set in Outfit. The Prisharp logotype stays in Instrument Serif, and code quoted as evidence stays in Geist Mono.
- Long technology names in the popup wrap onto a second line instead of being cut short with "…", in the list and on a technology's page.
- Material Symbols shows as its own icon set, from the classes its icons are drawn with. Material Icons shows only for the Material Icons font, no longer for Material Symbols.
- Copy as Markdown writes one line per technology, its category then its name, without brand groups.
- The head-to-head with Wappalyzer scores each tool's precision, recall and version accuracy, overall and per category, against verdicts that each quote the file, header or global they rest on. A technology both tools find no longer counts as right without a check, and findings not checked yet are listed by name. The rules are in `bench/DEFINITIONS.md`.
- The head-to-head runs on 192 sites: the 40 picked by hand and 152 drawn from the crawls in 7 groups (small WordPress sites, stores, B2B software, news, five languages, website builders, developer sites), half of them set aside as a holdout. Each site is opened twice, once refusing its cookie banner and once accepting it, and the scores are given per group, on the test set and on the holdout. 15 sites were audited by hand, and what the audit saw counts as missed by a tool that didn't find it. How the sites were picked is in `bench/SITES.md`.
- The count on the toolbar icon reads each page a second time, five seconds after it loads, and adds what has arrived since. On the head-to-head's test set this added 196 technologies to the 1,597 found at load with banners refused, 7 of them wrong, and 189 to the 1,609 found with banners accepted, 8 of them wrong. What was found is kept for the tab until it loads another page, and the popup shows it with what it finds when it opens. `pnpm look` measures both.
- The crawl adds 1,000 sites drawn at random from Tranco ranks 100,001 to 1,000,000, with counts in `crawl/README.md`. The saved crawl is kept in a private repository between sessions: `pnpm crawl:keep` stores it and `pnpm crawl:restore` brings it back.

### Removed

- The small crosses where the lines of the site's frame meet are gone.
- The Group by menu: the list is always in the same groups.
- The popup's close button. A click outside the popup or Escape on the list closes it.
- The "Count on the toolbar icon" setting, since the count is always on.

### Fixed

- The evidence for a technology found from a mark on an element, such as React, no longer ends in the word "undefined" when the element's tag is short.
- On a computer, the site's drawers follow the page's lines. They start at the column's right-hand line where there is room beside it, and their title sits level with the header.
- The site's drawers slide in and out. They appeared and vanished with no movement. Pulled past its edge, a drawer no longer shows the page behind it. The page clears as a drawer is dragged away, and a quick flick closes it at the speed of the flick.
- Baidu Tongji is also found from `h.js`, the earlier name of its script.
- TanStack Start shows only on sites that leave its own global, `__TSS_START_OPTIONS__`. A site that uses TanStack Router alone, such as monkeytype.com, no longer shows Start as well.
- Statsig no longer shows on shops that only load Affirm's pay-over-time widget, which carries a Statsig client of its own.
- Evidence that rules a technology out is now read from the page itself. Drupal no longer shows on Backdrop sites, Underscore on sites that load Lodash 1.x, or Select2 on sites that load SelectWoo.

## [1.5.0] - 2026-12-15

Prisharp now detects 956 technologies, 469 more than 1.4.0. Each one was found on sites in the crawl of the top 10,000, and shows only from evidence it alone leaves.

### Added

- 56 social embed, search, video, paywall, comment and publishing technologies, found in the crawl of the top 10,000 sites, each on at least 2 of them from a script or name it gives itself, and 6 of them, picked at random, checked live:
  - Social embeds and widgets: X for Websites, Facebook SDK for JavaScript, Kakao SDK for JavaScript, TradingView Widgets, Elfsight, Juicer, Curator, Flockler, StorifyMe, Embedly, SoundCloud Widget, Spreaker, Infogram, Flourish, Pinterest Widgets, Telegram Widgets, Apple Podcasts Embed, Altmetric and Discord Widget.
  - Sliders, lightboxes, menus and tables: Glide.js, GLightbox, Tiny Slider, Keen-Slider, Masonry, mmenu.js, DataTables and lightGallery.
  - WordPress plugins: Smash Balloon, Sassy Social Share, ElasticPress, SearchWP and Ivory Search.
  - Search: Constructor, AddSearch, Pagefind, SearchStax, MARS FLAG, Miso, SearchGov and Bloomreach Discovery.
  - Video: MediaElement.js, Kaltura, glomex, Digiteka, Bitmovin, dash.js, Shaka Player, Bunny Stream, SuperNext and Caast.
  - Publishing, paywall and comments: Brightspot, Quintype, DataLife Engine, True Anthem, Evolok and Tolstoy Comments.
- 3 technologies are also found from more of the files and names they leave, which adds sites in the crawl of the top 10,000: Instagram Embed from 13 to 20 (the `instgrm` name its script sets), Brightcove from 18 to 20 (its unminified player and its Experiences), and Firework from 12 to 13 (`asset.fwcdn3.com`).
- 34 analytics, monitoring, testing and consent technologies, found in the crawl of the top 10,000 sites, each on at least 5 of them from a script or name it gives itself, and 4 of them, picked at random, checked live:
  - Analytics: Piwik PRO, etracker, Dub, Rambler Top-100, Kilkaya, Medietall, Macromill, User Insight, Oktopost, CaliberMind, Pocus, Factors.ai, Bloomreach, HockeyStack, Wysistat, CleverTap, IO Technologies, Unify, Intentsify, UserReport and BlueConic.
  - Monitoring: AEM Operational Telemetry, Catchpoint and Request Metrics.
  - A/B testing: Varioqub and Monetate.
  - Cookie consent: HubSpot Cookie Banner, CookieHub, Cookie Control, Sirdata, AdOpt, Cookie Information, Cookie Compliance and GDPR Cookie Compliance.
- 7 technologies are also found from more of the scripts and names they leave, which adds sites in the crawl of the top 10,000: Sentry from 633 to 657 (its Loader Script and Raven, its older SDK), Dynatrace from 47 to 52, CookieYes from 79 to 83 (its WordPress plugin), and Yandex Metrica, Segment, Gemius and Piano Analytics by 2 to 3 each.
- 77 ad, header bidding and identity technologies, found in the crawl of the top 10,000 sites, each on at least 4 of them from a script or name it gives itself, and 8 of them, picked at random, checked live:
  - Identity: ID5, Yahoo ConnectID, LiveIntent, Unified ID 2.0, European Unified ID, Optable, Audigent, Bombora, Intimate Merger, Anonymised, Epsilon, Novatiq, Tapad, FullContact and KickFire.
  - Ad networks, ad servers and header bidding: Yandex Advertising Network, Xandr, Equativ, RTB House, Teads, OpenX, PubMatic, Adagio, Geniee, fluct, AdPushup, Nitro, Aditude, Snigel, Adform, Google Interactive Media Ads, Aniview, EX.CO, Yieldlove, Publift, Admicro, Adcash, AdRiver, AdRecover, TrafficJunky, Performax, ADMAN, Membrana Media, Viously, Sparteo, Roxot, InsurAds, Mile, Onetag, Project Agora, Wemass, AdForge, Ads Ninja, Curation Media, OnClickA, HProfits, MGID, AdFit, Adnuntius, Clickio, optAd360, Adhese, Adscore and Primis.
  - Ad pixels and measurement: HubSpot Ads, Captify, Innovid, Nextdoor Ads, Stay22, Viant, Metadata.io, Connexity, A8.net, Vibe, Magellan AI and Veritonic.
  - Paywall: Google Reader Revenue Manager.
- 11 technologies are also found from more of the scripts and names they leave, which adds sites in the crawl of the top 10,000: Amazon Ads from 326 to 329 (its Publisher Services tag), X Pixel from 301 to 308 (its older conversion tag), LiveRamp from 111 to 127, ExoClick from 77 to 88, and Cookiebot, Confiant, Integral Ad Science, Assertive Yield, Playwire, Wunderkind and Genesys Cloud by 2 to 4 each. OpenX is found from the ids it shares through Google Ad Manager, as Criteo already is, and PubMatic and RTB House are also found that way.
- 51 more technologies from what the top 10,000 sites show that no technology in the catalog claims, each found on at least 5 of the sites, and 5 of them, picked at random, checked live:
  - JS libraries: Howler.js, YUI, JSZip, jsrsasign, ES6-Promise, ES Module Shims, JsBarcode, JSEncrypt, Google Code Prettify, browser-update.org, pako, Marked and hotkeys-js.
  - Analytics and A/B testing: Convert, Insider, Zoho PageSense, Maze, Mapp Intelligence, Jentis and ProfitWell.
  - Ads & tags: AdOcean, JuicyAds, Smaato and i-mobile.
  - Servers, CDNs and build tools: Angie, Kestrel, Apache Traffic Server, Kong, Speed Kit, Tencent EdgeOne and Rspack.
  - UI widgets: Embla Carousel, Awesomplete and intl-tel-input.
  - Cookie consent and fonts: Cookie-Script, Securiti, Monotype Fonts and CDNFonts.
  - Also TYPO3, Tilda, SAP Customer Data Cloud, Cludo, Ada, Freshchat, UsableNet, Dailymotion, Capacitor, Coralogix, Statuspage, ipapi and GeoJS.
- 18 technologies are also found from names their scripts leave on the page, which adds sites in the crawl of the top 10,000: Segment from 52 to 71, Tealium from 103 to 164, Plausible from 34 to 87, Sentry from 542 to 633, Amplitude from 99 to 153, Piano Analytics from 32 to 55 (now also from AT Internet's tracker), OneTrust from 779 to 817, and Microsoft Clarity, Swiper, Wistia, AppsFlyer, Comscore, X Pixel, Criteo, Amazon Ads, Sign in with Google, FingerprintJS and Rollbar by 3 to 23 each. Microsoft Clarity also shows its version, and FingerprintJS the version of its older open-source library.
- 51 more technologies from what the top 10,000 sites show that no technology in the catalog claims, each found on at least 13 of the sites from a name it gives itself, and 5 of them, picked at random, checked live:
  - JS libraries: js-cookie, Zod, vanilla-lazyload, DOMPurify, Waypoints, iframe-resizer, Picturefill, CryptoJS, js-xss, JSON3, Lottie, hls.js, Axios, Mustache.js, sprintf.js, PubSubJS, UAParser.js, FileSaver.js, IMask, Mousetrap, Lenis, Micromodal.js, SweetAlert2, MathJax, ScrollMagic, Autosize, Nano Stores, detectIncognito, webcomponents.js, Punycode.js, Google API Client, js-sha256, focus-visible, loadCSS, QRCode.js, SystemJS, js-base64 and Lozad.js.
  - Ads & tags: Revive Adserver, Commanders Act, TrafficStars and AdSense for Search.
  - Analytics and monitoring: Algolia Insights, CNZZ and Application Insights.
  - Servers and hosting: OpenResty, Tengine, DDoS-Guard and Arc XP.
  - Also Splide and Programmable Search Engine.
- Prisharp is on Microsoft Edge Add-ons. Edge visitors to prisharp.com are sent there, the browsers page has an Edge Add-ons button, and prisharp.com/edge opens the listing.
- 5 more technologies that Wappalyzer found and Prisharp missed in the head-to-head, each checked on the site it was found on: Adjust, ip-api, Loop Returns, Zipkin and WordPress Multisite.
- Afterpay is also found from the Afterpay logo a shop lists among its ways to pay, Criteo from the ids it shares through Google Ad Manager, and Boomerang from its loader before the script arrives.
- Datadog RUM is now named Datadog, and is also found from Datadog's Logs SDK on its own.
- 20 more technologies from the same count of what the top 10,000 sites load, each checked live on two of the sites it was found on:
  - Ads & tags: Assertive Yield, MicroAd, FLUX, Trackonomics, Nativo, Clickagy, iSpot.tv, AppLovin, SmartNews Ads and Simpli.fi.
  - Analytics: AppsFlyer, Mediascope, DotMetrics, PathFactory, Smartocto and Knotch.
  - Also Digioh, OptinMonster, Sophi and VLibras.
- 19 more technologies from the same count of what the top 10,000 sites load, each checked live on two of the sites it was found on:
  - Analytics: Oracle Eloqua, GfK, whos.amung.us, Top.Mail.Ru, Invoca, BrightEdge and Silktide.
  - Ads & tags: GeoEdge, Awin, tvScientific, Browsi, Playwire and Skai.
  - UI widgets: ShareThis, VK Open API and Instagram Embed.
  - Also Queryly, Boomtrain and ClickCease.
- Fred, the frontend MDN Web Docs runs on, which took over from Yari, checked on developer.mozilla.org.
- 20 more technologies from the same count of what the top 10,000 sites load, each checked live on two of the sites it was found on:
  - Analytics: Clay, Salesloft, Vector, Slate, Branch, Common Room, Apollo.io and Dreamdata.
  - Ads & tags: ExoClick, Pubstack, TechTarget, Podscribe, AdRoll, LINE Tag, Adnami and Influ2.
  - Also Pushly, AgeVerif, DataGrail and Fundraise Up.
- 20 more technologies that the top 10,000 sites load most often and Prisharp didn't recognize, each checked live on two of the sites it was found on:
  - Analytics: Marfeel, Siteimprove Analytics, LiveInternet, Echobox, the Digital Analytics Program, Bizible, Baidu Tongji, the Adobe Experience Platform Web SDK, Piano Analytics and Gemius.
  - Ads & tags: Lotame, Spotify Pixel, Yahoo Ads, Yahoo! JAPAN Ads, Brandmetrics, Quora Pixel and MNTN.
  - Cookie consent: InMobi Choice and Consentmanager.
  - UI widget: AddToAny.
- Preline, the Tailwind CSS component library, checked on five sites that use it, including one on an older version.
- 7 more technologies from the list of wanted ones, found by searching the pages, scripts and stylesheets saved from the top 10,000 sites, and each checked live on the sites it was found on: Flagsmith, Crowdin, Petite-Vue, Open Props, WorkOS, Basin and StackBlitz.
- 9 more technologies from the list of wanted ones, found by the crawl of the top 10,000 sites and each checked live on the sites it was found on:
  - Video players: Plyr and Cloudflare Stream.
  - Also Mailchimp, Unleash, Keycloak, Transifex, Pirsch, Fontshare and HERE Maps.
- A search on prisharp.com and in the docs, opened from the header or with ⌘K (Ctrl+K on Windows and Linux). It finds the docs' pages, the categories and every technology, and opens a technology's evidence. It is built with cmdk.
- cmdk, the command menu, detected from its code before a menu is opened, and from a menu it has drawn.
- 4 more technologies from the list of wanted ones, each checked on a site that uses it:
  - CMS: ButterCMS and Flotiq.
  - App frameworks: Wasp and Enhance.
- 3 more shop platforms from the list of wanted ones, each checked on a shop that uses it: Sylius, Spree and Commerce Layer.
- 8 more technologies from the list of wanted ones, each checked on sites that use them:
  - CMS: Craft CMS, Statamic, Umbraco, Silverstripe and Payload.
  - App frameworks: Leptos and Dioxus.
  - Web server: Caddy.
- 8 more technologies that Wappalyzer found and Prisharp missed in the head-to-head, each checked on the site it was found on:
  - Payments: Apple Pay and Venmo.
  - Reviews: Foursixty and Klaviyo Reviews.
  - Also Admiral, Polyfill.io, Yotpo Loyalty and Jetboost.
- A Group by menu in the popup lists what was found by category (the default), by brand, or with no groups, two to a row. By brand, Google Analytics, Google Tag Manager and reCAPTCHA sit together under Google. 24 brands cover 74 technologies, and "Copy the list" as Markdown follows the brand grouping.
- 3 more technologies, found by the crawl of the top 10,000 sites and each checked on the sites it was found on:
  - Email & push: Brevo.
  - Customer support: Drift.
  - Payments: Razorpay.
- 33 more technologies, found by the head-to-head with Wappalyzer and each checked on the site it was found on:
  - Ads & tags: OpenAI Ads, The Trade Desk, Campaign Manager 360, Rakuten Advertising, 33Across, Concert, Rokt, Skimlinks, FirstPromoter, PartnerStack, StackAdapt and Cloudflare Zaraz.
  - Bot protection: Kasada, HUMAN, Forter and Sift.
  - A/B testing: Statsig, AB Tasty and Intellimize.
  - Analytics: Treasure Data and Naver Analytics.
  - Hosting: Google Cloud and WordPress VIP.
  - Libraries: Instant.page, RequireJS, Twemoji, Goober and Pusher.
  - Also Global-e, Boomerang, Firework, Transcend and Sailthru.
- 14 more technologies from the list of wanted ones, each checked on a site that uses it:
  - JS libraries: Day.js, D3.js, Chart.js, Anime.js, RxJS, Tippy.js, Flatpickr, Choices.js, SortableJS and Dropzone.
  - UI widgets: Tom Select, SlimSelect and noUiSlider.
  - Monitoring: Airbrake.
- 11 more technologies from the list of wanted ones, each checked on a site that uses it:
  - Cookie consent: Klaro, Termly and Complianz.
  - Icon sets: Bootstrap Icons, Remix Icon and Material Icons.
  - Also Kameleoon, MailerLite, Userflow, MapLibre GL and Mithril.
- 4 more technologies, found by a crawl of the top 5,000 sites and each checked on a site that uses it:
  - Monitoring: Pingdom RUM, Bugsnag and Rollbar.
  - Forms & scheduling: Typeform.
- Google AdSense, from the script its ad units load, found by the head-to-head on techcrunch.com.
- 7 more technologies, found among the head-to-head's unchecked findings and each checked on the site it was found on:
  - Libraries: Motion (formerly Framer Motion) and web-vitals.
  - Payments: Shop Pay.
  - Bot protection: FingerprintJS.
  - CMS: EmDash.
  - A/B testing: LaunchDarkly.
  - Analytics: Ahrefs Web Analytics.
- Fontsource, from the names its packages give font files, which builds keep: `inter-latin-400-normal.woff2`.
- A "What the site offers" section under the list, with a tick or a cross beside each thing a site can offer that isn't a technology: Open Graph tags, an X card, an RSS or Atom feed, a web app manifest, a service worker, a sitemap, robots.txt, structured data, a favicon and an Apple touch icon. Open one to see the tag, link or line it was found from. It shows even on a site where no technology is found, and a setting hides it. To check robots.txt and the sitemap, Prisharp asks the site for each once, at its own address.
- The docs' Technologies page marks what the latest release added with a blue dot and "Newly added", and what only the dev build has so far with a red dot and "Dev only".

### Changed

- Tailwind CSS is now named Tailwind, in the popup, in what "Copy as" writes and on prisharp.com. Its npm package is still `tailwindcss`.
- The Prisharp logotype heads every page of the popup: a technology's evidence, Site checks and the settings, as well as the list. The way back moved to the line under it.
- The browsers page on prisharp.com shows three tall cards side by side on wider screens: Chrome and Chromium, Firefox, and one card for what isn't supported (phones and tablets, Safari, Ladybird). Each card draws its browsers' marks large in the middle. Below 1024 pixels wide they stack, one per row.
- The popup shows the Prisharp mark and name in its top row, as on prisharp.com, so a screenshot of it says which extension it is. The site's address moved to the line under it.
- The popup no longer shows the count as a large heading: it is a line of small text beside Group by, as the toolbar icon can show it before the popup opens. Rows are lower, with smaller logos, and "What the site offers" is renamed Site checks and moves to a page of its own, opened from one row at the foot of the list, instead of ten rows under it.
- Starlight shows its own star instead of Astro's mark.
- A `<link rel="preconnect">` or `dns-prefetch` hint no longer counts as a file the page loaded, so a technology isn't shown just because a page offers to connect to its server early.
- Slick shows only when its jQuery plugin is on the page. Sites using react-slick, which writes the same class on its carousels, no longer show Slick and jQuery.
- Some technologies show on more sites, where they leave a trace Prisharp didn't read before: Starlight when Astro's own generator tag comes first; Fastly and Varnish from more forms of their headers; Google Analytics from its newer addresses and through a site's own domain; Vercel Analytics when it's bundled into a site's code; Bootstrap from its stylesheet's name; Shopify from a headless store; Google Fonts from a site's own @font-face pointing at its files; and PostHog from its recorder served through a site's own domain.
- More technologies show where they're bundled into a site's code or served from its own domain: GSAP and PostHog from what they keep on window, Radix UI from the attributes its code writes before any part opens, Strapi from a Strapi Cloud address in a site's code, Tailwind CSS v3 from its reset, PayPal from a Shopify shop's PayPal checkout, Plausible from its event classes, and Firework from its newer script host.
- reCAPTCHA no longer shows from the frame Google's ad tags open on their own.
- Prisharp reads up to 80 of a page's stylesheets (3 MB in all) and up to 120 of its scripts, instead of 8 and 40. Sites that split their code into many files now show what's in the later ones: Tailwind CSS on Notion and The Verge, LaunchDarkly on Bolt and Pusher on v0. On the 40 sites of the head-to-head, reading a page takes at most about 0.35 seconds longer.
- More technologies show where they're bundled into a site's code or styles: Algolia DocSearch from its search button's code, EmDash from the styles of its image captions, LaunchDarkly from its SDK, Pusher from pusher-js with its version, Radix UI from the variables its menus and popovers set, and shadcn/ui from its slot names.
- KaTeX shows only from its own stylesheet or its output on the page, not from a site's styles for it.
- With the count on the toolbar icon turned on, tabs that were already open when Prisharp was installed or updated get their count straight away, instead of only after they're refreshed. The popup already read such tabs without a refresh.
- The repository's README shows a table of how many technologies Prisharp detects in each category, each category linked to its list on prisharp.com, instead of naming every one, so it stays short as the list grows.
- "Copy the list" copies the npm packages Prisharp found, on one line, such as `react, next, tailwindcss`, ready to paste into an install command or a prompt. Services, hosts and CDNs have no package, so they're left out, and the button shows only when something found has one. This replaces plain text, and Markdown is still there under "Copy as" in Settings.
- The docs' Technologies page lists each category's technologies one per row, with the logo, the full name and how many traces Prisharp looks for, so no name is cut short. The side menu shows how many technologies Prisharp detects beside the Technologies link.
- The docs draw their icons with Tabler Icons instead of text symbols, so they look the same on every computer: each page and category in the side menu has one, as do the arrow after "Next:", the arrow keys in the search's hint, and the arrow after a site's link in the evidence card.
- The docs' Browsers page names each browser in a tooltip on every card and has a card for Ladybird, which doesn't take extensions yet. Each card holds a line or two, and the Firefox steps open in a dialog from "How to install", with bullets. The four cards sit two by two. The docs' category and technology tabs stay white on hover instead of turning gray.
- prisharp.com lists the Chromium browsers that install Prisharp from the Chrome Web Store as Chrome, Edge, Opera, Brave, Arc and Helium, most used first, with their marks in that order in the docs and on the home page. Vivaldi is no longer named.

### Fixed

- CNZZ is no longer shown on sites that run Convert, an A/B testing tool. Convert's script sets the name CNZZ's script uses, `_czc`, on every page, so CNZZ is now found only from its own script: on 8 of the top 10,000 sites, down from 36.
- The Stylecent and Hydrogen logos show whole. Their frames were set smaller than their drawings, which cut off part of each: the left and bottom edges of Stylecent's mark, and the top of Hydrogen's.
- The technologies pages on prisharp.com no longer hold still while a long category loads. Opening Ads & tags, with 166 technologies, blocked the page for up to 1,003 ms in one go, and now for up to 171 ms. The loading skeleton draws only the rows that fit on the screen, and the rest of the list arrives once it is gone.

## [1.4.0] - 2026-11-30

Prisharp now detects 487 technologies, 254 more than 1.3.0, in 13 new categories. Each one was checked on a real site that uses it, and shows only from evidence it alone leaves.

### Added

- 39 more technologies, each checked on a real site that uses it, and an A/B testing category:
  - Analytics: Mixpanel, Amplitude, Heap, FullStory, Pendo, Mouseflow, Crazy Egg, Lucky Orange, LogRocket, Simple Analytics, GoatCounter, Chartbeat, Statcounter, Clicky, Contentsquare, RudderStack and Parse.ly.
  - A/B testing: Optimizely, VWO and GrowthBook.
  - Monitoring: TrackJS, Raygun, Honeybadger, Dynatrace, SpeedCurve, Grafana Faro, OpenReplay and Elastic APM.
  - Support chat: Tawk.to, LiveChat, Tidio, Olark, Gorgias, Zoho SalesIQ, Chatwoot, Smartsupp, JivoChat, Featurebase and HubSpot Chat.
- 19 more, with new categories for code editors, forms and scheduling, reviews, and email and push:
  - Code editors: Monaco Editor, CodeMirror, Ace and Sandpack.
  - Forms and scheduling: Tally, Jotform, HubSpot Forms and Chili Piper.
  - Reviews: Trustpilot and Yotpo.
  - Email and push: Klaviyo, Kit, beehiiv and OneSignal.
  - Video: Wistia, Vidyard and Mux.
  - Also WooCommerce and Zendesk.
- 25 more, the platforms sites are built on, with new categories for shops and WordPress plugins. Shopify and WooCommerce move to the shops category.
  - Headless CMSs, from the addresses they serve a site's images and files from: Contentful, Prismic, Storyblok, Builder.io, Strapi, Directus, DatoCMS, Contentstack and Hygraph.
  - E-commerce: BigCommerce, Magento, PrestaShop, Shopware, Ecwid and Salesforce Commerce Cloud.
  - WordPress plugins and themes: Elementor, Yoast SEO, Rank Math, All in One SEO, Contact Form 7, WP Rocket, Jetpack, WPML, Divi and Slider Revolution, most with their versions.
- 25 more: ad tags, cookie banners, site search, maps, image hosts and fonts.
  - Ads and tags: Taboola, Criteo, Microsoft Advertising, Google Ads, Pinterest Tag, Snap Pixel, Reddit Pixel, Permutive and impact.com.
  - Cookie consent: Sourcepoint, Usercentrics, TrustArc, Axeptio, Osano and CookieFirst.
  - Search and maps: Doofinder, Coveo, Mapbox and OpenLayers.
  - Image hosts and fonts: imgix, Cloudinary and Bunny Fonts.
  - Also Affirm, Comscore and Attentive.
- 32 more: frameworks, component libraries, docs tools and CDNs.
  - Component libraries: PrimeVue, PrimeReact, PrimeNG, Vuetify, Quasar, Naive UI, Arco Design, Zag.js, Reka UI, Melt UI, UI SDK and Vaadin, Vaadin with its version.
  - CSS: UIkit, Foundation, Pico CSS, UnoCSS and Panda CSS.
  - Apps and docs: Flutter, Fresh, MkDocs, Material for MkDocs, Sphinx, Docsify, GitBook, Mintlify and Read the Docs.
  - CDNs and firewalls, from their headers: Akamai, KeyCDN, Bunny CDN, Azure Front Door, Sucuri and Imperva.
- 25 more: sign-in services, payments, and the apps online shops add.
  - Sign-in: Stytch, including on a site's own domain, Privy and SuperTokens.
  - Payments: Afterpay, with its version, Sezzle, Recharge and Chargebee.
  - Reviews: Loox, Okendo, Stamped, Junip and Judge.me.
  - Shop tools: Rebuy and Nosto for recommendations, Intelligems and Visually for tests, Northbeam for analytics, Elevar and ShopMy for tags, Tolstoy for video, Postscript for texts.
  - Forms and popups: Marketo Forms, Wisepops and OptiMonk. Marketo's visit tracker shows too.
- 25 more: the tags business sites run, and their video, chat, booking and surveys.
  - Analytics: Segment, Quantcast and Pardot, and the tags that name the company behind a visit: 6sense, Demandbase, ZoomInfo, Clearbit, Leadfeeder, RB2B and Warmly.
  - Tags and ads: Tealium, the X Pixel, Outbrain, G2 and Capterra. Calls an ad auction makes to Outbrain or Quantcast are not taken for either.
  - Testing and speed: Adobe Target, with its version, and Akamai mPulse.
  - Video: Brightcove, and JW Player with its version.
  - Chat, booking and surveys: Qualified, Gladly, Calendly, Formspree and Qualtrics.
  - Messaging: Braze, with its version.
- 29 more, with new categories for product tours, translation and accessibility.
  - Product tours: Appcues, Userpilot, with its version, WalkMe, Chameleon, Navattic and Storylane.
  - Translation: Weglot, Localize and GTranslate.
  - Accessibility widgets: UserWay, accessiBe, AudioEye and EqualWeb, EqualWeb with its version.
  - Feedback surveys: Medallia, Usabilla and Survicate.
  - Shop search and reviews: Klevu, Searchanise, Boost Commerce, Bazaarvoice and PowerReviews, PowerReviews with its version.
  - Analytics and testing: Adobe Analytics, with its version, Quantum Metric, Decibel, Dynamic Yield and Salesforce Personalization.
  - Also Ensighten for tags, and LivePerson and Genesys Cloud for chat.
- 35 more, with new categories for paywalls, comments and hiring. That makes 254 added since 1.3.0.
  - Ad tags news sites and blogs run: DoubleVerify, Integral Ad Science, Confiant, LiveRamp, Magnite, Blockthrough, Ad Lightning, Raptive, Mediavine, Ezoic and Freestar. Each shows only from its own loader, never from the calls an ad auction makes.
  - Paywalls: Piano, Zephr, with its version, and Poool.
  - Comments: Disqus, giscus, utterances, OpenWeb, Viafoura and Coral.
  - Hiring, from job boards on a careers page or hosted ones: Greenhouse, Lever, Ashby, Workable, SmartRecruiters and Teamtailor.
  - Analytics: Cxense, mParticle and Nielsen.
  - Also Ketch for cookie consent, with its version, Wunderkind for email, Unbxd for shop search, AppDynamics for monitoring, Eventbrite's ticket widget and Recite Me for accessibility.

### Changed

- Solid 2 shows as Solid 2, including apps that render only in the browser, which Solid's new event handling had hidden.
- shadcn/ui shows on more sites, including ones built with Solid, whose theme sits past the part of a large stylesheet Prisharp reads.

### Fixed

- The popup no longer comes up empty on sites such as GoodRx, where the page's own code changes how some of its elements work. Prisharp now reads each element the browser's way, and skips one it can't read instead of stopping.

## [1.3.0] - 2026-11-29

### Added

- Each piece of evidence says where it was found: the script, stylesheet, header or elements, with the matched text in blue. **Show on page** scrolls to those elements and outlines them on the site.
- An optional count on the toolbar icon, showing how many technologies a site uses as soon as it loads. It's off until you turn it on, and the count never leaves your browser.
- A Firefox build, for Firefox 140 or later.
- 54 more technologies:
  - Analytics and ads: Facebook Pixel, Microsoft Clarity, Yandex Metrica, Snowplow, Matomo, TikTok Pixel, Hotjar, LinkedIn Insight Tag, New Relic and HubSpot Analytics.
  - Hosts, servers and CDNs: Amazon Web Services, cdnjs, jsDelivr, Google Hosted Libraries, GoDaddy, LiteSpeed, unpkg, Hostinger, IIS and Varnish.
  - Libraries: FancyBox, Lightbox, Owl Carousel, Isotope, Select2, Animate.css, PhotoSwipe, AOS, Flickity and Hammer.js.
  - Platforms and frameworks: Wix, Stimulus, Ruby on Rails, Drupal, Squarespace, AMP, AngularJS, Express, Joomla and Next.js App Router.
  - Video, maps and cookie banners: YouTube, Google Maps, Funding Choices, CookieYes, Vimeo, Leaflet, Video.js, Cookiebot, iubenda and Didomi.
  - Docs and search: Fumadocs, Orama, Meilisearch and Typesense.

### Fixed

- **Show the inspect button** in Settings works again after the copy switch has been used.
- jQuery's version no longer carries a list of modules on custom builds, as in "jQuery 3.6.3 -ajax,…".
- A custom Lodash build, like GoDaddy's, no longer shows as Underscore.js.
- A Typesense search box no longer shows as Algolia DocSearch.

### Changed

- prisharp.com's text is a size bigger, and the hero's second button now opens the docs.
- The download button offers the build for your browser: the store release, or the latest build from `main`. On phones and Safari it says "Not available".
- The Chrome zip is named `prisharp-chrome-<version>.zip`, to match the Firefox one.

## [1.2.0] - 2026-11-23

### Added

- **Copy as Markdown** copies the list as Markdown, each technology linked to its site with its version, ready for a README, an issue or a post.
- An AI Builder category: v0, Lovable, Bolt, Replit and Base44.
- 41 more technologies:
  - UI kits: Ant Design, Element Plus, Angular Material, Carbon, HeroUI, Kobalte, daisyUI, Flowbite and Bulma.
  - Site generators: Eleventy, Jekyll, Hexo, VuePress, Rspress and Nextra.
  - Frameworks and libraries: Inertia.js, Meteor, Hydrogen, Elm, Datastar, Backbone.js, Knockout.js, Swiper, jQuery UI, jQuery Migrate, Slick, Modernizr, LazySizes, Popper, Underscore.js, Moment.js and Preact.
  - Hosts: Heroku, Deno Deploy, Platform.sh, Kinsta and Railway.
  - Sign-in: Auth.js, Okta, Amazon Cognito and Microsoft Entra ID.
- Short links for posts: prisharp.com/chrome and prisharp.com/get.
- Shift turns "Add to Chrome" into "Download .zip", and Shift+A downloads it.

### Fixed

- shadcn/ui no longer shows from slots that HeroUI writes too.

## [1.1.0] - 2026-11-20

### Added

- Detection of Ghost, Umami, Auth0, Sanity, Crisp, Intercom, Cloudflare Turnstile, reCAPTCHA and hCaptcha.
- Every technology now has its logo, in a light and a dark version where needed.

### Changed

- The list shows each technology's category, and its version on its own page.
- A link to each technology's site appears on its row on hover.
- A technology's page names it beside its logo, with its category, version and what it brings in.

### Fixed

- A `0.0.0` version, which builds from source write, no longer shows.

## [1.0.0] - 2026-11-13

The first stable release, on the [Chrome Web Store](https://prisharp.com/chrome). Works in Chrome, Edge, Brave, Opera, Vivaldi and Arc.

### Added

- Detection of 124 technologies across 19 categories, listed in the [README](https://github.com/prisharp/prisharp.com#technologies).
- Evidence for every result: the global, header, script, stylesheet or element that gave it away, and its version when the page shows it.
- A popup drawn like Chrome's own site information panel, in light and dark, with a toolbar icon that follows the browser's theme.
- Runs only when clicked, on that tab only, with no host permissions.
- prisharp.com, and a [privacy policy](https://prisharp.com/privacy/).

[Unreleased]: https://github.com/prisharp/prisharp.com/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/prisharp/prisharp.com/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/prisharp/prisharp.com/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/prisharp/prisharp.com/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/prisharp/prisharp.com/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/prisharp/prisharp.com/releases/tag/v1.0.0
