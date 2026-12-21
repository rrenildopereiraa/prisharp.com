# The hand audit

15 sites from [`sites.json`](sites.json), audited by hand on 2026-12-19, before the benchmark was run on the test set. Each page was opened once in a fresh browser and saved with no detection run: its requests and their headers, its HTML and its globals. Everything that can be seen on it was listed without looking at what either tool found. Where a site's code is public, its lockfile gave what is present and which versions.

Each item below is a verdict in [`verdicts.json`](verdicts.json) marked `"audit": true`. A tool that didn't find one counts it as missed, even when neither tool did, so on these 15 sites recall also counts what both tools miss.

Two sites were chosen from each of the 7 groups' test set, in the order `sites.json` lists them, and one more from the languages, as uni-hamburg.de answered 502 when the audit opened it. react.dev and vite.dev, from the well-known sites, have public code.

## https://react.dev/

Well-known sites, picked by hand. 9 technologies. Code public at github.com/reactjs/react.dev: versions from its package.json and yarn.lock.

| Technology        | Version | Evidence                                                                                                |
| ----------------- | ------- | ------------------------------------------------------------------------------------------------------- |
| Next.js           | 15.1.12 | global **NEXT_DATA** and files under /_next/static/; yarn.lock next@15.1.12                             |
| React             | 19.0.0  | Next.js runs on it; yarn.lock react@19.0.0                                                              |
| Webpack           |         | global webpackChunk_N_E and /_next/static/chunks/webpack-95fc1f1713249e81.js                            |
| Vercel            |         | https://react.dev/: "server: Vercel", "x-vercel-id: cle1::…"                                            |
| Google Analytics  |         | https://www.googletagmanager.com/gtag/js?id=G-B1E83PJ3RT and https://www.google-analytics.com/g/collect |
| Tailwind          | 3.4.1   | markup class="text-sm my-1 mx-5 text-tertiary dark:text-tertiary-dark"; yarn.lock tailwindcss@3.4.1     |
| Algolia           |         | markup <link rel="preconnect" href="https://1FCF9AYYAT-dsn.algolia.net">                                |
| Algolia DocSearch | 3.8.3   | package.json @docsearch/react, yarn.lock 3.8.3; markup preconnect to 1FCF9AYYAT-dsn.algolia.net         |
| Sandpack          | 2.13.5  | markup class="sandpack sandpack--codeblock"; package.json @codesandbox/sandpack-react 2.13.5            |

## https://vite.dev/

Well-known sites, picked by hand. 9 technologies. Code public at github.com/vitejs/vite (docs/): versions from docs/package.json and pnpm-lock.yaml.

| Technology   | Version        | Evidence                                                                                                    |
| ------------ | -------------- | ----------------------------------------------------------------------------------------------------------- |
| VitePress    | 2.0.0-alpha.21 | markup <meta name="generator" content="VitePress v2.0.0-alpha.21">; pnpm-lock.yaml vitepress@2.0.0-alpha.21 |
| Vue          | 3.5.47         | globals **VUE** and data-v-* attributes; pnpm-lock.yaml vue@3.5.47 for docs                                 |
| Vite         |                | VitePress builds with it; files under /assets/chunks/                                                       |
| Netlify      |                | https://vite.dev/: "server: Netlify", "x-nf-request-id: …"                                                  |
| VueUse       |                | global **vueuse_ssr_handlers**                                                                              |
| Tailwind     |                | markup class="hidden lg:flex items-center gap-4"                                                            |
| Iconify      |                | https://api.iconify.design/simple-icons.json and markup class="iconify iconify--simple-icons"               |
| Lucide       |                | https://api.iconify.design/lucide.json                                                                      |
| Simple Icons |                | https://api.iconify.design/simple-icons.json                                                                |

## https://guedelon.fr/

Small WordPress sites. 15 technologies.

| Technology         | Version | Evidence                                                                                                                           |
| ------------------ | ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| WordPress          |         | files under /wp-content/ and /wp-includes/, such as /wp-includes/js/dist/hooks.min.js                                              |
| WPML               | 5.4.2   | markup <meta name="generator" content="WPML ver:5.4.2 stt:1,4;">                                                                   |
| Slider Revolution  | 7.2.8   | markup <meta name="generator" content="Powered by Slider Revolution 7.2.8 …">; /wp-content/plugins/revslider/core/public/js/sr7.js |
| GSAP               |         | globals gsapVersions and tpGS, from Slider Revolution's tptools.js                                                                 |
| React              | 18.3.1  | /wp-includes/js/dist/vendor/react.min.js?ver=18.3.1.1 and global React                                                             |
| Webpack            |         | global webpackChunkSmartfireJSBlockEngine                                                                                          |
| core-js            |         | global **core-js_shared**                                                                                                          |
| styled-components  |         | markup data-styled-version attribute                                                                                               |
| Axeptio            |         | https://static.axept.io/sdk.js and global axeptioSettings                                                                          |
| Google Tag Manager |         | https://www.googletagmanager.com/gtm.js?id=GTM-TTX9XWK                                                                             |
| YouTube            |         | https://www.youtube.com/iframe_api                                                                                                 |
| Google Fonts       |         | https://fonts.googleapis.com/css2                                                                                                  |
| Nginx              |         | https://www.guedelon.fr/: "server: nginx"                                                                                          |
| PHP                | 8.4.29  | https://www.guedelon.fr/: "x-powered-by: PHP/8.4.29"                                                                               |
| Plesk              |         | https://www.guedelon.fr/: "x-powered-by: PleskLin"                                                                                 |

## https://tourdesuisse.ch/

Small WordPress sites. 14 technologies.

| Technology               | Version | Evidence                                                                                   |
| ------------------------ | ------- | ------------------------------------------------------------------------------------------ |
| WordPress                |         | files under /wp-content/ and /wp-includes/, such as /wp-includes/js/jquery/jquery.min.js   |
| WPML                     | 5.4.2   | markup <meta name="generator" content="WPML ver:5.4.2 stt:1,4,3,27;">                      |
| Cloudflare               |         | https://www.tourdesuisse.ch/: "server: cloudflare", "cf-ray: …-ORD"                        |
| Cloudflare Web Analytics |         | https://static.cloudflareinsights.com/beacon.min.js and global __cfBeacon                  |
| PHP                      | 8.3.38  | https://www.tourdesuisse.ch/: "x-powered-by: PHP/8.3.38"                                   |
| Plesk                    |         | https://www.tourdesuisse.ch/: "x-powered-by: PleskLin"                                     |
| TikTok Pixel             |         | https://analytics.tiktok.com/i18n/pixel/events.js and global ttq                           |
| Smash Balloon            |         | /wp-content/plugins/instagram-feed-pro/js/sbi-scripts.min.js?ver=6.5.1                     |
| jQuery                   | 3.7.1   | /wp-includes/js/jquery/jquery.min.js?ver=3.7.1                                             |
| jQuery Migrate           | 3.6.0   | /wp-includes/js/jquery/jquery-migrate.min.js?ver=3.6.0                                     |
| Alpine.js                |         | global Alpine and x-data attributes                                                        |
| Swiper                   |         | /wp-content/themes/tourdesuisse.ch/dist/vendor.swiper.js                                   |
| Webpack                  |         | global webpackChunkWPDT                                                                    |
| Ownbit Consent Manager   |         | /wp-content/plugins/ownbit-consent-manager/frontend-manager.js and global obConsentManager |

## https://vapestore.co.uk/

Shopify and WooCommerce stores. 20 technologies.

| Technology         | Version | Evidence                                                                                                        |
| ------------------ | ------- | --------------------------------------------------------------------------------------------------------------- |
| Shopify            |         | files from cdn.shopify.com and /cdn/shop/t/104/assets/; global Shopify                                          |
| Cloudflare         |         | https://www.vapestore.co.uk/: "cf-ray: …-ORD"                                                                   |
| Cookiebot          |         | https://consent.cookiebot.com/uc.js and global Cookiebot                                                        |
| Google Fonts       |         | https://fonts.googleapis.com/css2                                                                               |
| Google Tag Manager |         | https://www.googletagmanager.com/gtm.js                                                                         |
| Google Analytics   |         | https://www.google-analytics.com/g/collect                                                                      |
| Microsoft Clarity  |         | https://scripts.clarity.ms/0.8.78/clarity.js                                                                    |
| Ometria            |         | https://cdn.ometria.com/tags/4da185e8be430666.js                                                                |
| Seal Subscriptions |         | https://cdn-app.sealsubscriptions.com/shopify/public/js/sealsubscriptions.js                                    |
| Trustpilot         |         | https://invitejs.trustpilot.com/tp.min.js and https://ecommplugins-scripts.trustpilot.com/v2.1/js/header.min.js |
| Judge.me           |         | globals jdgm, jdgmSettings and judgeme                                                                          |
| Tagalys            |         | globals loadTagalysScripts and onTagalysReady                                                                   |
| Appstle Loyalty    |         | global appstleLoyaltyQueue                                                                                      |
| AgeChecked         |         | https://agechecked.verifico.io/tr/                                                                              |
| Adtraction         |         | https://static.adtrcdn.io/adtraction-shopify.js                                                                 |
| Swiper             |         | /cdn/shop/t/104/assets/swiper-bundle.min.css                                                                    |
| jQuery             | 3.6.0   | global jQuery360088278975759680161: the expando of jQuery 3.6.0                                                 |
| core-js            |         | global **core-js_shared**                                                                                       |
| Micromodal.js      |         | global MicroModal                                                                                               |
| Shop Pay           |         | https://shop.app/pay/hop                                                                                        |

## https://poshhaus.com/

Shopify and WooCommerce stores. 10 technologies.

| Technology            | Version | Evidence                                                                                |
| --------------------- | ------- | --------------------------------------------------------------------------------------- |
| Shopify               |         | files from cdn.shopify.com and /cdn/shop/t/55/assets/main.css; global Shopify           |
| Cloudflare            |         | https://poshhaus.com/: "cf-ray: …-ORD"                                                  |
| Shop Pay              |         | https://shop.app/pay/hop                                                                |
| Facebook Pixel        |         | https://connect.facebook.net/en_US/fbevents.js                                          |
| Google Analytics      |         | https://www.googletagmanager.com/gtag/js and https://www.google-analytics.com/g/collect |
| Google Ads            |         | https://www.googleadservices.com/pagead/conversion/1001967484/                          |
| Pinterest Tag         |         | https://ct.pinterest.com/v3/                                                            |
| Microsoft Advertising |         | https://bat.bing.com/action/0                                                           |
| OverlayScrollbars     |         | global OverlayScrollbarsGlobal                                                          |
| core-js               |         | global **core-js_shared**                                                               |

## https://redis.io/

B2B software marketing sites. 17 technologies.

| Technology               | Version | Evidence                                                                           |
| ------------------------ | ------- | ---------------------------------------------------------------------------------- |
| Next.js                  | 16.4.6  | global __next_f and files under /_next/static/; global _sentryNextJsVersion=16.4.6 |
| React                    |         | Next.js runs on it                                                                 |
| Turbopack                |         | global TURBOPACK                                                                   |
| Vercel                   |         | global NEXT_DEPLOYMENT_ID=dpl_FXjUdZDC4pyzm3Eed2U8mgobgs: a Vercel deployment id   |
| Cloudflare               |         | https://redis.io/: "cf-ray: …-ORD"                                                 |
| Cloudflare Web Analytics |         | https://static.cloudflareinsights.com/beacon.min.js and global __cfBeacon          |
| Sentry                   |         | globals **SENTRY** and _sentryRouteManifest                                        |
| Sanity                   |         | images from https://cdn.sanity.io/images/sy1jschh/production/                      |
| Google Tag Manager       |         | https://www.googletagmanager.com/gtm.js                                            |
| TrustArc                 |         | https://consent.trustarc.com/notice and global truste                              |
| Google AdSense           |         | https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js                     |
| Google Ads               |         | https://googleads.g.doubleclick.net/pagead/viewthroughconversion/943135215/        |
| Google Analytics         |         | https://analytics.google.com/g/s/collect                                           |
| Rive                     | 2.27.1  | https://unpkg.com/@rive-app/canvas@2.27.1/rive.wasm                                |
| unpkg                    |         | https://unpkg.com/@rive-app/canvas@2.27.1/rive.wasm                                |
| Prism                    |         | global Prism                                                                       |
| Motion                   |         | global MotionIsMounted                                                             |

## https://paycomonline.net/

B2B software marketing sites. 26 technologies.

| Technology            | Version | Evidence                                                                               |
| --------------------- | ------- | -------------------------------------------------------------------------------------- |
| jQuery                | 3.7.0   | global jQuery3700213628820754125151: the expando of jQuery 3.7.0                       |
| OneTrust              |         | https://cdn.cookielaw.org/scripttemplates/otSDKStub.js                                 |
| Google Tag Manager    |         | https://www.googletagmanager.com/gtm.js                                                |
| Google Analytics      |         | https://analytics.google.com/g/collect                                                 |
| Google Ads            |         | https://googleads.g.doubleclick.net/pagead/viewthroughconversion/1025213832/           |
| Algolia               |         | global algoliasearch and @algolia/autocomplete-js                                      |
| Algolia Insights      | 2.15.0  | https://cdn.jsdelivr.net/npm/search-insights@2.15.0/dist/search-insights.min.js        |
| jsDelivr              |         | https://cdn.jsdelivr.net/npm/search-insights@2.15.0/                                   |
| Vidyard               |         | https://play.vidyard.com/embed/v4.js                                                   |
| LinkedIn Insight Tag  |         | https://snap.licdn.com/li.lms-analytics/insight.min.js                                 |
| X Pixel               |         | https://static.ads-twitter.com/uwt.js                                                  |
| Marketo               |         | https://munchkin.marketo.net/munchkin.js                                               |
| Microsoft Advertising |         | https://bat.bing.com/bat.js                                                            |
| TikTok Pixel          |         | https://analytics.tiktok.com/i18n/pixel/events.js                                      |
| Facebook Pixel        |         | https://connect.facebook.net/en_US/fbevents.js                                         |
| Campaign Manager 360  |         | https://15036603.fls.doubleclick.net/activityi;src=15036603;type=pageview;cat=allpages |
| The Trade Desk        |         | https://js.adsrvr.org/up_loader.1.1.0.js                                               |
| G2                    |         | https://tracking.g2crowd.com/attribution_tracking/conversions/404.js                   |
| VideoAmp              |         | https://b.videoamp.com/d2/…/imp                                                        |
| Salesloft             |         | https://scout-cdn.salesloft.com/sl.js                                                  |
| ZoomInfo              |         | https://js.zi-scripts.com/zi-tag.js                                                    |
| Podscribe             |         | https://verifi.podscribe.com/tag and global podscribe                                  |
| Bootstrap             |         | global bootstrap                                                                       |
| Slick                 |         | markup data-slick-index attributes                                                     |
| Animate.css           |         | https://www.paycom.com/css/animate.min.css                                             |
| core-js               |         | global **core-js_shared**                                                              |

## https://elle.com/

News and media. 27 technologies.

| Technology           | Version | Evidence                                                                    |
| -------------------- | ------- | --------------------------------------------------------------------------- |
| Next.js              |         | globals **NEXT_DATA** and next                                              |
| React                |         | Next.js runs on it                                                          |
| Rspack               |         | global rspackChunk_N_E                                                      |
| Emotion              |         | markup data-emotion attributes                                              |
| OneTrust             |         | https://cdn.cookielaw.org/scripttemplates/otSDKStub.js                      |
| DataDome             |         | https://js.datadome.co/tags.js                                              |
| Google Publisher Tag |         | https://securepubads.g.doubleclick.net/tag/js/gpt.js                        |
| Google Analytics     |         | https://analytics.google.com/g/collect                                      |
| Comscore             |         | https://sb.scorecardresearch.com/beacon.js                                  |
| Parse.ly             |         | https://cdn.parsely.com/keys/elle.com/p.js                                  |
| SpeedCurve           |         | https://cdn.speedcurve.com/js/lux.js                                        |
| Amplitude            |         | https://api.lab.amplitude.com/v1/vardata                                    |
| Amazon Ads           |         | https://c.amazon-adsystem.com/bao-csm/aps-comm/aps_csm.js and global apstag |
| Facebook Pixel       |         | https://connect.facebook.net/en_US/fbevents.js                              |
| Permutive            |         | https://0272ac85-….edge.permutive.app/…-web.js                              |
| Blockthrough         |         | https://btloader.com/tag                                                    |
| Optable              |         | https://hearst.solutions.cdn.optable.co/public-assets/hearst-sdk.js         |
| Sailthru             |         | https://ak.sail-horizon.com/spm/spm.v1.min.js                               |
| Prebid.js            |         | globals pbjs and _pbjsGlobals                                               |
| Integral Ad Science  |         | https://cdn.adsafeprotected.com/iasPET.1.js                                 |
| Lotame               |         | https://tags.crwdcntrl.net/lt/c/16576/sync.min.js                           |
| Brandmetrics         |         | https://cdn.brandmetrics.com/tag/…/elle.com                                 |
| Pushly               |         | https://cdn.p-n.io/pushly-sdk.min.js                                        |
| Optimizely           |         | global optimizely                                                           |
| Piano                |         | globals tp and __pianoAwaitPersonalizationOwned                             |
| Jotai                |         | global **JOTAI_DEFAULT_STORE**                                              |
| core-js              |         | global **core-js_shared**                                                   |

## https://inmaricopa.com/

News and media. 25 technologies.

| Technology                  | Version | Evidence                                                         |
| --------------------------- | ------- | ---------------------------------------------------------------- |
| WordPress                   | 7.2     | markup <meta name="generator" content="WordPress 7.2">           |
| Cloudflare                  |         | https://inmaricopa.com/: "cf-ray: …-ORD"                         |
| Cloudflare Web Analytics    |         | https://static.cloudflareinsights.com/beacon.min.js              |
| Elementor                   |         | globals elementorFrontend and elementorFrontendConfig            |
| Elementor Pro               |         | globals elementorProFrontend and ElementorProFrontendConfig      |
| ElementsKit                 |         | global elementskit                                               |
| Advanced Ads                |         | globals advancedAds and advads                                   |
| Breeze                      |         | global breeze_prefetch                                           |
| Mediavine                   |         | https://scripts.mediavine.com/tags/InMaricopa.js                 |
| Font Awesome                |         | global _**FONT_AWESOME**_                                        |
| jQuery                      | 3.7.1   | global jQuery371058440842671642411: the expando of jQuery 3.7.1  |
| Google Hosted Libraries     |         | https://ajax.googleapis.com/ajax/libs/jquery/1.4.2/jquery.min.js |
| The Events Calendar         |         | globals tribe_l10n_datatables and tec                            |
| Formidable Forms            |         | globals frm_js and frmFrontForm                                  |
| Post Views Counter          |         | /wp-content/plugins/post-views-counter/css/frontend.css          |
| Flatpickr                   |         | global flatpickr                                                 |
| intl-tel-input              |         | global intlTelInput                                              |
| Google Tag Manager          |         | https://www.googletagmanager.com/gtm.js                          |
| Google Analytics            |         | https://analytics.google.com/g/collect                           |
| Google Publisher Tag        |         | https://securepubads.g.doubleclick.net/tag/js/gpt.js             |
| YouTube                     |         | https://www.youtube.com/iframe_api                               |
| Facebook SDK for JavaScript |         | https://connect.facebook.net/en_US/sdk.js                        |
| Google Fonts                |         | https://fonts.googleapis.com/css                                 |
| Webpack                     |         | global **webpack_public_path**                                   |
| core-js                     |         | global **core-js_shared**                                        |

## https://kurier.at/

Sites in German, Japanese, Portuguese, Russian and Chinese. 7 technologies.

| Technology      | Version | Evidence                                                                                                       |
| --------------- | ------- | -------------------------------------------------------------------------------------------------------------- |
| Cloudflare      |         | https://kurier.at/: "server: cloudflare", "cf-ray: …-ORD"                                                      |
| Google Cloud    |         | https://kurier.at/: "via: 1.1 google"                                                                          |
| Didomi          |         | https://sdk.privacy-center.org/893c340d-…/loader.js and global Didomi                                          |
| Funding Choices |         | https://fundingchoicesmessages.google.com/i/pub-2054845248966079                                               |
| Piano           |         | markup "piano": {"aid":"r1QtomDmj6" …} and <link rel="dns-prefetch" href="https://id.tinypass.com">; global tp |
| LazySizes       |         | global lazySizes                                                                                               |
| INFOnline       |         | https://data-e0cdc680c2.kurier.at/iomm/latest/bootstrap/stub.js and global IOMm                                |

## https://value-domain.com/

Sites in German, Japanese, Portuguese, Russian and Chinese. 18 technologies.

| Technology               | Version | Evidence                                                                    |
| ------------------------ | ------- | --------------------------------------------------------------------------- |
| Cloudflare               |         | https://www.value-domain.com/: "cf-ray: …-ORD"                              |
| Cloudflare Web Analytics |         | https://static.cloudflareinsights.com/beacon.min.js                         |
| jQuery                   | 3.5.1   | global jQuery3510033545788436846411: the expando of jQuery 3.5.1            |
| Slick                    | 1.8.1   | https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/slick/slick.min.js        |
| jsDelivr                 |         | https://cdn.jsdelivr.net/npm/slick-carousel@1.8.1/                          |
| Google Fonts             |         | https://fonts.googleapis.com/css2                                           |
| Google Translate         |         | https://translate.google.com/translate_a/element.js                         |
| Google Tag Manager       |         | https://www.googletagmanager.com/gtm.js                                     |
| Google Analytics         |         | https://analytics.google.com/g/collect                                      |
| Google Ads               |         | https://googleads.g.doubleclick.net/pagead/viewthroughconversion/964065619/ |
| X Pixel                  |         | https://static.ads-twitter.com/uwt.js                                       |
| Ahrefs Web Analytics     |         | https://analytics.ahrefs.com/analytics.js                                   |
| OpenAI Ads               |         | https://bzrcdn.openai.com/sdk/oaiq.min.js                                   |
| Microsoft Clarity        |         | https://scripts.clarity.ms/0.8.78/clarity.js                                |
| Facebook Pixel           |         | https://connect.facebook.net/en_US/fbevents.js                              |
| Yahoo! JAPAN Ads         |         | https://s.yimg.jp/images/listing/tool/cv/ytag.js                            |
| DocsBot                  |         | global DocsBotAI                                                            |
| core-js                  |         | global **core-js_shared**                                                   |

## https://wiki.gg/

Small-business sites made with website builders. 10 technologies.

| Technology               | Version | Evidence                                                                                            |
| ------------------------ | ------- | --------------------------------------------------------------------------------------------------- |
| Wix                      |         | markup <meta name="generator" content="Wix.com Website Builder">; files from static.parastorage.com |
| Cloudflare               |         | https://www.wiki.gg/: "cf-ray: …-ORD"                                                               |
| Cloudflare Web Analytics |         | https://static.cloudflareinsights.com/beacon.min.js                                                 |
| React                    |         | globals React and ReactDOM                                                                          |
| Sentry                   | 7.120.3 | https://browser.sentry-cdn.com/7.120.3/bundle.tracing.es5.min.js                                    |
| Google AdSense           |         | https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js                                      |
| Google Analytics         |         | https://www.google-analytics.com/g/collect                                                          |
| GSAP                     |         | global gsapVersions                                                                                 |
| Zod                      |         | global __zod_globalRegistry                                                                         |
| Webpack                  |         | global webpackJsonp__wix_thunderbolt_app                                                            |

## https://digimedia.com/

Small-business sites made with website builders. 7 technologies.

| Technology   | Version | Evidence                                                                              |
| ------------ | ------- | ------------------------------------------------------------------------------------- |
| Squarespace  |         | https://www.digimedia.com/: "server: Squarespace"; files from static1.squarespace.com |
| YUI          | 3.17.2  | global YUI_CONFIG and id=yui_3_17_2_…                                                 |
| Modernizr    |         | global Modernizr                                                                      |
| core-js      |         | global **core-js_shared**                                                             |
| Rspack       |         | global rspackChunkextract_css                                                         |
| Webpack      |         | global webpackChunk_sqs_polyfiller                                                    |
| Google Fonts |         | https://fonts.googleapis.com/css2                                                     |

## https://snapkit.com/

Developer and documentation sites. 12 technologies.

| Technology         | Version | Evidence                                                                            |
| ------------------ | ------- | ----------------------------------------------------------------------------------- |
| Docusaurus         | 3.9.2   | markup <meta name="generator" content="Docusaurus v3.9.2">                          |
| React              |         | Docusaurus runs on it                                                               |
| Webpack            |         | global webpackChunksnap_docs                                                        |
| Emotion            |         | markup data-emotion attributes                                                      |
| Apollo Client      |         | global **APOLLO_CLIENT**                                                            |
| Contentful         |         | https://graphql.contentful.com/content/v1/spaces/kp51zybwznx4/                      |
| Google Cloud       |         | https://developers.snap.com/: "server: Google Frontend", "x-cloud-trace-context: …" |
| Google Tag Manager |         | https://www.googletagmanager.com/gtm.js                                             |
| Google Analytics   |         | https://analytics.google.com/g/collect                                              |
| Google Fonts       |         | https://fonts.googleapis.com/css2                                                   |
| Font Awesome       |         | https://developers.snap.com/fontawesome/css/brands.css                              |
| core-js            |         | global **core-js_shared**                                                           |
