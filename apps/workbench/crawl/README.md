# Crawl

How many of the sites in [`sites.json`](sites.json), the top 10000 of Tranco list [N2V3W](https://tranco-list.eu/list/N2V3W), show each technology, and below, how many of a sample of smaller sites from the same list. Written by `pnpm crawl --report` from the pages `pnpm crawl` saved; see [`scripts/crawl.mjs`](../scripts/crawl.mjs).

7888 of 10000 sites opened. Many of the top sites are servers with no page of their own, such as CDNs and APIs. Only counts are written here; `pnpm crawl --report <id>` lists the sites that show one technology.

- [Top sites](#top-sites)
- [Smaller sites](#smaller-sites)

## Smaller sites

1000 sites in [`sample.json`](sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw`, with seed 14. 880 of 1000 saved sites opened.

Measured before the run, on its first 20 sites: 85 seconds with 8 sites at a time, and 0.84 MB saved a site, so about 71 minutes and 0.84 GB for all 1000. The run took 85 minutes and saved 670 MB.

483 of 994 technologies show on none of them.

| Technology                    | Category           | Sites |
| ----------------------------- | ------------------ | ----- |
| Cloudflare                    | Hosting platform   | 392   |
| Google Tag Manager            | Ads & tags         | 333   |
| Google Analytics              | Analytics          | 319   |
| Google Fonts                  | Font service       | 318   |
| jQuery                        | JS library         | 306   |
| core-js                       | JS library         | 235   |
| Cloudflare Web Analytics      | Analytics          | 198   |
| Font Awesome                  | Icon set           | 178   |
| Bootstrap                     | CSS framework      | 168   |
| React                         | UI framework       | 145   |
| WordPress                     | CMS                | 144   |
| Facebook Pixel                | Ads & tags         | 123   |
| jsDelivr                      | CDN                | 119   |
| Webpack                       | Build tool         | 119   |
| Nginx                         | Web server         | 108   |
| Swiper                        | UI widget          | 107   |
| Google Ads                    | Ads & tags         | 97    |
| jQuery UI                     | UI widget          | 94    |
| jQuery Migrate                | JS library         | 87    |
| Tailwind                      | CSS framework      | 79    |
| Slick                         | UI widget          | 76    |
| Yoast SEO                     | WordPress plugin   | 71    |
| Apache HTTP Server            | Web server         | 69    |
| cdnjs                         | CDN                | 62    |
| Cloudflare Turnstile          | Bot protection     | 62    |
| Microsoft Advertising         | Ads & tags         | 56    |
| PHP                           | Language           | 55    |
| Vue                           | UI framework       | 54    |
| Sentry                        | Monitoring         | 49    |
| Vite                          | Build tool         | 47    |
| reCAPTCHA                     | Bot protection     | 46    |
| Microsoft Clarity             | Analytics          | 45    |
| Modernizr                     | JS library         | 44    |
| Next.js                       | App framework      | 43    |
| Day.js                        | JS library         | 40    |
| Google AdSense                | Ads & tags         | 38    |
| Owl Carousel                  | UI widget          | 34    |
| Amazon Web Services           | Hosting platform   | 31    |
| Elementor                     | WordPress plugin   | 31    |
| Goober                        | CSS-in-JS          | 31    |
| Google Hosted Libraries       | CDN                | 31    |
| LazySizes                     | JS library         | 31    |
| Preact                        | UI framework       | 30    |
| Twemoji                       | JS library         | 30    |
| Amazon CloudFront             | CDN                | 29    |
| HubSpot Analytics             | Analytics          | 28    |
| js-cookie                     | JS library         | 28    |
| LinkedIn Insight Tag          | Ads & tags         | 28    |
| Next.js App Router            | App framework      | 28    |
| Shopify                       | E-commerce         | 28    |
| Turbopack                     | Build tool         | 27    |
| Contact Form 7                | WordPress plugin   | 26    |
| Funding Choices               | Cookie consent     | 26    |
| GSAP                          | JS library         | 26    |
| Rank Math                     | WordPress plugin   | 26    |
| Lucide                        | Icon set           | 25    |
| Popper                        | JS library         | 25    |
| YouTube                       | Video player       | 25    |
| HubSpot Forms                 | Forms & scheduling | 24    |
| LiteSpeed                     | Web server         | 24    |
| Moment.js                     | JS library         | 24    |
| Radix UI                      | Component library  | 23    |
| Shop Pay                      | Payments           | 23    |
| Waypoints                     | JS library         | 23    |
| Plesk                         | Hosting platform   | 21    |
| Underscore.js                 | JS library         | 21    |
| Google Publisher Tag          | Ads & tags         | 20    |
| Isotope                       | UI widget          | 20    |
| TikTok Pixel                  | Ads & tags         | 20    |
| Adobe Fonts                   | Font service       | 19    |
| Klaviyo                       | Email & push       | 19    |
| Matomo                        | Analytics          | 19    |
| unpkg                         | CDN                | 19    |
| WP Engine                     | Hosting platform   | 19    |
| Animate.css                   | CSS framework      | 18    |
| Cookiebot                     | Cookie consent     | 18    |
| FancyBox                      | UI widget          | 18    |
| Lit                           | UI framework       | 18    |
| Sign in with Google           | Authentication     | 18    |
| ASP.NET                       | Server framework   | 17    |
| Facebook SDK for JavaScript   | UI widget          | 17    |
| OneTrust                      | Cookie consent     | 17    |
| Apple Pay                     | Payments           | 16    |
| PayPal                        | Payments           | 16    |
| PhotoSwipe                    | UI widget          | 16    |
| Vercel                        | Hosting platform   | 16    |
| OpenAI Ads                    | Ads & tags         | 15    |
| Rolldown                      | Build tool         | 15    |
| Select2                       | UI widget          | 15    |
| Yandex Metrica                | Analytics          | 15    |
| Campaign Manager 360          | Ads & tags         | 14    |
| Fontsource                    | Font service       | 14    |
| HubSpot Cookie Banner         | Cookie consent     | 14    |
| Motion                        | JS library         | 14    |
| Vimeo                         | Video player       | 14    |
| AOS                           | JS library         | 13    |
| Material Icons                | Icon set           | 13    |
| RxJS                          | JS library         | 13    |
| Alpine.js                     | UI framework       | 12    |
| CookieYes                     | Cookie consent     | 12    |
| Hotjar                        | Analytics          | 12    |
| HubSpot Chat                  | Customer support   | 12    |
| Klaviyo Reviews               | Reviews            | 12    |
| Splide                        | UI widget          | 12    |
| vanilla-lazyload              | JS library         | 12    |
| Zod                           | JS library         | 12    |
| Criteo                        | Ads & tags         | 11    |
| DOMPurify                     | JS library         | 11    |
| Envoy                         | Web server         | 11    |
| Hostinger                     | Hosting platform   | 11    |
| HubSpot Ads                   | Ads & tags         | 11    |
| Judge.me                      | Reviews            | 11    |
| Lodash                        | JS library         | 11    |
| Masonry                       | UI widget          | 11    |
| Nuxt                          | App framework      | 11    |
| React Router                  | App framework      | 11    |
| WooCommerce                   | E-commerce         | 11    |
| WPBakery                      | WordPress plugin   | 11    |
| Amazon S3                     | Hosting platform   | 10    |
| Drupal                        | CMS                | 10    |
| Emotion                       | CSS-in-JS          | 10    |
| Flickity                      | UI widget          | 10    |
| IIS                           | Web server         | 10    |
| Ionicons                      | Icon set           | 10    |
| RequireJS                     | JS library         | 10    |
| styled-components             | CSS-in-JS          | 10    |
| Astro                         | App framework      | 9     |
| Cloudflare Rocket Loader      | JS library         | 9     |
| Fastly                        | CDN                | 9     |
| Google Cloud                  | Hosting platform   | 9     |
| Google Maps                   | Maps               | 9     |
| GTranslate                    | Translation        | 9     |
| Slider Revolution             | WordPress plugin   | 9     |
| Svelte                        | UI framework       | 9     |
| Webflow                       | Website builder    | 9     |
| WPML                          | WordPress plugin   | 9     |
| X for Websites                | UI widget          | 9     |
| Akamai                        | CDN                | 8     |
| All in One SEO                | WordPress plugin   | 8     |
| Axios                         | JS library         | 8     |
| Capacitor                     | App framework      | 8     |
| Flatpickr                     | JS library         | 8     |
| ID5                           | Ads & tags         | 8     |
| OneSignal                     | Email & push       | 8     |
| OpenResty                     | Web server         | 8     |
| PostHog                       | Analytics          | 8     |
| Reddit Pixel                  | Ads & tags         | 8     |
| VWO                           | A/B testing        | 8     |
| WP Rocket                     | WordPress plugin   | 8     |
| Caddy                         | Web server         | 7     |
| Express                       | Server framework   | 7     |
| Intercom                      | Customer support   | 7     |
| LiveIntent                    | Ads & tags         | 7     |
| MediaElement.js               | Video player       | 7     |
| Pinterest Tag                 | Ads & tags         | 7     |
| Prebid.js                     | Ads & tags         | 7     |
| RTB House                     | Ads & tags         | 7     |
| ZoomInfo                      | Analytics          | 7     |
| Anime.js                      | JS library         | 6     |
| Backbone.js                   | UI framework       | 6     |
| Base UI                       | Component library  | 6     |
| Cookie-Script                 | Cookie consent     | 6     |
| DDoS-Guard                    | CDN                | 6     |
| Gravity Forms                 | WordPress plugin   | 6     |
| Lightbox                      | UI widget          | 6     |
| LiveChat                      | Customer support   | 6     |
| Picturefill                   | JS library         | 6     |
| QRCode.js                     | JS library         | 6     |
| shadcn/ui                     | Component library  | 6     |
| Solid                         | UI framework       | 6     |
| sprintf.js                    | JS library         | 6     |
| SweetAlert2                   | JS library         | 6     |
| Tealium                       | Ads & tags         | 6     |
| Usercentrics                  | Cookie consent     | 6     |
| web-vitals                    | JS library         | 6     |
| X Pixel                       | Ads & tags         | 6     |
| Yahoo! JAPAN Ads              | Ads & tags         | 6     |
| AddToAny                      | UI widget          | 5     |
| Ahrefs Web Analytics          | Analytics          | 5     |
| Amazon Ads                    | Ads & tags         | 5     |
| Bootstrap Icons               | Icon set           | 5     |
| Complianz                     | Cookie consent     | 5     |
| Crazy Egg                     | Analytics          | 5     |
| Firebase                      | Backend            | 5     |
| Google API Client             | JS library         | 5     |
| HubSpot CMS                   | CMS                | 5     |
| iubenda                       | Cookie consent     | 5     |
| js-xss                        | JS library         | 5     |
| Kinsta                        | Hosting platform   | 5     |
| Lenis                         | JS library         | 5     |
| Mailchimp                     | Email & push       | 5     |
| Micromodal.js                 | JS library         | 5     |
| Mousetrap                     | JS library         | 5     |
| OpenX                         | Ads & tags         | 5     |
| Phosphor Icons                | Icon set           | 5     |
| Pingdom RUM                   | Monitoring         | 5     |
| PrestaShop                    | E-commerce         | 5     |
| Ruby on Rails                 | Server framework   | 5     |
| Segment                       | Analytics          | 5     |
| Siteimprove Analytics         | Analytics          | 5     |
| TanStack Router               | JS library         | 5     |
| Tiny Slider                   | UI widget          | 5     |
| UserWay                       | Accessibility      | 5     |
| AB Tasty                      | A/B testing        | 4     |
| Amplitude                     | Analytics          | 4     |
| Awin                          | Ads & tags         | 4     |
| Baidu Tongji                  | Analytics          | 4     |
| Bunny CDN                     | CDN                | 4     |
| Calendly                      | Forms & scheduling | 4     |
| Comscore                      | Analytics          | 4     |
| Datadog                       | Monitoring         | 4     |
| DataTables                    | UI widget          | 4     |
| FileSaver.js                  | JS library         | 4     |
| Google Interactive Media Ads  | Ads & tags         | 4     |
| Hammer.js                     | JS library         | 4     |
| Kobalte                       | Component library  | 4     |
| lightGallery                  | UI widget          | 4     |
| loadCSS                       | JS library         | 4     |
| Lottie                        | JS library         | 4     |
| Material Symbols              | Icon set           | 4     |
| MUI                           | Component library  | 4     |
| Programmable Search Engine    | Search engine      | 4     |
| React Aria                    | Component library  | 4     |
| Snap Pixel                    | Ads & tags         | 4     |
| StackAdapt                    | Ads & tags         | 4     |
| Stimulus                      | UI framework       | 4     |
| Storyblok                     | CMS                | 4     |
| Taboola                       | Ads & tags         | 4     |
| Three.js                      | JS library         | 4     |
| Trustpilot                    | Reviews            | 4     |
| Varnish                       | Web server         | 4     |
| Venmo                         | Payments           | 4     |
| Xandr                         | Ads & tags         | 4     |
| Zendesk                       | Customer support   | 4     |
| accessiBe                     | Accessibility      | 3     |
| Adobe Launch                  | Ads & tags         | 3     |
| Angular                       | UI framework       | 3     |
| Apollo Client                 | JS library         | 3     |
| Apollo.io                     | Analytics          | 3     |
| Application Insights          | Monitoring         | 3     |
| Auth.js                       | Authentication     | 3     |
| Azure Front Door              | CDN                | 3     |
| Bazaarvoice                   | Reviews            | 3     |
| Brevo                         | Email & push       | 3     |
| ClickCease                    | Bot protection     | 3     |
| Clicky                        | Analytics          | 3     |
| Cloudflare Zaraz              | Ads & tags         | 3     |
| Commanders Act                | Ads & tags         | 3     |
| Consentmanager                | Cookie consent     | 3     |
| Contentsquare                 | Analytics          | 3     |
| Convert                       | A/B testing        | 3     |
| CryptoJS                      | JS library         | 3     |
| detectIncognito               | JS library         | 3     |
| Didomi                        | Cookie consent     | 3     |
| Divi                          | WordPress plugin   | 3     |
| Embla Carousel                | UI widget          | 3     |
| Equativ                       | Ads & tags         | 3     |
| ExoClick                      | Ads & tags         | 3     |
| Foundation                    | CSS framework      | 3     |
| Framer                        | Website builder    | 3     |
| Gatsby                        | App framework      | 3     |
| GLightbox                     | UI widget          | 3     |
| Grafana Faro                  | Monitoring         | 3     |
| Headless UI                   | Component library  | 3     |
| Heroku                        | Hosting platform   | 3     |
| IMask                         | JS library         | 3     |
| InMobi Choice                 | Cookie consent     | 3     |
| Instagram Embed               | UI widget          | 3     |
| Jetpack                       | WordPress plugin   | 3     |
| JW Player                     | Video player       | 3     |
| Knockout.js                   | UI framework       | 3     |
| Laravel                       | Server framework   | 3     |
| Leadfeeder                    | Analytics          | 3     |
| Leaflet                       | Maps               | 3     |
| LINE Tag                      | Ads & tags         | 3     |
| LiveInternet                  | Analytics          | 3     |
| Livewire                      | Server framework   | 3     |
| Lotame                        | Ads & tags         | 3     |
| Magento                       | E-commerce         | 3     |
| Netlify                       | Hosting platform   | 3     |
| New Relic                     | Monitoring         | 3     |
| Optable                       | Ads & tags         | 3     |
| Parcel                        | Build tool         | 3     |
| Plausible                     | Analytics          | 3     |
| Plyr                          | Video player       | 3     |
| Polyfill.io                   | JS library         | 3     |
| Searchanise                   | Search engine      | 3     |
| ShareThis                     | UI widget          | 3     |
| ShopMy                        | Ads & tags         | 3     |
| Simpli.fi                     | Ads & tags         | 3     |
| Smash Balloon                 | WordPress plugin   | 3     |
| Snowplow                      | Analytics          | 3     |
| Stencil                       | UI framework       | 3     |
| Stripe                        | Payments           | 3     |
| TanStack Start                | App framework      | 3     |
| Termly                        | Cookie consent     | 3     |
| TYPO3                         | CMS                | 3     |
| Umami                         | Analytics          | 3     |
| Vercel Analytics              | Analytics          | 3     |
| Yandex Advertising Network    | Ads & tags         | 3     |
| Adagio                        | Ads & tags         | 2     |
| Adobe Analytics               | Analytics          | 2     |
| Adobe Experience Manager      | CMS                | 2     |
| Adobe Target                  | A/B testing        | 2     |
| AdRiver                       | Ads & tags         | 2     |
| AdRoll                        | Ads & tags         | 2     |
| AdSense for Search            | Ads & tags         | 2     |
| Affirm                        | Payments           | 2     |
| AngularJS                     | UI framework       | 2     |
| Ant Design                    | Component library  | 2     |
| AppsFlyer                     | Analytics          | 2     |
| Attentive                     | Email & push       | 2     |
| Axeptio                       | Cookie consent     | 2     |
| BigCommerce                   | E-commerce         | 2     |
| Bloomreach                    | Analytics          | 2     |
| Boomerang                     | Monitoring         | 2     |
| Bugsnag                       | Monitoring         | 2     |
| Bulma                         | CSS framework      | 2     |
| CDNFonts                      | Font service       | 2     |
| Chart.js                      | JS library         | 2     |
| Chartbeat                     | Analytics          | 2     |
| Cloudinary                    | CDN                | 2     |
| Contentful                    | CMS                | 2     |
| Cookie Compliance             | Cookie consent     | 2     |
| Cookie Information            | Cookie consent     | 2     |
| DataDome                      | Bot protection     | 2     |
| Dropzone                      | JS library         | 2     |
| Dynatrace                     | Monitoring         | 2     |
| Element Plus                  | Component library  | 2     |
| Elevar                        | Ads & tags         | 2     |
| Ezoic                         | Ads & tags         | 2     |
| FullStory                     | Analytics          | 2     |
| G2                            | Ads & tags         | 2     |
| GoDaddy                       | Hosting platform   | 2     |
| Gorgias                       | Customer support   | 2     |
| Intelligems                   | A/B testing        | 2     |
| Joomla                        | CMS                | 2     |
| js-sha256                     | JS library         | 2     |
| Mediavine                     | Ads & tags         | 2     |
| MobX                          | JS library         | 2     |
| Mouseflow                     | Analytics          | 2     |
| Mustache.js                   | JS library         | 2     |
| Naver Analytics               | Analytics          | 2     |
| Okendo                        | Reviews            | 2     |
| OptinMonster                  | Forms & scheduling | 2     |
| Pinterest Widgets             | UI widget          | 2     |
| Quantcast                     | Analytics          | 2     |
| Raptive                       | Ads & tags         | 2     |
| Revive Adserver               | Ads & tags         | 2     |
| Roxot                         | Ads & tags         | 2     |
| Sanity                        | CMS                | 2     |
| ScrollMagic                   | JS library         | 2     |
| Slate                         | Analytics          | 2     |
| SmartNews Ads                 | Ads & tags         | 2     |
| Smartsupp                     | Customer support   | 2     |
| Statsig                       | A/B testing        | 2     |
| SvelteKit                     | App framework      | 2     |
| Tabler Icons                  | Icon set           | 2     |
| Tawk.to                       | Customer support   | 2     |
| Tippy.js                      | JS library         | 2     |
| Tolstoy                       | Video player       | 2     |
| TrafficStars                  | Ads & tags         | 2     |
| Turbo                         | UI framework       | 2     |
| UAParser.js                   | JS library         | 2     |
| Umbraco                       | CMS                | 2     |
| Video.js                      | Video player       | 2     |
| Visually                      | A/B testing        | 2     |
| Wix                           | Website builder    | 2     |
| Yotpo                         | Reviews            | 2     |
| Zipkin                        | Monitoring         | 2     |
| Zoho SalesIQ                  | Customer support   | 2     |
| 6sense                        | Analytics          | 1     |
| A8.net                        | Ads & tags         | 1     |
| Ad Lightning                  | Ads & tags         | 1     |
| Ada                           | Customer support   | 1     |
| Adjust                        | Analytics          | 1     |
| ADMAN                         | Ads & tags         | 1     |
| Admiral                       | Ads & tags         | 1     |
| Adscore                       | Ads & tags         | 1     |
| Akamai mPulse                 | Monitoring         | 1     |
| Algolia Insights              | Analytics          | 1     |
| AMP                           | App framework      | 1     |
| Angie                         | Web server         | 1     |
| Apache ECharts                | JS library         | 1     |
| AppLovin                      | Ads & tags         | 1     |
| Assertive Yield               | Ads & tags         | 1     |
| Audigent                      | Ads & tags         | 1     |
| AudioEye                      | Accessibility      | 1     |
| Awesomplete                   | UI widget          | 1     |
| Bitmovin                      | Video player       | 1     |
| Bizible                       | Analytics          | 1     |
| Braze                         | Email & push       | 1     |
| browser-update.org            | JS library         | 1     |
| Chakra UI                     | Component library  | 1     |
| Chatwoot                      | Customer support   | 1     |
| Choices.js                    | JS library         | 1     |
| Clickagy                      | Ads & tags         | 1     |
| cmdk                          | UI widget          | 1     |
| CNZZ                          | Analytics          | 1     |
| CodeMirror                    | Code editor        | 1     |
| Confiant                      | Ads & tags         | 1     |
| Craft CMS                     | CMS                | 1     |
| daisyUI                       | Component library  | 1     |
| Digiteka                      | Video player       | 1     |
| Doofinder                     | Search engine      | 1     |
| DoubleVerify                  | Ads & tags         | 1     |
| Dynamic Yield                 | A/B testing        | 1     |
| Ecwid                         | E-commerce         | 1     |
| ElasticPress                  | WordPress plugin   | 1     |
| Elfsight                      | UI widget          | 1     |
| Embedly                       | UI widget          | 1     |
| Factors.ai                    | Analytics          | 1     |
| FLUX                          | Ads & tags         | 1     |
| focus-visible                 | JS library         | 1     |
| Forter                        | Bot protection     | 1     |
| Gemius                        | Analytics          | 1     |
| Genesys Cloud                 | Customer support   | 1     |
| GitHub Pages                  | Hosting platform   | 1     |
| Global-e                      | E-commerce         | 1     |
| glomex                        | Video player       | 1     |
| Google Reader Revenue Manager | Paywall            | 1     |
| HeroUI                        | Component library  | 1     |
| hls.js                        | JS library         | 1     |
| htmx                          | UI framework       | 1     |
| Hugo                          | Site generator     | 1     |
| HUMAN                         | Bot protection     | 1     |
| Iconify                       | Icon set           | 1     |
| Iconoir                       | Icon set           | 1     |
| iframe-resizer                | JS library         | 1     |
| impact.com                    | Ads & tags         | 1     |
| Inertia.js                    | App framework      | 1     |
| intl-tel-input                | UI widget          | 1     |
| iSpot.tv                      | Ads & tags         | 1     |
| Jotform                       | Forms & scheduling | 1     |
| js-base64                     | JS library         | 1     |
| JSON3                         | JS library         | 1     |
| Keycloak                      | Authentication     | 1     |
| KickFire                      | Ads & tags         | 1     |
| Kilkaya                       | Analytics          | 1     |
| Kit                           | Email & push       | 1     |
| Klevu                         | Search engine      | 1     |
| LaunchDarkly                  | A/B testing        | 1     |
| Loox                          | Reviews            | 1     |
| Mantine                       | Component library  | 1     |
| Marked                        | JS library         | 1     |
| Marketo                       | Analytics          | 1     |
| Marketo Forms                 | Forms & scheduling | 1     |
| MathJax                       | JS library         | 1     |
| Mediascope                    | Analytics          | 1     |
| MediaWiki                     | CMS                | 1     |
| Medietall                     | Analytics          | 1     |
| MGID                          | Ads & tags         | 1     |
| Mixpanel                      | Analytics          | 1     |
| MNTN                          | Ads & tags         | 1     |
| Monotype Fonts                | Font service       | 1     |
| Mux                           | Video player       | 1     |
| Oktopost                      | Analytics          | 1     |
| optAd360                      | Ads & tags         | 1     |
| Osano                         | Cookie consent     | 1     |
| Paddle                        | Payments           | 1     |
| Panda CSS                     | CSS-in-JS          | 1     |
| Pantheon                      | Hosting platform   | 1     |
| Pardot                        | Analytics          | 1     |
| PartnerStack                  | Ads & tags         | 1     |
| Partytown                     | JS library         | 1     |
| Piano Analytics               | Analytics          | 1     |
| Platform.sh                   | Hosting platform   | 1     |
| Podscribe                     | Ads & tags         | 1     |
| Postscript                    | Email & push       | 1     |
| Prism                         | JS library         | 1     |
| Prismic                       | CMS                | 1     |
| ProfitWell                    | Analytics          | 1     |
| Pubstack                      | Ads & tags         | 1     |
| PubSubJS                      | JS library         | 1     |
| Punycode.js                   | JS library         | 1     |
| Pusher                        | Backend            | 1     |
| Qualtrics                     | Forms & scheduling | 1     |
| Radix Icons                   | Icon set           | 1     |
| Railway                       | Hosting platform   | 1     |
| Raygun                        | Monitoring         | 1     |
| Remix Icon                    | Icon set           | 1     |
| Render                        | Hosting platform   | 1     |
| Rollbar                       | Monitoring         | 1     |
| Rspack                        | Build tool         | 1     |
| Salesforce Personalization    | A/B testing        | 1     |
| SAP Customer Data Cloud       | Authentication     | 1     |
| Sign in with Apple            | Authentication     | 1     |
| Skimlinks                     | Ads & tags         | 1     |
| SoundCloud Widget             | UI widget          | 1     |
| Spotify Pixel                 | Ads & tags         | 1     |
| Statcounter                   | Analytics          | 1     |
| Sucuri                        | CDN                | 1     |
| Supabase                      | Backend            | 1     |
| SystemJS                      | JS library         | 1     |
| TanStack Query                | JS library         | 1     |
| Tengine                       | Web server         | 1     |
| Top.Mail.Ru                   | Analytics          | 1     |
| Typesense                     | Search engine      | 1     |
| UIkit                         | CSS framework      | 1     |
| Unified ID 2.0                | Ads & tags         | 1     |
| User Insight                  | Analytics          | 1     |
| Varioqub                      | A/B testing        | 1     |
| Viant                         | Ads & tags         | 1     |
| VK Open API                   | UI widget          | 1     |
| Vuetify                       | Component library  | 1     |
| webcomponents.js              | JS library         | 1     |
| Weglot                        | Translation        | 1     |
| Wistia                        | Video player       | 1     |
| WordPress Multisite           | CMS                | 1     |
| Yahoo ConnectID               | Ads & tags         | 1     |
| Zag.js                        | Component library  | 1     |

## Top sites

90 of 994 technologies show on none of them.

| Technology                        | Category           | Sites |
| --------------------------------- | ------------------ | ----- |
| Google Tag Manager                | Ads & tags         | 3469  |
| Google Analytics                  | Analytics          | 3119  |
| Cloudflare                        | Hosting platform   | 2718  |
| jQuery                            | JS library         | 2306  |
| core-js                           | JS library         | 2189  |
| Webpack                           | Build tool         | 1980  |
| React                             | UI framework       | 1952  |
| Google Fonts                      | Font service       | 1552  |
| Nginx                             | Web server         | 1043  |
| Facebook Pixel                    | Ads & tags         | 1037  |
| Tailwind                          | CSS framework      | 989   |
| Google Ads                        | Ads & tags         | 946   |
| Amazon Web Services               | Hosting platform   | 942   |
| Cloudflare Web Analytics          | Analytics          | 922   |
| Amazon CloudFront                 | CDN                | 908   |
| Font Awesome                      | Icon set           | 878   |
| Microsoft Advertising             | Ads & tags         | 829   |
| OneTrust                          | Cookie consent     | 817   |
| Next.js                           | App framework      | 810   |
| jsDelivr                          | CDN                | 752   |
| Swiper                            | UI widget          | 746   |
| WordPress                         | CMS                | 745   |
| Google Publisher Tag              | Ads & tags         | 707   |
| Bootstrap                         | CSS framework      | 680   |
| Sentry                            | Monitoring         | 655   |
| LinkedIn Insight Tag              | Ads & tags         | 602   |
| Microsoft Clarity                 | Analytics          | 555   |
| Cloudflare Turnstile              | Bot protection     | 551   |
| Preact                            | UI framework       | 546   |
| Day.js                            | JS library         | 487   |
| Vue                               | UI framework       | 450   |
| Akamai                            | CDN                | 447   |
| Next.js App Router                | App framework      | 445   |
| cdnjs                             | CDN                | 435   |
| jQuery UI                         | UI widget          | 418   |
| Vite                              | Build tool         | 413   |
| Funding Choices                   | Cookie consent     | 408   |
| Apache HTTP Server                | Web server         | 395   |
| Yoast SEO                         | WordPress plugin   | 374   |
| Lit                               | UI framework       | 373   |
| jQuery Migrate                    | JS library         | 368   |
| Campaign Manager 360              | Ads & tags         | 355   |
| Reddit Pixel                      | Ads & tags         | 353   |
| Criteo                            | Ads & tags         | 348   |
| Radix UI                          | Component library  | 348   |
| RxJS                              | JS library         | 345   |
| Slick                             | UI widget          | 337   |
| Prebid.js                         | Ads & tags         | 333   |
| reCAPTCHA                         | Bot protection     | 331   |
| Amazon Ads                        | Ads & tags         | 327   |
| Google AdSense                    | Ads & tags         | 319   |
| TikTok Pixel                      | Ads & tags         | 318   |
| Turbopack                         | Build tool         | 318   |
| GSAP                              | JS library         | 316   |
| X Pixel                           | Ads & tags         | 306   |
| Sign in with Google               | Authentication     | 297   |
| ID5                               | Ads & tags         | 291   |
| HubSpot Analytics                 | Analytics          | 282   |
| Fastly                            | CDN                | 279   |
| Adobe Analytics                   | Analytics          | 271   |
| Adobe Launch                      | Ads & tags         | 270   |
| RTB House                         | Ads & tags         | 267   |
| YouTube                           | Video player       | 266   |
| Envoy                             | Web server         | 261   |
| Google Hosted Libraries           | CDN                | 259   |
| Lodash                            | JS library         | 257   |
| LazySizes                         | JS library         | 252   |
| Zod                               | JS library         | 251   |
| Comscore                          | Analytics          | 245   |
| Lotame                            | Ads & tags         | 244   |
| Google Cloud                      | Hosting platform   | 243   |
| Yandex Metrica                    | Analytics          | 236   |
| OpenAI Ads                        | Ads & tags         | 226   |
| Modernizr                         | JS library         | 216   |
| Goober                            | CSS-in-JS          | 213   |
| Drupal                            | CMS                | 210   |
| Adobe Fonts                       | Font service       | 208   |
| styled-components                 | CSS-in-JS          | 207   |
| Emotion                           | CSS-in-JS          | 205   |
| js-cookie                         | JS library         | 204   |
| Datadog                           | Monitoring         | 203   |
| OpenX                             | Ads & tags         | 203   |
| unpkg                             | CDN                | 195   |
| Motion                            | JS library         | 191   |
| React Router                      | App framework      | 190   |
| HubSpot Forms                     | Forms & scheduling | 185   |
| Hotjar                            | Analytics          | 182   |
| Adobe Experience Manager          | CMS                | 178   |
| Vercel                            | Hosting platform   | 175   |
| Popper                            | JS library         | 174   |
| Marketo                           | Analytics          | 171   |
| Matomo                            | Analytics          | 169   |
| Tealium                           | Ads & tags         | 164   |
| web-vitals                        | JS library         | 160   |
| New Relic                         | Monitoring         | 155   |
| HubSpot Cookie Banner             | Cookie consent     | 154   |
| PHP                               | Language           | 154   |
| Amplitude                         | Analytics          | 153   |
| The Trade Desk                    | Ads & tags         | 153   |
| FancyBox                          | UI widget          | 147   |
| Lucide                            | Icon set           | 147   |
| Amazon S3                         | Hosting platform   | 145   |
| LiveIntent                        | Ads & tags         | 144   |
| Twemoji                           | JS library         | 144   |
| Rspack                            | Build tool         | 142   |
| Svelte                            | UI framework       | 141   |
| Boomerang                         | Monitoring         | 138   |
| Parcel                            | Build tool         | 138   |
| Chartbeat                         | Analytics          | 136   |
| Owl Carousel                      | UI widget          | 136   |
| Nuxt                              | App framework      | 129   |
| Rolldown                          | Build tool         | 129   |
| Varnish                           | Web server         | 129   |
| VWO                               | A/B testing        | 126   |
| LiveRamp                          | Ads & tags         | 125   |
| Didomi                            | Cookie consent     | 123   |
| Facebook SDK for JavaScript       | UI widget          | 123   |
| Yahoo ConnectID                   | Ads & tags         | 123   |
| Splide                            | UI widget          | 122   |
| Contentsquare                     | Analytics          | 121   |
| ZoomInfo                          | Analytics          | 121   |
| HubSpot Ads                       | Ads & tags         | 118   |
| Underscore.js                     | JS library         | 118   |
| Video.js                          | Video player       | 116   |
| DOMPurify                         | JS library         | 115   |
| Webflow                           | Website builder    | 115   |
| Cookiebot                         | Cookie consent     | 112   |
| Pinterest Tag                     | Ads & tags         | 112   |
| Marfeel                           | Analytics          | 111   |
| Base UI                           | Component library  | 110   |
| DataDome                          | Bot protection     | 110   |
| Qualified                         | Customer support   | 110   |
| Snowplow                          | Analytics          | 109   |
| Moment.js                         | JS library         | 108   |
| Taboola                           | Ads & tags         | 107   |
| Snap Pixel                        | Ads & tags         | 105   |
| Cxense                            | Analytics          | 102   |
| OpenResty                         | Web server         | 102   |
| Select2                           | UI widget          | 100   |
| Astro                             | App framework      | 98    |
| detectIncognito                   | JS library         | 98    |
| Epsilon                           | Ads & tags         | 98    |
| Cloudflare Rocket Loader          | JS library         | 93    |
| Akamai mPulse                     | Monitoring         | 90    |
| Alpine.js                         | UI framework       | 90    |
| Optable                           | Ads & tags         | 90    |
| PubMatic                          | Ads & tags         | 90    |
| StackAdapt                        | Ads & tags         | 90    |
| G2                                | Ads & tags         | 89    |
| Blockthrough                      | Ads & tags         | 88    |
| Parse.ly                          | Analytics          | 88    |
| Plausible                         | Analytics          | 87    |
| TrustArc                          | Cookie consent     | 87    |
| Waypoints                         | JS library         | 87    |
| Animate.css                       | CSS framework      | 86    |
| ExoClick                          | Ads & tags         | 86    |
| Qualtrics                         | Forms & scheduling | 86    |
| Contentful                        | CMS                | 85    |
| PostHog                           | Analytics          | 83    |
| Angular                           | UI framework       | 82    |
| Google Interactive Media Ads      | Ads & tags         | 82    |
| vanilla-lazyload                  | JS library         | 82    |
| WP Engine                         | Hosting platform   | 82    |
| Yahoo! JAPAN Ads                  | Ads & tags         | 82    |
| CookieYes                         | Cookie consent     | 81    |
| 6sense                            | Analytics          | 80    |
| Hammer.js                         | JS library         | 80    |
| Optimizely                        | A/B testing        | 80    |
| Usercentrics                      | Cookie consent     | 80    |
| iframe-resizer                    | JS library         | 79    |
| Siteimprove Analytics             | Analytics          | 79    |
| Permutive                         | Ads & tags         | 78    |
| Adobe Target                      | A/B testing        | 77    |
| AOS                               | JS library         | 76    |
| Piano                             | Paywall            | 75    |
| Spotify Pixel                     | Ads & tags         | 73    |
| RequireJS                         | JS library         | 71    |
| Segment                           | Analytics          | 71    |
| Vimeo                             | Video player       | 71    |
| Wistia                            | Video player       | 71    |
| Express                           | Server framework   | 70    |
| Azure Front Door                  | CDN                | 68    |
| Rank Math                         | WordPress plugin   | 68    |
| React Aria                        | Component library  | 68    |
| Ruby on Rails                     | Server framework   | 68    |
| WPML                              | WordPress plugin   | 68    |
| Osano                             | Cookie consent     | 67    |
| Prism                             | JS library         | 67    |
| Elementor                         | WordPress plugin   | 65    |
| Xandr                             | Ads & tags         | 65    |
| Audigent                          | Ads & tags         | 64    |
| LiveInternet                      | Analytics          | 64    |
| MobX                              | JS library         | 64    |
| Netlify                           | Hosting platform   | 64    |
| Crazy Egg                         | Analytics          | 63    |
| focus-visible                     | JS library         | 63    |
| Imperva                           | CDN                | 63    |
| shadcn/ui                         | Component library  | 63    |
| Gemius                            | Analytics          | 62    |
| JW Player                         | Video player       | 62    |
| CryptoJS                          | JS library         | 61    |
| js-xss                            | JS library         | 61    |
| Quantcast                         | Analytics          | 61    |
| AEM Operational Telemetry         | Monitoring         | 60    |
| LiteSpeed                         | Web server         | 60    |
| Marketo Forms                     | Forms & scheduling | 60    |
| WP Rocket                         | WordPress plugin   | 60    |
| AppsFlyer                         | Analytics          | 59    |
| Material Icons                    | Icon set           | 59    |
| Pantheon                          | Hosting platform   | 59    |
| Confiant                          | Ads & tags         | 58    |
| Contact Form 7                    | WordPress plugin   | 58    |
| Magnite                           | Ads & tags         | 58    |
| Demandbase                        | Analytics          | 57    |
| Intercom                          | Customer support   | 57    |
| Ketch                             | Cookie consent     | 57    |
| Piano Analytics                   | Analytics          | 56    |
| Sailthru                          | Email & push       | 56    |
| JSON3                             | JS library         | 55    |
| MUI                               | Component library  | 55    |
| Statsig                           | A/B testing        | 55    |
| Yahoo Ads                         | Ads & tags         | 55    |
| Backbone.js                       | UI framework       | 54    |
| WordPress Multisite               | CMS                | 54    |
| Yandex Advertising Network        | Ads & tags         | 54    |
| Ahrefs Web Analytics              | Analytics          | 53    |
| Apollo Client                     | JS library         | 53    |
| ASP.NET                           | Server framework   | 53    |
| HubSpot Chat                      | Customer support   | 53    |
| Lottie                            | JS library         | 53    |
| Picturefill                       | JS library         | 53    |
| Top.Mail.Ru                       | Analytics          | 53    |
| Admiral                           | Ads & tags         | 52    |
| OneSignal                         | Email & push       | 52    |
| Tippy.js                          | JS library         | 52    |
| Adjust                            | Analytics          | 51    |
| Bootstrap Icons                   | Icon set           | 51    |
| Flickity                          | UI widget          | 51    |
| Dynatrace                         | Monitoring         | 50    |
| Echobox                           | Analytics          | 50    |
| Google Reader Revenue Manager     | Paywall            | 50    |
| 33Across                          | Ads & tags         | 49    |
| Fontsource                        | Font service       | 49    |
| HUMAN                             | Bot protection     | 49    |
| hls.js                            | JS library         | 48    |
| Programmable Search Engine        | Search engine      | 48    |
| AddToAny                          | UI widget          | 47    |
| Brandmetrics                      | Ads & tags         | 47    |
| DoubleVerify                      | Ads & tags         | 47    |
| Firebase                          | Backend            | 47    |
| InMobi Choice                     | Cookie consent     | 47    |
| Trustpilot                        | Reviews            | 47    |
| Adobe Experience Platform Web SDK | Analytics          | 46    |
| Axios                             | JS library         | 45    |
| Stripe                            | Payments           | 45    |
| TrafficStars                      | Ads & tags         | 45    |
| X for Websites                    | UI widget          | 45    |
| Flatpickr                         | JS library         | 44    |
| Consentmanager                    | Cookie consent     | 43    |
| Digital Analytics Program         | Analytics          | 43    |
| Foundation                        | CSS framework      | 43    |
| Nielsen                           | Analytics          | 43    |
| Sourcepoint                       | Cookie consent     | 43    |
| SpeedCurve                        | Monitoring         | 43    |
| DataTables                        | UI widget          | 42    |
| Isotope                           | UI widget          | 42    |
| Transcend                         | Cookie consent     | 42    |
| Headless UI                       | Component library  | 41    |
| Sanity                            | CMS                | 41    |
| Algolia Insights                  | Analytics          | 40    |
| Bizible                           | Analytics          | 40    |
| MNTN                              | Ads & tags         | 40    |
| Quora Pixel                       | Ads & tags         | 40    |
| Stimulus                          | UI framework       | 40    |
| DDoS-Guard                        | CDN                | 39    |
| Heroicons                         | Icon set           | 39    |
| Integral Ad Science               | Ads & tags         | 39    |
| Mustache.js                       | JS library         | 39    |
| Novatiq                           | Ads & tags         | 39    |
| Sign in with Apple                | Authentication     | 39    |
| sprintf.js                        | JS library         | 39    |
| Stencil                           | UI framework       | 39    |
| Innovid                           | Ads & tags         | 38    |
| Pardot                            | Analytics          | 38    |
| PhotoSwipe                        | UI widget          | 38    |
| Teads                             | Ads & tags         | 38    |
| Three.js                          | JS library         | 38    |
| Braze                             | Email & push       | 37    |
| Ensighten                         | Ads & tags         | 37    |
| HubSpot CMS                       | CMS                | 37    |
| QRCode.js                         | JS library         | 37    |
| Vercel Analytics                  | Analytics          | 37    |
| AB Tasty                          | A/B testing        | 36    |
| Baidu Tongji                      | Analytics          | 36    |
| Heap                              | Analytics          | 36    |
| Quantum Metric                    | Analytics          | 36    |
| Salesforce Personalization        | A/B testing        | 36    |
| Tengine                           | Web server         | 36    |
| Vercel Speed Insights             | Monitoring         | 36    |
| Bombora                           | Ads & tags         | 35    |
| Lozad.js                          | JS library         | 35    |
| Pubstack                          | Ads & tags         | 35    |
| WordPress VIP                     | Hosting platform   | 35    |
| AdRoll                            | Ads & tags         | 34    |
| Application Insights              | Monitoring         | 34    |
| Arc XP                            | CMS                | 34    |
| FullStory                         | Analytics          | 34    |
| Hugo                              | Site generator     | 34    |
| Intimate Merger                   | Ads & tags         | 34    |
| mParticle                         | Analytics          | 34    |
| UserWay                           | Accessibility      | 34    |
| IIS                               | Web server         | 33    |
| Masonry                           | UI widget          | 33    |
| True Anthem                       | Analytics          | 33    |
| Gatsby                            | App framework      | 32    |
| Google Maps                       | Maps               | 32    |
| Grafana Faro                      | Monitoring         | 32    |
| Intellimize                       | A/B testing        | 32    |
| iubenda                           | Cookie consent     | 32    |
| LaunchDarkly                      | A/B testing        | 32    |
| Plesk                             | Hosting platform   | 32    |
| Zendesk                           | Customer support   | 32    |
| FingerprintJS                     | Bot protection     | 31    |
| Kameleoon                         | A/B testing        | 31    |
| Medallia                          | Forms & scheduling | 31    |
| Oracle Eloqua                     | Analytics          | 31    |
| RudderStack                       | Analytics          | 31    |
| Shopify                           | E-commerce         | 31    |
| UAParser.js                       | JS library         | 31    |
| AdSense for Search                | Ads & tags         | 30    |
| DotMetrics                        | Analytics          | 30    |
| Pushly                            | Email & push       | 30    |
| SvelteKit                         | App framework      | 30    |
| accessiBe                         | Accessibility      | 29    |
| Google API Client                 | JS library         | 29    |
| IMask                             | JS library         | 29    |
| Mixpanel                          | Analytics          | 29    |
| TechTarget                        | Ads & tags         | 29    |
| Vidyard                           | Video player       | 29    |
| Clay                              | Analytics          | 28    |
| Gravity Forms                     | WordPress plugin   | 28    |
| js-base64                         | JS library         | 28    |
| loadCSS                           | JS library         | 28    |
| MediaElement.js                   | Video player       | 28    |
| Podscribe                         | Ads & tags         | 28    |
| Clearbit                          | Analytics          | 27    |
| PartnerStack                      | Ads & tags         | 27    |
| Revive Adserver                   | Ads & tags         | 27    |
| Adagio                            | Ads & tags         | 26    |
| Apollo.io                         | Analytics          | 26    |
| Branch                            | Analytics          | 26    |
| Capterra                          | Ads & tags         | 26    |
| cmdk                              | UI widget          | 26    |
| Convert                           | A/B testing        | 26    |
| LINE Tag                          | Ads & tags         | 26    |
| Micromodal.js                     | JS library         | 26    |
| Salesloft                         | Analytics          | 26    |
| Slate                             | Analytics          | 26    |
| StyleX                            | CSS-in-JS          | 26    |
| Turbo                             | UI framework       | 26    |
| AngularJS                         | UI framework       | 25    |
| Auth.js                           | Authentication     | 25    |
| Cloudinary                        | CDN                | 25    |
| FileSaver.js                      | JS library         | 25    |
| Framer                            | Website builder    | 25    |
| Solid                             | UI framework       | 25    |
| Vector                            | Analytics          | 25    |
| Algolia                           | Search engine      | 24    |
| BrightEdge                        | Analytics          | 24    |
| Bunny CDN                         | CDN                | 24    |
| Cloudflare Zaraz                  | Ads & tags         | 24    |
| GeoEdge                           | Ads & tags         | 24    |
| GfK                               | Analytics          | 24    |
| KaTeX                             | JS library         | 24    |
| Leaflet                           | Maps               | 24    |
| Lenis                             | JS library         | 24    |
| Material Symbols                  | Icon set           | 24    |
| Mousetrap                         | JS library         | 24    |
| Polyfill.io                       | JS library         | 24    |
| PubSubJS                          | JS library         | 24    |
| Skimlinks                         | Ads & tags         | 24    |
| imgix                             | CDN                | 23    |
| Leadfeeder                        | Analytics          | 23    |
| Nano Stores                       | JS library         | 23    |
| TYPO3                             | CMS                | 23    |
| Adnami                            | Ads & tags         | 22    |
| Commanders Act                    | Ads & tags         | 22    |
| impact.com                        | Ads & tags         | 22    |
| WPBakery                          | WordPress plugin   | 22    |
| Ant Design                        | Component library  | 21    |
| Caddy                             | Web server         | 21    |
| Jotai                             | JS library         | 21    |
| Magellan AI                       | Ads & tags         | 21    |
| Wunderkind                        | Email & push       | 21    |
| Autosize                          | JS library         | 20    |
| Brightcove                        | Video player       | 20    |
| Curation Media                    | Ads & tags         | 20    |
| GTranslate                        | Translation        | 20    |
| htmx                              | UI framework       | 20    |
| Instagram Embed                   | UI widget          | 20    |
| js-sha256                         | JS library         | 20    |
| Ad Lightning                      | Ads & tags         | 19    |
| Algolia DocSearch                 | Search engine      | 19    |
| Assertive Yield                   | Ads & tags         | 19    |
| intl-tel-input                    | UI widget          | 19    |
| Ionicons                          | Icon set           | 19    |
| Klaviyo                           | Email & push       | 19    |
| MathJax                           | JS library         | 19    |
| Mouseflow                         | Analytics          | 19    |
| SweetAlert2                       | JS library         | 19    |
| AudioEye                          | Accessibility      | 18    |
| Awin                              | Ads & tags         | 18    |
| DataGrail                         | Cookie consent     | 18    |
| Element Plus                      | Component library  | 18    |
| Heroku                            | Hosting platform   | 18    |
| LiveChat                          | Customer support   | 18    |
| ScrollMagic                       | JS library         | 18    |
| tvScientific                      | Ads & tags         | 18    |
| AgeVerif                          | Authentication     | 17    |
| Chakra UI                         | Component library  | 17    |
| Dreamdata                         | Analytics          | 17    |
| Iconify                           | Icon set           | 17    |
| Kong                              | Web server         | 17    |
| Pingdom RUM                       | Monitoring         | 17    |
| SAP Customer Data Cloud           | Authentication     | 17    |
| Zipkin                            | Monitoring         | 17    |
| Adcash                            | Ads & tags         | 16    |
| Angular Material                  | Component library  | 16    |
| Bugsnag                           | Monitoring         | 16    |
| Chili Piper                       | Forms & scheduling | 16    |
| Cookie-Script                     | Cookie consent     | 16    |
| EqualWeb                          | Accessibility      | 16    |
| ES Module Shims                   | JS library         | 16    |
| FLUX                              | Ads & tags         | 16    |
| Freestar                          | Ads & tags         | 16    |
| ip-api                            | Backend            | 16    |
| Kilkaya                           | Analytics          | 16    |
| Nativo                            | Ads & tags         | 16    |
| Piwik PRO                         | Analytics          | 16    |
| Punycode.js                       | JS library         | 16    |
| Queryly                           | Search engine      | 16    |
| Rokt                              | Ads & tags         | 16    |
| ShareThis                         | UI widget          | 16    |
| Umami                             | Analytics          | 16    |
| Weglot                            | Translation        | 16    |
| All in One SEO                    | WordPress plugin   | 15    |
| Apache Traffic Server             | Web server         | 15    |
| Boomtrain                         | Email & push       | 15    |
| Builder.io                        | CMS                | 15    |
| Bulma                             | CSS framework      | 15    |
| Common Room                       | Analytics          | 15    |
| Complianz                         | Cookie consent     | 15    |
| Cookie Control                    | Cookie consent     | 15    |
| Coveo                             | Search engine      | 15    |
| Digioh                            | Forms & scheduling | 15    |
| fluct                             | Ads & tags         | 15    |
| HockeyStack                       | Analytics          | 15    |
| Mediascope                        | Analytics          | 15    |
| Naver Analytics                   | Analytics          | 15    |
| Phosphor Icons                    | Icon set           | 15    |
| Prismic                           | CMS                | 15    |
| Survicate                         | Forms & scheduling | 15    |
| SystemJS                          | JS library         | 15    |
| Termly                            | Cookie consent     | 15    |
| Treasure Data                     | Analytics          | 15    |
| VK Open API                       | UI widget          | 15    |
| Wix                               | Website builder    | 15    |
| Anonymised                        | Ads & tags         | 14    |
| Attentive                         | Email & push       | 14    |
| Chart.js                          | JS library         | 14    |
| Contentstack                      | CMS                | 14    |
| ElasticPress                      | WordPress plugin   | 14    |
| ES6-Promise                       | JS library         | 14    |
| Glide.js                          | UI widget          | 14    |
| hCaptcha                          | Bot protection     | 14    |
| Howler.js                         | JS library         | 14    |
| Insider                           | A/B testing        | 14    |
| Kasada                            | Bot protection     | 14    |
| Kinsta                            | Hosting platform   | 14    |
| Lightbox                          | UI widget          | 14    |
| mmenu.js                          | UI widget          | 14    |
| Monotype Fonts                    | Font service       | 14    |
| Plyr                              | Video player       | 14    |
| Rakuten Advertising               | Ads & tags         | 14    |
| SmartNews Ads                     | Ads & tags         | 14    |
| Sparteo                           | Ads & tags         | 14    |
| TanStack Router                   | JS library         | 14    |
| Unified ID 2.0                    | Ads & tags         | 14    |
| whos.amung.us                     | Analytics          | 14    |
| YUI                               | JS library         | 14    |
| Anime.js                          | JS library         | 13    |
| Decibel                           | Analytics          | 13    |
| Dub                               | Analytics          | 13    |
| Elastic APM                       | Monitoring         | 13    |
| Firework                          | Video player       | 13    |
| Forter                            | Bot protection     | 13    |
| Laravel                           | Server framework   | 13    |
| LivePerson                        | Customer support   | 13    |
| Livewire                          | Server framework   | 13    |
| Maze                              | Analytics          | 13    |
| Outbrain                          | Ads & tags         | 13    |
| Raptive                           | Ads & tags         | 13    |
| Shop Pay                          | Payments           | 13    |
| Viafoura                          | Comments           | 13    |
| webcomponents.js                  | JS library         | 13    |
| BlueConic                         | Analytics          | 12    |
| Browsi                            | Ads & tags         | 12    |
| Bunny Fonts                       | Font service       | 12    |
| ClickCease                        | Bot protection     | 12    |
| Google Code Prettify              | JS library         | 12    |
| GrowthBook                        | A/B testing        | 12    |
| iSpot.tv                          | Ads & tags         | 12    |
| JuicyAds                          | Ads & tags         | 12    |
| Mapp Intelligence                 | Analytics          | 12    |
| MicroAd                           | Ads & tags         | 12    |
| Oktopost                          | Analytics          | 12    |
| Playwire                          | Ads & tags         | 12    |
| Rollbar                           | Monitoring         | 12    |
| Salesforce Commerce Cloud         | E-commerce         | 12    |
| Smartocto                         | Analytics          | 12    |
| Statcounter                       | Analytics          | 12    |
| Tabler Icons                      | Icon set           | 12    |
| TanStack Start                    | App framework      | 12    |
| Tencent EdgeOne                   | CDN                | 12    |
| VLibras                           | Accessibility      | 12    |
| Angie                             | Web server         | 11    |
| Capacitor                         | App framework      | 11    |
| Catchpoint                        | Monitoring         | 11    |
| CleverTap                         | Analytics          | 11    |
| Clickagy                          | Ads & tags         | 11    |
| Dropzone                          | JS library         | 11    |
| Fathom                            | Analytics          | 11    |
| Floating UI                       | JS library         | 11    |
| Geniee                            | Ads & tags         | 11    |
| Invoca                            | Analytics          | 11    |
| IO Technologies                   | Analytics          | 11    |
| jsrsasign                         | JS library         | 11    |
| Mailchimp                         | Email & push       | 11    |
| MapLibre GL                       | Maps               | 11    |
| Marked                            | JS library         | 11    |
| Metadata.io                       | Ads & tags         | 11    |
| OptinMonster                      | Forms & scheduling | 11    |
| Silktide                          | Analytics          | 11    |
| Sirdata                           | Cookie consent     | 11    |
| Trackonomics                      | Ads & tags         | 11    |
| AdForge                           | Ads & tags         | 10    |
| Adform                            | Ads & tags         | 10    |
| AdOcean                           | Ads & tags         | 10    |
| Ads Ninja                         | Ads & tags         | 10    |
| Adscore                           | Ads & tags         | 10    |
| Apple Pay                         | Payments           | 10    |
| Captify                           | Ads & tags         | 10    |
| CookieHub                         | Cookie consent     | 10    |
| DataLife Engine                   | CMS                | 10    |
| Divi                              | WordPress plugin   | 10    |
| Fundraise Up                      | Payments           | 10    |
| Genesys Cloud                     | Customer support   | 10    |
| GitHub Pages                      | Hosting platform   | 10    |
| GLightbox                         | UI widget          | 10    |
| hotkeys-js                        | JS library         | 10    |
| Influ2                            | Ads & tags         | 10    |
| Intentsify                        | Analytics          | 10    |
| Joomla                            | CMS                | 10    |
| JSEncrypt                         | JS library         | 10    |
| pako                              | JS library         | 10    |
| Panda CSS                         | CSS-in-JS          | 10    |
| Payload                           | CMS                | 10    |
| PayPal                            | Payments           | 10    |
| Platform.sh                       | Hosting platform   | 10    |
| ProfitWell                        | Analytics          | 10    |
| Sift                              | Bot protection     | 10    |
| Skai                              | Ads & tags         | 10    |
| Sophi                             | Paywall            | 10    |
| Statuspage                        | Monitoring         | 10    |
| TanStack Query                    | JS library         | 10    |
| UnoCSS                            | CSS framework      | 10    |
| Varioqub                          | A/B testing        | 10    |
| Aditude                           | Ads & tags         | 9     |
| AdRiver                           | Ads & tags         | 9     |
| AppLovin                          | Ads & tags         | 9     |
| Bazaarvoice                       | Reviews            | 9     |
| Brightspot                        | CMS                | 9     |
| CaliberMind                       | Analytics          | 9     |
| Cludo                             | Search engine      | 9     |
| D3.js                             | JS library         | 9     |
| Dynamic Yield                     | A/B testing        | 9     |
| InsurAds                          | Ads & tags         | 9     |
| Kestrel                           | Web server         | 9     |
| Knotch                            | Analytics          | 9     |
| Membrana Media                    | Ads & tags         | 9     |
| Mux                               | Video player       | 9     |
| Nextdoor Ads                      | Ads & tags         | 9     |
| PathFactory                       | Analytics          | 9     |
| Pusher                            | Backend            | 9     |
| Radix Icons                       | Icon set           | 9     |
| Remix Icon                        | Icon set           | 9     |
| Simpli.fi                         | Ads & tags         | 9     |
| Slider Revolution                 | WordPress plugin   | 9     |
| Smaato                            | Ads & tags         | 9     |
| Stay22                            | Ads & tags         | 9     |
| Storylane                         | Product tours      | 9     |
| Unify                             | Analytics          | 9     |
| User Insight                      | Analytics          | 9     |
| Viant                             | Ads & tags         | 9     |
| Vibe                              | Ads & tags         | 9     |
| ADMAN                             | Ads & tags         | 8     |
| AdOpt                             | Cookie consent     | 8     |
| AdRecover                         | Ads & tags         | 8     |
| AppDynamics                       | Monitoring         | 8     |
| Awesomplete                       | UI widget          | 8     |
| browser-update.org                | JS library         | 8     |
| CDNFonts                          | Font service       | 8     |
| CNZZ                              | Analytics          | 8     |
| Coralogix                         | Monitoring         | 8     |
| Disqus                            | Comments           | 8     |
| Equativ                           | Ads & tags         | 8     |
| Factors.ai                        | Analytics          | 8     |
| i-mobile                          | Ads & tags         | 8     |
| Inertia.js                        | App framework      | 8     |
| ipapi                             | Backend            | 8     |
| Jentis                            | Analytics          | 8     |
| JsBarcode                         | JS library         | 8     |
| JSZip                             | JS library         | 8     |
| Klaro                             | Cookie consent     | 8     |
| OnClickA                          | Ads & tags         | 8     |
| Primis                            | Ads & tags         | 8     |
| Storyblok                         | CMS                | 8     |
| Tapad                             | Ads & tags         | 8     |
| Tiny Slider                       | UI widget          | 8     |
| Unleash                           | A/B testing        | 8     |
| Veritonic                         | Ads & tags         | 8     |
| Vuetify                           | Component library  | 8     |
| Wemass                            | Ads & tags         | 8     |
| XRegExp                           | JS library         | 8     |
| Ada                               | Customer support   | 7     |
| Admicro                           | Ads & tags         | 7     |
| Axeptio                           | Cookie consent     | 7     |
| Bitmovin                          | Video player       | 7     |
| Calendly                          | Forms & scheduling | 7     |
| Dailymotion                       | Video player       | 7     |
| DatoCMS                           | CMS                | 7     |
| Elfsight                          | UI widget          | 7     |
| Embla Carousel                    | UI widget          | 7     |
| Freshchat                         | Customer support   | 7     |
| Gladly                            | Customer support   | 7     |
| GoDaddy                           | Hosting platform   | 7     |
| HProfits                          | Ads & tags         | 7     |
| Instant.page                      | JS library         | 7     |
| Jetboost                          | UI widget          | 7     |
| KickFire                          | Ads & tags         | 7     |
| Medietall                         | Analytics          | 7     |
| MGID                              | Ads & tags         | 7     |
| noUiSlider                        | UI widget          | 7     |
| Performax                         | Ads & tags         | 7     |
| ProseMirror                       | Code editor        | 7     |
| Publift                           | Ads & tags         | 7     |
| Rambler Top-100                   | Analytics          | 7     |
| Request Metrics                   | Monitoring         | 7     |
| Securiti                          | Cookie consent     | 7     |
| Shiki                             | JS library         | 7     |
| SortableJS                        | JS library         | 7     |
| Speed Kit                         | CDN                | 7     |
| Tilda                             | Website builder    | 7     |
| TradingView Widgets               | UI widget          | 7     |
| TrafficJunky                      | Ads & tags         | 7     |
| Usabilla                          | Forms & scheduling | 7     |
| UsableNet                         | Accessibility      | 7     |
| Viously                           | Ads & tags         | 7     |
| Zoho PageSense                    | A/B testing        | 7     |
| BuySellAds                        | Ads & tags         | 6     |
| Carbon                            | Component library  | 6     |
| Constructor                       | Search engine      | 6     |
| daisyUI                           | Component library  | 6     |
| Digiteka                          | Video player       | 6     |
| Embedly                           | UI widget          | 6     |
| European Unified ID               | Ads & tags         | 6     |
| Evolok                            | Paywall            | 6     |
| GDPR Cookie Compliance            | Cookie consent     | 6     |
| GeoJS                             | Backend            | 6     |
| Help Scout                        | Customer support   | 6     |
| Judge.me                          | Reviews            | 6     |
| Kakao SDK for JavaScript          | UI widget          | 6     |
| Keen-Slider                       | UI widget          | 6     |
| Knockout.js                       | UI framework       | 6     |
| lightGallery                      | UI widget          | 6     |
| Media Chrome                      | Video player       | 6     |
| MediaWiki                         | CMS                | 6     |
| Mile                              | Ads & tags         | 6     |
| Onetag                            | Ads & tags         | 6     |
| Pendo                             | Analytics          | 6     |
| React Three Fiber                 | JS library         | 6     |
| Roxot                             | Ads & tags         | 6     |
| SearchWP                          | WordPress plugin   | 6     |
| Squarespace                       | Website builder    | 6     |
| StorifyMe                         | UI widget          | 6     |
| Tiptap                            | Code editor        | 6     |
| Typesense                         | Search engine      | 6     |
| WooCommerce                       | E-commerce         | 6     |
| Yjs                               | JS library         | 6     |
| Zoho SalesIQ                      | Customer support   | 6     |
| A8.net                            | Ads & tags         | 5     |
| AdPushup                          | Ads & tags         | 5     |
| AMP                               | App framework      | 5     |
| Better Auth                       | Authentication     | 5     |
| Clerk                             | Authentication     | 5     |
| Clicky                            | Analytics          | 5     |
| Cloudflare Stream                 | Video player       | 5     |
| Connexity                         | Ads & tags         | 5     |
| CookieFirst                       | Cookie consent     | 5     |
| dash.js                           | Video player       | 5     |
| etracker                          | Analytics          | 5     |
| FullContact                       | Ads & tags         | 5     |
| Klaviyo Reviews                   | Reviews            | 5     |
| Kobalte                           | Component library  | 5     |
| Localize                          | Translation        | 5     |
| LogRocket                         | Analytics          | 5     |
| Microsoft Entra ID                | Authentication     | 5     |
| Monetate                          | A/B testing        | 5     |
| Navattic                          | Product tours      | 5     |
| Pocus                             | Analytics          | 5     |
| Project Agora                     | Ads & tags         | 5     |
| RB2B                              | Analytics          | 5     |
| Remix                             | App framework      | 5     |
| Snigel                            | Ads & tags         | 5     |
| Sucuri                            | CDN                | 5     |
| TrackJS                           | Monitoring         | 5     |
| UIkit                             | CSS framework      | 5     |
| Venmo                             | Payments           | 5     |
| Wysistat                          | Analytics          | 5     |
| Yotpo                             | Reviews            | 5     |
| Zag.js                            | Component library  | 5     |
| Zephr                             | Paywall            | 5     |
| AddSearch                         | Search engine      | 4     |
| AdFit                             | Ads & tags         | 4     |
| Adnuntius                         | Ads & tags         | 4     |
| Aniview                           | Ads & tags         | 4     |
| Auth0                             | Authentication     | 4     |
| Better Stack                      | Monitoring         | 4     |
| Bloomreach                        | Analytics          | 4     |
| Bloomreach Discovery              | Search engine      | 4     |
| Brevo                             | Email & push       | 4     |
| Chatbase                          | Customer support   | 4     |
| Clickio                           | Ads & tags         | 4     |
| EX.CO                             | Ads & tags         | 4     |
| FirstPromoter                     | Ads & tags         | 4     |
| Flowbite                          | Component library  | 4     |
| Greenhouse                        | Hiring             | 4     |
| Hugeicons                         | Icon set           | 4     |
| Jetpack                           | WordPress plugin   | 4     |
| Kaltura                           | Video player       | 4     |
| Keycloak                          | Authentication     | 4     |
| Klarna                            | Payments           | 4     |
| Macromill                         | Analytics          | 4     |
| MARS FLAG                         | Search engine      | 4     |
| Miso                              | Search engine      | 4     |
| Northbeam                         | Analytics          | 4     |
| OptiMonk                          | Forms & scheduling | 4     |
| Pagefind                          | Search engine      | 4     |
| Partytown                         | JS library         | 4     |
| Quintype                          | CMS                | 4     |
| Reka UI                           | Component library  | 4     |
| SearchGov                         | Search engine      | 4     |
| SoundCloud Widget                 | UI widget          | 4     |
| Tally                             | Forms & scheduling | 4     |
| Tawk.to                           | Customer support   | 4     |
| Warmly                            | Analytics          | 4     |
| Ace                               | Code editor        | 3     |
| Affirm                            | Payments           | 3     |
| Apache ECharts                    | JS library         | 3     |
| Appcues                           | Product tours      | 3     |
| beehiiv                           | Email & push       | 3     |
| Caast                             | Video player       | 3     |
| Chargebee                         | Payments           | 3     |
| Choices.js                        | JS library         | 3     |
| CodeMirror                        | Code editor        | 3     |
| Concert                           | Ads & tags         | 3     |
| Cookie Compliance                 | Cookie consent     | 3     |
| Cookie Information                | Cookie consent     | 3     |
| Crisp                             | Customer support   | 3     |
| Curator                           | UI widget          | 3     |
| Flockler                          | UI widget          | 3     |
| glomex                            | Video player       | 3     |
| Infogram                          | UI widget          | 3     |
| Intelligems                       | A/B testing        | 3     |
| Kapa.ai                           | Customer support   | 3     |
| Lucky Orange                      | Analytics          | 3     |
| Magento                           | E-commerce         | 3     |
| Nitro                             | Ads & tags         | 3     |
| Okta                              | Authentication     | 3     |
| OpenWeb                           | Comments           | 3     |
| optAd360                          | Ads & tags         | 3     |
| Paddle                            | Payments           | 3     |
| Petite-Vue                        | UI framework       | 3     |
| PrimeNG                           | Component library  | 3     |
| Quasar                            | Component library  | 3     |
| Read the Docs                     | Hosting platform   | 3     |
| Recharts                          | JS library         | 3     |
| Sassy Social Share                | WordPress plugin   | 3     |
| SearchStax                        | Search engine      | 3     |
| Silverstripe                      | CMS                | 3     |
| Simple Analytics                  | Analytics          | 3     |
| Smash Balloon                     | WordPress plugin   | 3     |
| Sonner                            | UI widget          | 3     |
| Supabase                          | Backend            | 3     |
| SuperNext                         | Video player       | 3     |
| Telegram Widgets                  | UI widget          | 3     |
| tRPC                              | JS library         | 3     |
| Typeform                          | Forms & scheduling | 3     |
| UserReport                        | Analytics          | 3     |
| Vike                              | App framework      | 3     |
| Wisepops                          | Forms & scheduling | 3     |
| Yieldlove                         | Ads & tags         | 3     |
| Adhese                            | Ads & tags         | 2     |
| Adyen                             | Payments           | 2     |
| Afterpay                          | Payments           | 2     |
| Altmetric                         | UI widget          | 2     |
| Apple Podcasts Embed              | UI widget          | 2     |
| Ashby                             | Hiring             | 2     |
| Bunny Stream                      | Video player       | 2     |
| Chatwoot                          | Customer support   | 2     |
| Discord Widget                    | UI widget          | 2     |
| Docusaurus                        | Site generator     | 2     |
| Elm                               | App framework      | 2     |
| Ezoic                             | Ads & tags         | 2     |
| Flagsmith                         | A/B testing        | 2     |
| Flourish                          | UI widget          | 2     |
| Fly.io                            | Hosting platform   | 2     |
| Ghost                             | CMS                | 2     |
| HeroUI                            | Component library  | 2     |
| Hydrogen                          | App framework      | 2     |
| Iconoir                           | Icon set           | 2     |
| Ivory Search                      | WordPress plugin   | 2     |
| Jekyll                            | Site generator     | 2     |
| JivoChat                          | Customer support   | 2     |
| Jotform                           | Forms & scheduling | 2     |
| Juicer                            | UI widget          | 2     |
| Lexical                           | Code editor        | 2     |
| MailerLite                        | Email & push       | 2     |
| Mantine                           | Component library  | 2     |
| Mediavine                         | Ads & tags         | 2     |
| Meilisearch                       | Search engine      | 2     |
| Naive UI                          | Component library  | 2     |
| Pinterest Widgets                 | UI widget          | 2     |
| Polymer                           | JS library         | 2     |
| Poool                             | Paywall            | 2     |
| PrimeVue                          | Component library  | 2     |
| Railway                           | Hosting platform   | 2     |
| Recharge                          | Payments           | 2     |
| Render                            | Hosting platform   | 2     |
| Shaka Player                      | Video player       | 2     |
| ShopMy                            | Ads & tags         | 2     |
| Spreaker                          | UI widget          | 2     |
| Statamic                          | CMS                | 2     |
| Tailwind Plus                     | Component library  | 2     |
| Tidio                             | Customer support   | 2     |
| Tolstoy Comments                  | Comments           | 2     |
| Transifex                         | Translation        | 2     |
| Userflow                          | Product tours      | 2     |
| Vaul                              | UI widget          | 2     |
| visx                              | JS library         | 2     |
| VitePress                         | Site generator     | 2     |
| Airbrake                          | Monitoring         | 1     |
| Basin                             | Forms & scheduling | 1     |
| Braintree                         | Payments           | 1     |
| Coral                             | Comments           | 1     |
| Craft CMS                         | CMS                | 1     |
| Crowdin                           | Translation        | 1     |
| Drift                             | Customer support   | 1     |
| Eleventy                          | Site generator     | 1     |
| Eventbrite                        | Forms & scheduling | 1     |
| Fontshare                         | Font service       | 1     |
| Formspree                         | Forms & scheduling | 1     |
| Global-e                          | E-commerce         | 1     |
| HERE Maps                         | Maps               | 1     |
| Honeybadger                       | Monitoring         | 1     |
| Hostinger                         | Hosting platform   | 1     |
| KeyCDN                            | CDN                | 1     |
| Loox                              | Reviews            | 1     |
| Lovable                           | AI builder         | 1     |
| Mapbox                            | Maps               | 1     |
| Mintlify                          | Website builder    | 1     |
| Mithril                           | UI framework       | 1     |
| Olark                             | Customer support   | 1     |
| Open Props                        | CSS framework      | 1     |
| OpenReplay                        | Monitoring         | 1     |
| Orama                             | Search engine      | 1     |
| Pico CSS                          | CSS framework      | 1     |
| Pirsch                            | Analytics          | 1     |
| Preline                           | Component library  | 1     |
| PrimeReact                        | Component library  | 1     |
| Privy                             | Authentication     | 1     |
| Qwik                              | App framework      | 1     |
| Raygun                            | Monitoring         | 1     |
| Razorpay                          | Payments           | 1     |
| Sphinx                            | Site generator     | 1     |
| StackBlitz                        | Code editor        | 1     |
| Strapi                            | CMS                | 1     |
| Stytch                            | Authentication     | 1     |
| Tom Select                        | UI widget          | 1     |
| UI SDK                            | Component library  | 1     |
| Umbraco                           | CMS                | 1     |
| WalkMe                            | Product tours      | 1     |
| Web Awesome                       | Component library  | 1     |
| Yotpo Loyalty                     | E-commerce         | 1     |
