# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), judged against verdicts checked by hand in [`verdicts.json`](verdicts.json), by the rules in [`DEFINITIONS.md`](DEFINITIONS.md). Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted. How the sites were picked, and the hand audit, are in [`SITES.md`](SITES.md).

Run on 2026-12-25, Prisharp 1.6.0 against Wappalyzer 6.12.16. Each site was opened twice, once refusing its cookie banner and once accepting it.

- **Cookies refused:** 192 of 192 sites opened. A banner's button was seen on 36 of them, and the "refuse" button clicked on 21. The search for a banner was given up on after 15 seconds on 5.
- **Cookies accepted:** 190 of 192 sites opened. A banner's button was seen on 32 of them, and the "accept" button clicked on 29. The search for a banner was given up on after 15 seconds on 2.

## Test set and holdout

### Test set: 116 sites

| Run                          | Precision | Recall | Right | Wrong | Missed | Versions right     | Versions unchecked | Unverified |
| ---------------------------- | --------- | ------ | ----- | ----- | ------ | ------------------ | ------------------ | ---------- |
| Prisharp, cookies refused    | 98.3%     | 92.7%  | 1754  | 31    | 139    | 97.2% (313 of 322) | 65                 | 59         |
| Wappalyzer, cookies refused  | 94.1%     | 73.0%  | 1381  | 86    | 512    | 94.6% (229 of 242) | 183                | 322        |
| Prisharp, cookies accepted   | 98.0%     | 92.5%  | 1758  | 36    | 142    | 97.2% (313 of 322) | 63                 | 61         |
| Wappalyzer, cookies accepted | 93.8%     | 71.4%  | 1356  | 89    | 544    | 94.5% (224 of 237) | 165                | 325        |

### Holdout: 76 sites

| Run                          | Precision | Recall | Right | Wrong | Missed | Versions right     | Versions unchecked | Unverified |
| ---------------------------- | --------- | ------ | ----- | ----- | ------ | ------------------ | ------------------ | ---------- |
| Prisharp, cookies refused    | 98.1%     | 95.1%  | 1177  | 23    | 61     | 97.1% (232 of 239) | 36                 | 35         |
| Wappalyzer, cookies refused  | 94.8%     | 75.8%  | 938   | 51    | 300    | 94.2% (179 of 190) | 130                | 274        |
| Prisharp, cookies accepted   | 98.1%     | 95.4%  | 1190  | 23    | 58     | 97.9% (235 of 240) | 38                 | 34         |
| Wappalyzer, cookies accepted | 95.1%     | 76.3%  | 952   | 49    | 296    | 95.3% (182 of 191) | 133                | 283        |

- **Precision:** right ÷ (right + wrong).
- **Recall:** right ÷ everything confirmed present: what at least one tool found, and on the 15 audited sites, what the audit saw that neither found.
- **Right:** found, and confirmed present.
- **Wrong:** found, and confirmed absent: a false positive.
- **Missed:** confirmed present, and not found: a false negative.
- **Versions right:** reported versions that match the one the page shows, of those checked.
- **Unverified:** found, with no verdict that has evidence yet. Left out of every score.

## By group

### Cookies refused

| Group                                                      | Set     | Sites | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall | Unverified |
| ---------------------------------------------------------- | ------- | ----- | ------------------ | --------------- | -------------------- | ----------------- | ---------- |
| Well-known sites, picked by hand                           | test    | 40    | 99.4%              | 98.6%           | 94.5%                | 71.7%             | 77         |
| Small WordPress sites                                      | test    | 11    | 99.3%              | 86.1%           | 95.5%                | 75.9%             | 89         |
| Small WordPress sites                                      | holdout | 11    | 98.3%              | 93.0%           | 95.8%                | 86.0%             | 56         |
| Shopify and WooCommerce stores                             | test    | 11    | 95.1%              | 86.9%           | 89.3%                | 71.7%             | 70         |
| Shopify and WooCommerce stores                             | holdout | 11    | 97.9%              | 93.1%           | 93.1%                | 77.2%             | 84         |
| B2B software marketing sites                               | test    | 11    | 98.8%              | 94.0%           | 95.3%                | 72.2%             | 40         |
| B2B software marketing sites                               | holdout | 11    | 96.7%              | 94.9%           | 95.9%                | 75.9%             | 73         |
| News and media                                             | test    | 11    | 98.1%              | 89.9%           | 93.0%                | 74.3%             | 51         |
| News and media                                             | holdout | 11    | 99.1%              | 97.5%           | 95.1%                | 73.1%             | 47         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | test    | 10    | 99.1%              | 91.5%           | 97.8%                | 76.9%             | 17         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | holdout | 10    | 99.0%              | 95.2%           | 94.7%                | 68.6%             | 15         |
| Small-business sites made with website builders            | test    | 11    | 95.1%              | 89.0%           | 95.0%                | 69.7%             | 25         |
| Small-business sites made with website builders            | holdout | 11    | 97.4%              | 95.0%           | 96.9%                | 79.0%             | 24         |
| Developer and documentation sites                          | test    | 11    | 98.8%              | 90.4%           | 97.3%                | 75.5%             | 12         |
| Developer and documentation sites                          | holdout | 11    | 98.4%              | 97.7%           | 92.3%                | 65.6%             | 10         |

### Cookies accepted

| Group                                                      | Set     | Sites | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall | Unverified |
| ---------------------------------------------------------- | ------- | ----- | ------------------ | --------------- | -------------------- | ----------------- | ---------- |
| Well-known sites, picked by hand                           | test    | 40    | 99.2%              | 98.6%           | 94.0%                | 69.6%             | 76         |
| Small WordPress sites                                      | test    | 11    | 98.7%              | 87.3%           | 95.5%                | 73.4%             | 88         |
| Small WordPress sites                                      | holdout | 11    | 98.3%              | 93.5%           | 96.4%                | 87.0%             | 56         |
| Shopify and WooCommerce stores                             | test    | 11    | 94.7%              | 86.2%           | 89.2%                | 73.3%             | 72         |
| Shopify and WooCommerce stores                             | holdout | 11    | 97.2%              | 94.2%           | 92.5%                | 75.8%             | 82         |
| B2B software marketing sites                               | test    | 11    | 98.6%              | 94.7%           | 95.0%                | 66.5%             | 39         |
| B2B software marketing sites                               | holdout | 11    | 97.0%              | 95.0%           | 95.8%                | 76.2%             | 83         |
| News and media                                             | test    | 11    | 98.2%              | 90.2%           | 93.6%                | 74.9%             | 54         |
| News and media                                             | holdout | 11    | 99.5%              | 97.7%           | 95.7%                | 69.7%             | 43         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | test    | 10    | 99.1%              | 91.5%           | 97.8%                | 77.8%             | 18         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | holdout | 10    | 100.0%             | 94.7%           | 97.6%                | 71.1%             | 18         |
| Small-business sites made with website builders            | test    | 11    | 93.8%              | 83.3%           | 93.5%                | 66.7%             | 25         |
| Small-business sites made with website builders            | holdout | 11    | 97.5%              | 95.9%           | 97.0%                | 80.2%             | 25         |
| Developer and documentation sites                          | test    | 11    | 97.9%              | 92.2%           | 96.1%                | 72.5%             | 14         |
| Developer and documentation sites                          | holdout | 11    | 98.1%              | 97.2%           | 92.0%                | 74.1%             | 10         |

## By category, cookies refused

| Category           | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall |
| ------------------ | ------------------ | --------------- | -------------------- | ----------------- |
| A/B testing        | 100.0%             | 96.7%           | 100.0%               | 86.7%             |
| Accessibility      | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Ads & tags         | 93.8%              | 97.3%           | 89.2%                | 70.8%             |
| Analytics          | 96.1%              | 97.0%           | 93.7%                | 79.9%             |
| App framework      | 100.0%             | 100.0%          | 100.0%               | 68.6%             |
| Authentication     | 100.0%             | 100.0%          | 90.9%                | 66.7%             |
| Backend            | 100.0%             | 83.3%           | 100.0%               | 66.7%             |
| Bot protection     | 100.0%             | 96.9%           | 82.9%                | 90.6%             |
| Build tool         | 100.0%             | 97.6%           | 100.0%               | 29.9%             |
| CDN                | 100.0%             | 98.0%           | 97.6%                | 82.0%             |
| CMS                | 100.0%             | 95.5%           | 100.0%               | 80.6%             |
| Code editor        | –                  | 0.0%            | 0.0%                 | 0.0%              |
| Comments           | 100.0%             | 100.0%          | 100.0%               | 50.0%             |
| Component library  | 100.0%             | 100.0%          | 100.0%               | 62.5%             |
| Cookie consent     | 100.0%             | 93.9%           | 100.0%               | 78.0%             |
| CSS framework      | 100.0%             | 100.0%          | 98.3%                | 89.2%             |
| CSS-in-JS          | 100.0%             | 97.1%           | 100.0%               | 70.6%             |
| Customer support   | 100.0%             | 87.5%           | 100.0%               | 87.5%             |
| E-commerce         | 100.0%             | 90.3%           | 100.0%               | 90.3%             |
| Email & push       | 100.0%             | 84.0%           | 100.0%               | 96.0%             |
| Font service       | 98.4%              | 96.9%           | 91.8%                | 69.2%             |
| Forms & scheduling | 100.0%             | 100.0%          | 100.0%               | 23.5%             |
| Hiring             | 100.0%             | 50.0%           | 100.0%               | 50.0%             |
| Hosting platform   | 100.0%             | 92.6%           | 86.0%                | 82.8%             |
| Icon set           | 100.0%             | 89.7%           | 86.5%                | 82.1%             |
| JS library         | 100.0%             | 96.7%           | 99.6%                | 63.6%             |
| Language           | 100.0%             | 87.5%           | 100.0%               | 87.5%             |
| Maps               | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Monitoring         | 100.0%             | 97.4%           | 100.0%               | 84.6%             |
| Other              | –                  | 0.0%            | 82.1%                | 98.6%             |
| Payments           | 100.0%             | 100.0%          | 100.0%               | 82.2%             |
| Paywall            | 100.0%             | 85.7%           | 100.0%               | 28.6%             |
| Product tours      | 100.0%             | 100.0%          | –                    | 0.0%              |
| Reviews            | 100.0%             | 86.4%           | 100.0%               | 59.1%             |
| Search engine      | 100.0%             | 84.0%           | 100.0%               | 48.0%             |
| Server framework   | 100.0%             | 100.0%          | 100.0%               | 60.0%             |
| Site generator     | 100.0%             | 100.0%          | 100.0%               | 70.0%             |
| Translation        | 100.0%             | 100.0%          | 100.0%               | 66.7%             |
| UI framework       | 100.0%             | 94.9%           | 100.0%               | 82.4%             |
| UI widget          | 100.0%             | 92.9%           | 100.0%               | 88.4%             |
| Video player       | 100.0%             | 93.3%           | 88.5%                | 76.7%             |
| Web server         | 100.0%             | 100.0%          | 93.5%                | 89.6%             |
| Website builder    | 100.0%             | 91.7%           | 100.0%               | 95.8%             |
| WordPress plugin   | 100.0%             | 82.1%           | 100.0%               | 89.6%             |

## Prisharp, cookies refused: false positives

- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, comfrt.com, wellbeinn.com, eufylife.com, ridgewaysprayers.co.uk, smartadserver.com, suumo.jp, psychprep.com)
- Google Fonts (wired.com)
- Google Tag Manager (udoym.edu.do, halledelamachine.fr, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, andhrajyothy.com, military.com, thehackernews.com, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, saharaai.com, perl.com, dev.to, gitbook.io)
- HubSpot Analytics (livechatenterprise.com, foursquare.com)
- LinkedIn Insight Tag (eufylife.com, infura.io)
- Microsoft Advertising (sangoma.net, wyze.com, vapestore.co.uk, eufylife.com, plesk.com, livescience.com, foreignaffairs.com, biprecherche.com, tradedoubler.com)
- TikTok Pixel (eufylife.com, infura.io)
- X Pixel (eufylife.com, infura.io)

## Prisharp, cookies refused: false negatives

- 1C-Bitrix (itmexpo.ru)
- 6sense (dsiglobal.com)
- Adobe Experience Platform Identity Service (f5.com, esri.com, cbsnews.com)
- AdRoll CMP System (plesk.com)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- AgeChecked (vapestore.co.uk)
- Algolia (paycomonline.net, cloudinary.com)
- Alpine.js (august.com)
- Amazon S3 (webflow.com)
- Amazon Web Services (nike.com, webflow.com, onesignal.com, browserstack.com, abplive.com, sphinx-doc.org, alchemy.com)
- AngularJS (lovable.dev, fireplacejunction.com, wiki.gg, leetcode.com)
- Appstle Loyalty (vapestore.co.uk)
- ArcGIS API for JavaScript (esri.com)
- Astra (medgenome.com)
- Attentive (allbirds.com)
- Axeptio (guedelon.fr)
- BigDataCloud IP Geolocation (pushd.com)
- Black Crow (comfrt.com)
- Blocksy (niotekint.com, plesk.com)
- Blocksy Companion (niotekint.com)
- BlokID (comfrt.com)
- Breeze (inmaricopa.com)
- Bricks (dirxion.com)
- Buttonizer (marinerschurch.org)
- Ceros (f5.com)
- Cloudflare (zoominfo.com)
- Cloudflare Web Analytics (inmaricopa.com, wiki.gg)
- Contact Form 7 (agrarmonitor.de, pratico-pratiques.com, personalelectrictransport.co.uk)
- Contentful (snapkit.com)
- Cookie Control (vapestore.co.uk, pushd.com, nishinippon.co.jp)
- core-js (guedelon.fr, sponichi.co.jp)
- Coveo (f5.com)
- Cxense (morgenpost.de)
- D.Engage (saya.pk)
- DocsBot (value-domain.com)
- Dreamdata (f5.com, onesignal.com)
- Elementor Pro (inmaricopa.com)
- ElementsKit (inmaricopa.com)
- Extend (august.com)
- Facebook Pixel (tourdesuisse.ch, irishtimes.com)
- Fastly (docs.rs)
- Firebase (nishinippon.co.jp)
- FlyingPress (sistemas24h.com)
- Font Awesome (fecanbaloncesto.com, sphinx-doc.org)
- Formidable Forms (inmaricopa.com)
- Foursixty (ivycityco.com)
- FreakOut (suumo.jp)
- Freshworks CRM (linkplay.com)
- Google Ads (ridgewaysprayers.co.uk)
- Google AdSense (cbsnews.com, wiki.gg)
- Google Analytics (20min.ch, wiki.gg)
- Google Cloud (snapkit.com, google.dev)
- Google Fonts (guedelon.fr, inmaricopa.com)
- Google for WooCommerce (ridgewaysprayers.co.uk)
- Google Hosted Libraries (inmaricopa.com)
- Google Tag Manager (guedelon.fr)
- Google Tag Manager for WordPress (sistemas24h.com)
- Google Translate (value-domain.com)
- GSAP (guedelon.fr, wiki.gg)
- Hello Bar (macworld.com)
- Hello Elementor (ucu.ac.ug, fecanbaloncesto.com, inmaricopa.com)
- Highlight.js (xero.com, onesignal.com)
- INFOnline (kurier.at)
- Intercom (cbsnews.com)
- intl-tel-input (inmaricopa.com)
- ipdata (onesignal.com)
- ipify (algolianet.com)
- IPinfo (ipinfo.io)
- Izooto (abplive.com)
- JavaScript Infovis Toolkit (alchemy.com)
- jQuery (vapestore.co.uk, hinatalife.com, ridgewaysprayers.co.uk, abplive.com)
- jQuery CDN (abplive.com, sponichi.co.jp)
- jQuery Migrate (halledelamachine.fr, ridgewaysprayers.co.uk)
- Lever (cloudinary.com)
- Linkedin Insight Tag (sangoma.net, netbird.io)
- LiteSpeed Cache (lecrazyhorseparis.com)
- Loggly (newatlas.com)
- Lucide (vite.dev)
- Masonry (udoym.edu.do, agrarmonitor.de, saya.pk, hinatalife.com, persistentcasting.com)
- Microsoft Advertising (poshhaus.com)
- MonsterInsights (ucu.ac.ug)
- Nativo (eepurl.com)
- Naver Analytics (saharaai.com)
- NoFraud (ivycityco.com)
- Ometria (vapestore.co.uk)
- OverlayScrollbars (poshhaus.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- PHP (guedelon.fr)
- Phusion Passenger (pushd.com, uni-hamburg.de)
- Piano (elle.com, kurier.at)
- Pinterest Tag (poshhaus.com)
- Plyr (uni-hamburg.de)
- Podscribe (paycomonline.net)
- Podsights (eepurl.com)
- Post Views Counter (inmaricopa.com)
- Prebid.js (military.com, abplive.com)
- Pushly (elle.com, countryliving.com)
- React (guedelon.fr, wiki.gg)
- reCAPTCHA (foreignaffairs.com)
- Recart (comfrt.com)
- Riskified (august.com, therabody.eu)
- Rive (redis.io)
- Sandpack (react.dev)
- Schema App (xero.com)
- Seal Subscriptions (vapestore.co.uk)
- Sensors Data (eufylife.com)
- Sentry (united-domains.de, wiki.gg)
- SharpSpring (marinerschurch.org)
- Simple Icons (vite.dev)
- Site Kit (medgenome.com, lecrazyhorseparis.com, biprecherche.com)
- Slick (ridgewaysprayers.co.uk)
- Slider Revolution (guedelon.fr)
- Smart Ad Server (nintendo-town.fr)
- Squarespace (youradchoices.ca)
- Squarespace Commerce (digimedia.com, podscribe.com, linkplay.com)
- Statsig (august.com)
- Storyblok (morgenpost.de)
- styled-components (guedelon.fr)
- Taboola (macworld.com)
- Tagalys (vapestore.co.uk)
- Tapcart (ivycityco.com)
- The Events Calendar (saultstemarie.com, inmaricopa.com)
- Translate WordPress (ucu.ac.ug)
- Trustpilot (vapestore.co.uk, ivycityco.com)
- Ubuntu (uni-hamburg.de, docs.rs)
- UpSellit (august.com)
- Varify (vee-collective.com, chip.de)
- VideoAmp (paycomonline.net)
- VK Pixel (itmexpo.ru)
- VueUse (vite.dev)
- Wair (comfrt.com)
- Webpack (guedelon.fr, inmaricopa.com, wiki.gg)
- WhatsApp Business Chat (diecutsmart.com, ladesk.com)
- Wix (wiki.gg)
- WooCommerce (personalelectrictransport.co.uk)
- WordPress (guedelon.fr)
- WP Engine (marinerschurch.org)
- WPML (guedelon.fr)
- YouTube (guedelon.fr)
- Zod (wiki.gg)
- Zucks (kamigame.jp)

## Wappalyzer, cookies refused: false positives

- Adform (pensador.com)
- AdRoll CMP System (esri.com, cloudinary.com)
- Ahrefs Web Analytics (v0.app, redis.io, plesk.com, browserstack.com)
- Amazon Ads (eufylife.com)
- Amazon ALB (theverge.com)
- Amazon S3 (kyliecosmetics.com, agrarmonitor.de, comfrt.com, pushd.com, august.com)
- Amazon Web Services (kyliecosmetics.com, theverge.com, agrarmonitor.de, wyze.com, comfrt.com, vapestore.co.uk, crashgate.jp, august.com, therabody.eu, hinatalife.com, ivycityco.com, livechatenterprise.com, eepurl.com, elle.com, inmaricopa.com, mux.com)
- Amazon Webstore (nike.com, therabody.eu, eepurl.com)
- ArcSpan (military.com)
- Azure Edge Network (ivycityco.com)
- Bidmatic (pratico-pratiques.com)
- Bootstrap (biprecherche.com)
- Bunny CDN (august.com)
- Campaign Manager 360 (andhrajyothy.com)
- Connexity (105.net)
- CUE (bbc.com)
- Fastly (crashgate.jp)
- Font Awesome (bbc.com, ivycityco.com, algolianet.com, livescience.com, foreignaffairs.com)
- Fourthwall (bbc.com)
- GitHub Pages (github.com)
- Google Ads (mailgun.net)
- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, nintendo-town.fr, comfrt.com, wellbeinn.com, eufylife.com, smartadserver.com, psychprep.com, mailgun.net)
- Google Fonts (vite.dev, agrarmonitor.de, lecrazyhorseparis.com, sbs.com.au)
- Google Tag Manager (tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, wyze.com, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, andhrajyothy.com, military.com, mariefrance.fr, thehackernews.com, united-domains.de, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, saharaai.com, perl.com, dev.to, gitbook.io, mailgun.net)
- HubSpot Analytics (livechatenterprise.com, foursquare.com)
- ID5 (comfrt.com, eufylife.com)
- Integral Ad Science (bbc.com)
- Kaltura (bbc.com, irishtimes.com, morgenpost.de)
- LazySizes (kyliecosmetics.com)
- Leafly (nextjs.org)
- Linkedin Insight Tag (blog.cloudflare.com, macworld.com, snapkit.com, mailgun.net)
- LiteSpeed (nintendo-town.fr, lecrazyhorseparis.com)
- Microsoft Advertising (eufylife.com)
- Monaco Editor (supabase.com, clerk.com)
- Naver Analytics (posthog.com)
- Nginx (irishtimes.com)
- reCAPTCHA (elle.com, newatlas.com, countryliving.com, sbs.com.au, abplive.com, kamigame.jp)
- SHE Media (theverge.com)
- Sign in with Google (wired.com)
- StackPath (ridgewaysprayers.co.uk)
- SWC (wired.com)
- Taboola (bbc.com, eufylife.com, cbsnews.com, time.com, abplive.com, sponichi.co.jp)
- TikTok Pixel (saya.pk, wellbeinn.com, hinatalife.com, infura.io)
- Yahoo Ads (suumo.jp)

## Wappalyzer, cookies refused: false negatives

- AdForge (military.com)
- Adobe Analytics (f5.com)
- Adobe Fonts (pushd.com, adobe.io)
- Adobe Target (xero.com)
- AdPushup (abplive.com)
- Ads Ninja (military.com)
- AdSense for Search (20min.ch)
- Adtraction (vapestore.co.uk)
- AEM Operational Telemetry (esri.com)
- AgeChecked (vapestore.co.uk)
- Ahrefs Web Analytics (ghost.org, value-domain.com)
- Airbrake (pushd.com)
- Algolia (docs.astro.build, vite.dev, vuejs.org, paycomonline.net, videojs.com, mux.com)
- Algolia DocSearch (docs.astro.build, vite.dev, vuejs.org, videojs.com, mux.com)
- Algolia Insights (gymshark.com, kyliecosmetics.com, comfrt.com, paycomonline.net, algolianet.com)
- Amazon CloudFront (figma.com, gymshark.com, 105.net, nishinippon.co.jp)
- Amazon S3 (xero.com)
- Amazon Web Services (figma.com, gymshark.com)
- Amplitude (notion.com, allbirds.com, ipinfo.io)
- Animate.css (agrarmonitor.de, persistentcasting.com)
- Apollo Client (zoominfo.com, nishinippon.co.jp, snapkit.com)
- AppLovin (comfrt.com, pushd.com)
- Appstle Loyalty (vapestore.co.uk)
- Audigent (theverge.com, pensador.com)
- Auth0 (chip.de)
- Axeptio (guedelon.fr)
- Base UI (notion.com, supabase.com, resend.com, bolt.new, v0.app, sangoma.net)
- Bizible (f5.com, onesignal.com)
- Blockthrough (theverge.com, elle.com, countryliving.com, military.com, time.com)
- Bombora (theverge.com)
- Bootstrap (medgenome.com, virtualmin.com, postgresql.org)
- BrightEdge (eepurl.com)
- Bunny CDN (personalelectrictransport.co.uk)
- Calendly (sangoma.net)
- Campaign Manager 360 (nike.com, f5.com, suumo.jp)
- Capterra (ladesk.com, ipinfo.io)
- Captify (livescience.com)
- Clay (webflow.com, trimble.com, alchemy.com)
- Clearbit (webflow.com)
- Cloudflare (linear.app, notion.com, allbirds.com, bolt.new, hinatalife.com, livescience.com, gitbook.io, epicgames.dev, alchemy.com)
- Cloudflare Web Analytics (sistemas24h.com, inmaricopa.com, wiki.gg)
- cmdk (supabase.com, resend.com, v0.app, alchemy.com)
- Common Room (webflow.com)
- Comscore (cbsnews.com)
- Connexity (eufylife.com)
- Contentful (github.com, gymshark.com, trimble.com, zoominfo.com)
- Contentsquare (xero.com, mux.com)
- CookieHub (tradedoubler.com)
- Coral (theverge.com)
- core-js (bolt.new, guedelon.fr, eufylife.com, onesignal.com, shopee.tw)
- Criteo (eufylife.com)
- Day.js (figma.com, posthog.com, theguardian.com, wyze.com, diecutsmart.com, hinatalife.com, eufylife.com, redis.io, f5.com, xero.com, trimble.com, sbs.com.au, time.com, livescience.com, 20min.ch, mos.ru, vedomosti.ru)
- detectIncognito (github.com, diecutsmart.com, ivycityco.com, mariefrance.fr)
- DocsBot (value-domain.com)
- DOMPurify (v0.app, medgenome.com, agrarmonitor.de, f5.com, zoominfo.com, mos.ru, adobe.io)
- DotMetrics (wired.com, livescience.com)
- Dreamdata (zoominfo.com)
- Dub (clerk.com, ghost.org, framer.com)
- Dynatrace (esri.com)
- Echobox (20min.ch)
- Elevar (vee-collective.com, ivycityco.com)
- Emotion (macworld.com)
- Ensighten (elle.com, countryliving.com)
- Envoy (f5.com, spotify.dev)
- Epsilon (theverge.com, time.com, purepeople.com, pensador.com)
- Equativ (nintendo-town.fr)
- European Unified ID (livescience.com)
- Express (vedomosti.ru)
- Facebook Pixel (plesk.com, onesignal.com)
- Fastly (theverge.com, bbc.com, time.com, livescience.com, adobe.io)
- Firebase (abplive.com)
- Flatpickr (ucu.ac.ug, plesk.com, inmaricopa.com)
- fluct (kamigame.jp)
- focus-visible (ikea.com, dev.to)
- Font Awesome (ridgewaysprayers.co.uk, snapkit.com)
- Formidable Forms (inmaricopa.com)
- Forter (ivycityco.com)
- Fred (developer.mozilla.org)
- Fumadocs (nextjs.org)
- G2 (paycomonline.net, onesignal.com, algolianet.com, ipinfo.io)
- GeoEdge (macworld.com)
- GLightbox (diecutsmart.com)
- GoDaddy (biprecherche.com)
- Goober (bolt.new, medgenome.com, wellbeinn.com, pushd.com, august.com, vee-collective.com, ipinfo.io)
- Google Ads (notion.com, clerk.com, kyliecosmetics.com, nike.com, theverge.com, bbc.com, techcrunch.com, wired.com, bolt.new, webflow.com, openexo.com, dirxion.com, medgenome.com, agrarmonitor.de, comfrt.com, poshhaus.com, diecutsmart.com, crashgate.jp, wellbeinn.com, therabody.eu, ivycityco.com, eufylife.com, redis.io, paycomonline.net, plesk.com, f5.com, eepurl.com, onesignal.com, ladesk.com, aditude.io, trimble.com, algolianet.com, jagran.com, macworld.com, foreignaffairs.com, aylanetworks.com, tradedoubler.com, dsiglobal.com, ipinfo.io, mux.com, alchemy.com)
- Google AdSense (bbc.com, redis.io, military.com, mariefrance.fr, wiki.gg)
- Google Analytics (supabase.com, sistemas24h.com, personalelectrictransport.co.uk, biprecherche.com, wiki.gg)
- Google API Client (wired.com)
- Google Cloud (linear.app, ipinfo.io, spotify.dev)
- Google Fonts (vuejs.org, allbirds.com, kyliecosmetics.com, guedelon.fr, sangoma.net, saya.pk, pushd.com, vee-collective.com, sistemas24h.com, inmaricopa.com, jagran.com, mariefrance.fr, macworld.com, purepeople.com, pensador.com, adtec.ru, snapkit.com)
- Google Hosted Libraries (ivycityco.com, inmaricopa.com)
- Google Publisher Tag (inmaricopa.com, chip.de)
- Google Reader Revenue Manager (wired.com, andhrajyothy.com, military.com, livescience.com, pensador.com)
- Google Tag Manager (guedelon.fr, personalelectrictransport.co.uk)
- Google Translate (value-domain.com)
- Greenhouse (august.com)
- GSAP (guedelon.fr, wiki.gg)
- GTranslate (ucu.ac.ug)
- hCaptcha (foreignaffairs.com)
- Heroku (dev.to)
- hls.js (sbs.com.au, irishtimes.com)
- Hotjar (eufylife.com, plesk.com, infura.io)
- HubSpot Ads (openexo.com, dirxion.com, infura.io, aditude.io, podscribe.com, dsiglobal.com, ipinfo.io, gitbook.io)
- HubSpot Analytics (bolt.new)
- HubSpot Cookie Banner (bolt.new, openexo.com, dirxion.com, aditude.io, podscribe.com, saharaai.com, ipinfo.io, gitbook.io)
- HubSpot Forms (techcrunch.com, sangoma.net, openexo.com, medgenome.com, infura.io, foursquare.com, arcpublishing.com, podscribe.com, dsiglobal.com, saharaai.com, ipinfo.io)
- Iconify (vite.dev)
- iframe-resizer (techcrunch.com, uni-hamburg.de)
- IIS (adtec.ru)
- IMask (eufylife.com, inmaricopa.com, mos.ru, vedomosti.ru)
- InMobi Choice (anonymised.io)
- Innovid (algolianet.com)
- Instagram Embed (sangoma.net)
- InsurAds (pensador.com)
- Integral Ad Science (purepeople.com)
- Intercom (onesignal.com)
- Intimate Merger (sponichi.co.jp)
- intl-tel-input (inmaricopa.com)
- IO Technologies (macworld.com)
- ipapi (smartadserver.com)
- iSpot.tv (therabody.eu)
- Jotai (elle.com)
- jQuery (vapestore.co.uk)
- js-cookie (marinerschurch.org, agrarmonitor.de, sistemas24h.com, niotekint.com, personalelectrictransport.co.uk, persistentcasting.com, wasistwas.de, foreignaffairs.com)
- js-sha256 (shopee.tw)
- js-xss (ikea.com, vee-collective.com, mos.ru, ukrainealarm.com, aylanetworks.com, tradedoubler.com)
- jsDelivr (trimble.com, jagran.com, cbsnews.com)
- JSON3 (figma.com, wired.com, eufylife.com)
- jsrsasign (allbirds.com)
- Judge.me (eufylife.com)
- KaTeX (v0.app, mux.com)
- KickFire (macworld.com)
- Klaviyo Reviews (kyliecosmetics.com, wyze.com, wellbeinn.com, vee-collective.com, ivycityco.com)
- Leadfeeder (onesignal.com)
- LinkedIn Insight Tag (framer.com, plesk.com, onesignal.com, trimble.com)
- LiveInternet (vedomosti.ru)
- LiveRamp (theverge.com, elle.com, countryliving.com, time.com, purepeople.com, livescience.com)
- loadCSS (plesk.com)
- Lodash (nike.com, eufylife.com, admaster.cc, ukrainealarm.com, uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network, snapkit.com)
- LogRocket (pushd.com)
- Lucide (vite.dev)
- Marketo (onesignal.com)
- Material Icons (google.dev)
- Matomo (ucu.ac.ug, agrarmonitor.de)
- Maze (onesignal.com)
- Metadata.io (notion.com)
- Micromodal.js (vapestore.co.uk, crashgate.jp, hinatalife.com)
- Microsoft Advertising (supabase.com, gymshark.com, bolt.new, poshhaus.com, onesignal.com)
- Microsoft Clarity (notion.com, plesk.com, onesignal.com, trimble.com, algolianet.com, ipinfo.io)
- Mixpanel (bolt.new)
- Modernizr (saultstemarie.com)
- Monotype Fonts (esri.com)
- Motion (allbirds.com)
- Mousetrap (sangoma.net, fecanbaloncesto.com, eufylife.com, personalelectrictransport.co.uk)
- Mux (videojs.com, mux.com)
- Navattic (eepurl.com, onesignal.com, zoominfo.com)
- Netlify (figma.com, eufylife.com, trimble.com)
- Next.js (linear.app)
- Next.js App Router (vercel.com, figma.com, supabase.com, clerk.com, resend.com, nextjs.org, tailwindcss.com, overreacted.io, v0.app, redis.io, f5.com, trimble.com, sbs.com.au, time.com, nishinippon.co.jp, zstaticcdn.com, netbird.io, ipinfo.io, epicgames.dev, mux.com, alchemy.com)
- Nginx (105.net, nishinippon.co.jp)
- Nielsen (105.net)
- Novatiq (cbsnews.com, time.com)
- OneTrust (allbirds.com, cbsnews.com)
- OpenAI Ads (onesignal.com)
- OpenX (jagran.com, andhrajyothy.com, time.com, nishinippon.co.jp, abplive.com, pensador.com)
- Optable (theverge.com, elle.com, countryliving.com)
- OverlayScrollbars (poshhaus.com)
- Owl Carousel (august.com)
- Panda CSS (epicgames.dev)
- Parcel (chip.de)
- PayPal (ivycityco.com)
- Phosphor Icons (alchemy.com)
- PhotoSwipe (theverge.com, wellbeinn.com, ridgewaysprayers.co.uk)
- PHP (guedelon.fr)
- Piano (elle.com, kurier.at)
- Podscribe (eepurl.com)
- Popper (eepurl.com)
- Preact (wellbeinn.com, macworld.com)
- Pubstack (nintendo-town.fr, purepeople.com)
- PubSubJS (shopee.tw)
- Pushly (elle.com)
- Qualtrics (cbsnews.com)
- Quora Pixel (infura.io, onesignal.com)
- Radix UI (resend.com, react.dev, blog.cloudflare.com, zoominfo.com, livescience.com, shopee.tw, epicgames.dev)
- Rank Math (dirxion.com)
- React (stripe.com, linear.app, wired.com, blog.cloudflare.com, smashingmagazine.com, guedelon.fr, marinerschurch.org, medgenome.com, wyze.com, hinatalife.com, esri.com, foursquare.com, arcpublishing.com, shopee.tw, wiki.gg, digimedia.com, podscribe.com, linkplay.com, dsiglobal.com)
- React Aria (supabase.com, zstaticcdn.com)
- reCAPTCHA (persistentcasting.com)
- Reddit Pixel (bolt.new, onesignal.com, trimble.com, ipinfo.io)
- Rive (redis.io)
- Rollbar (wyze.com, esri.com)
- Rolldown (docs.astro.build, anonymised.io, videojs.com)
- Rspack (clerk.com, elle.com, countryliving.com, livescience.com, shopee.tw, digimedia.com, podscribe.com, linkplay.com)
- RTB House (jagran.com, newatlas.com, cbsnews.com, andhrajyothy.com, time.com, nishinippon.co.jp, abplive.com, kamigame.jp, pensador.com)
- Ruby on Rails (declic.ro)
- RxJS (figma.com, wyze.com, redis.io, f5.com, algolianet.com, zoominfo.com, elle.com, countryliving.com, gitbook.io, mux.com)
- Salesforce Personalization (trimble.com)
- Sandpack (react.dev)
- Seal Subscriptions (vapestore.co.uk)
- Sentry (hinatalife.com, foreignaffairs.com, wiki.gg, epicgames.dev, spotify.dev)
- shadcn/ui (nextjs.org, f5.com, zstaticcdn.com)
- Shiki (supabase.com, tailwindcss.com)
- Shop Pay (allbirds.com, saya.pk, vapestore.co.uk, poshhaus.com, diecutsmart.com, crashgate.jp, hinatalife.com)
- Shopify (pushd.com)
- ShopMy (kyliecosmetics.com, therabody.eu, vee-collective.com, ivycityco.com)
- Sign in with Google (figma.com, bolt.new, eufylife.com, elle.com)
- Simple Icons (vite.dev)
- Slider Revolution (guedelon.fr)
- SmartNews Ads (nishinippon.co.jp)
- Smash Balloon (tourdesuisse.ch)
- Snap Pixel (kyliecosmetics.com, nike.com, wired.com, marinerschurch.org, pushd.com)
- Snowplow (ladesk.com, ipinfo.io)
- Solid (allbirds.com, august.com)
- Sophi (wired.com, irishtimes.com)
- Sourcepoint (bbc.com, theguardian.com, livescience.com)
- Sparteo (mariefrance.fr)
- Sphinx (sphinx-doc.org)
- Spotify Pixel (eepurl.com, suumo.jp)
- sprintf.js (persistentcasting.com)
- Statuspage (mux.com)
- Stimulus (livechatenterprise.com)
- styled-components (guedelon.fr)
- SuperNext (chip.de)
- Tagalys (vapestore.co.uk)
- Tailwind (sistemas24h.com, ipinfo.io)
- Tealium (morgenpost.de)
- Termly (podscribe.com)
- Top.Mail.Ru (mos.ru, vedomosti.ru)
- Trackonomics (wired.com)
- Trustpilot (personalelectrictransport.co.uk)
- tvScientific (comfrt.com)
- Typesense (personalelectrictransport.co.uk)
- Underscore.js (agrarmonitor.de, persistentcasting.com, wasistwas.de, plesk.com)
- unpkg (redis.io, mariefrance.fr, adobe.io)
- Usercentrics (supabase.com)
- vanilla-lazyload (nintendo-town.fr, lecrazyhorseparis.com, mariefrance.fr, mailgun.net)
- Varioqub (vedomosti.ru)
- Vercel (notion.com, supabase.com, clerk.com, resend.com, svelte.dev, f5.com, mux.com, alchemy.com)
- Vercel Analytics (svelte.dev, mux.com)
- VideoAmp (paycomonline.net)
- Vimeo (figma.com)
- Viously (mariefrance.fr)
- Visually (ivycityco.com)
- Vite (docs.astro.build, allbirds.com, ikea.com, blog.cloudflare.com, openexo.com, anonymised.io, nishinippon.co.jp, purepeople.com, vedomosti.ru, adtec.ru, admaster.cc, ukrainealarm.com, psychprep.com, dmac-solutions.net, tradedoubler.com, nic.ai, mysterium.network, videojs.com)
- VK Open API (itmexpo.ru)
- VueUse (vite.dev)
- Waypoints (udoym.edu.do, declic.ro, persistentcasting.com, military.com)
- Webpack (figma.com, supabase.com, allbirds.com, kyliecosmetics.com, nike.com, theverge.com, theguardian.com, techcrunch.com, wired.com, overreacted.io, bolt.new, guedelon.fr, 105.net, tourdesuisse.ch, pratico-pratiques.com, fecanbaloncesto.com, wyze.com, comfrt.com, crashgate.jp, wellbeinn.com, pushd.com, august.com, therabody.eu, hinatalife.com, vee-collective.com, ivycityco.com, persistentcasting.com, livechatenterprise.com, f5.com, eepurl.com, xero.com, aditude.io, algolianet.com, sportschau.de, inmaricopa.com, newatlas.com, cbsnews.com, andhrajyothy.com, mariefrance.fr, sbs.com.au, time.com, nishinippon.co.jp, irishtimes.com, macworld.com, purepeople.com, livescience.com, morgenpost.de, foreignaffairs.com, kurier.at, chip.de, united-domains.de, wpscdn.cn, whatspos.com, wiki.gg, digimedia.com, podscribe.com, linkplay.com, snapkit.com, ipinfo.io)
- Wix (wiki.gg)
- WordPress (guedelon.fr, openexo.com, crashgate.jp, livechatenterprise.com, nishinippon.co.jp, united-domains.de, kamigame.jp, suumo.jp)
- WordPress Multisite (cloudinary.com)
- WPBakery (browserstack.com)
- WPML (guedelon.fr)
- X Pixel (bolt.new)
- Yahoo Ads (wired.com, eepurl.com)
- Yahoo ConnectID (jagran.com, cbsnews.com, andhrajyothy.com, time.com, abplive.com, pensador.com)
- Yahoo! JAPAN Ads (crashgate.jp, trimble.com, value-domain.com, suumo.jp)
- Yandex Advertising Network (vedomosti.ru)
- Yoast SEO (thesnowcloud.com)
- Yotpo (kyliecosmetics.com, therabody.eu)
- YouTube (guedelon.fr, time.com, foreignaffairs.com)
- Zephr (theverge.com)
- Zipkin (nike.com)
- Zod (linear.app, github.com, clerk.com, resend.com, allbirds.com, theguardian.com, blog.cloudflare.com, bolt.new, v0.app, vee-collective.com, ivycityco.com, eufylife.com, f5.com, trimble.com, arcpublishing.com, sportschau.de, military.com, time.com, livescience.com, morgenpost.de, chip.de, vedomosti.ru, wiki.gg, admaster.cc, dmac-solutions.net, tradedoubler.com, nic.ai, mysterium.network)
- ZoomInfo (medgenome.com, paycomonline.net, esri.com, algolianet.com)

## Prisharp, cookies accepted: false positives

- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, comfrt.com, wellbeinn.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, smartadserver.com, suumo.jp, psychprep.com)
- Google Fonts (wired.com)
- Google Tag Manager (ikea.com, tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, military.com, thehackernews.com, ukrainealarm.com, psychprep.com, dmac-solutions.net, youradchoices.ca, mysterium.network, saharaai.com, perl.com, dev.to, gitbook.io)
- HubSpot Analytics (livechatenterprise.com, foursquare.com, netbird.io)
- LinkedIn Insight Tag (eufylife.com, infura.io)
- Microsoft Advertising (sangoma.net, wyze.com, vapestore.co.uk, eufylife.com, plesk.com, livescience.com, foreignaffairs.com, biprecherche.com, tradedoubler.com)
- TikTok Pixel (eufylife.com, infura.io)
- X Pixel (eufylife.com, infura.io)

## Prisharp, cookies accepted: false negatives

- 1C-Bitrix (itmexpo.ru)
- 6sense (dsiglobal.com)
- AddShoppers (eufylife.com)
- Adex (chip.de)
- Adobe Experience Platform Identity Service (f5.com, esri.com, cbsnews.com)
- AdRoll CMP System (plesk.com)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- Affirm (eufylife.com)
- AgeChecked (vapestore.co.uk)
- Algolia (paycomonline.net, cloudinary.com)
- Alpine.js (august.com)
- Amazon S3 (webflow.com)
- Amazon Web Services (nike.com, webflow.com, onesignal.com, browserstack.com, abplive.com, sphinx-doc.org, alchemy.com)
- AngularJS (lovable.dev, fireplacejunction.com, wiki.gg, leetcode.com)
- Appstle Loyalty (vapestore.co.uk)
- ArcGIS API for JavaScript (esri.com)
- Astra (medgenome.com)
- Attentive (allbirds.com)
- Axeptio (guedelon.fr)
- BigDataCloud IP Geolocation (pushd.com)
- Black Crow (comfrt.com)
- Blocksy (niotekint.com, plesk.com)
- Blocksy Companion (niotekint.com)
- BlokID (comfrt.com)
- Breeze (inmaricopa.com)
- Bricks (dirxion.com)
- Buttonizer (marinerschurch.org)
- Ceros (f5.com)
- Cloudflare Web Analytics (inmaricopa.com, wiki.gg)
- Contact Form 7 (agrarmonitor.de, pratico-pratiques.com)
- Contentful (snapkit.com)
- ConvertFlow (xero.com)
- Cookie Control (vapestore.co.uk, pushd.com, nishinippon.co.jp)
- core-js (guedelon.fr, sponichi.co.jp, digimedia.com)
- Cxense (morgenpost.de)
- D.Engage (saya.pk)
- DocsBot (value-domain.com)
- Dreamdata (f5.com, onesignal.com)
- Elementor Pro (inmaricopa.com)
- ElementsKit (inmaricopa.com)
- Extend (august.com)
- Facebook Pixel (eepurl.com, irishtimes.com)
- Fastly (docs.rs)
- Firebase (nishinippon.co.jp)
- FlyingPress (sistemas24h.com)
- Font Awesome (fecanbaloncesto.com, sphinx-doc.org)
- Formidable Forms (inmaricopa.com)
- Foursixty (ivycityco.com)
- FreakOut (suumo.jp)
- Google AdSense (cbsnews.com, wiki.gg)
- Google Analytics (wiki.gg)
- Google Cloud (snapkit.com, google.dev)
- Google Fonts (guedelon.fr, inmaricopa.com, digimedia.com)
- Google for WooCommerce (ridgewaysprayers.co.uk)
- Google Hosted Libraries (inmaricopa.com)
- Google Tag Manager (guedelon.fr)
- Google Tag Manager for WordPress (sistemas24h.com)
- Google Translate (value-domain.com)
- GSAP (guedelon.fr, wiki.gg)
- Hello Bar (macworld.com)
- Hello Elementor (ucu.ac.ug, fecanbaloncesto.com, inmaricopa.com)
- Highlight.js (xero.com, onesignal.com)
- INFOnline (kurier.at)
- Intercom (cbsnews.com)
- intl-tel-input (inmaricopa.com)
- ipdata (onesignal.com)
- ipify (algolianet.com)
- IPinfo (ipinfo.io)
- Izooto (abplive.com)
- JavaScript Infovis Toolkit (alchemy.com)
- jQuery (vapestore.co.uk, hinatalife.com, ridgewaysprayers.co.uk, abplive.com)
- jQuery CDN (abplive.com, sponichi.co.jp)
- jQuery Migrate (halledelamachine.fr, ridgewaysprayers.co.uk)
- Lever (cloudinary.com)
- LiteSpeed Cache (lecrazyhorseparis.com)
- Loggly (newatlas.com)
- Lucide (vite.dev)
- Masonry (udoym.edu.do, agrarmonitor.de, saya.pk, hinatalife.com, persistentcasting.com)
- Microsoft Advertising (poshhaus.com)
- Modernizr (digimedia.com)
- MonsterInsights (ucu.ac.ug)
- Naver Analytics (saharaai.com)
- NoFraud (ivycityco.com)
- Ometria (vapestore.co.uk)
- OverlayScrollbars (poshhaus.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- PHP (guedelon.fr)
- Phusion Passenger (pushd.com, uni-hamburg.de)
- Piano (elle.com, kurier.at)
- Pinterest Tag (poshhaus.com)
- Plyr (uni-hamburg.de)
- Podscribe (paycomonline.net)
- Post Views Counter (inmaricopa.com)
- Prebid.js (military.com, abplive.com)
- Pushly (elle.com, countryliving.com)
- React (guedelon.fr, wiki.gg)
- reCAPTCHA (foreignaffairs.com)
- Recart (comfrt.com)
- Riskified (august.com, therabody.eu)
- Rive (redis.io)
- Rspack (digimedia.com)
- Sandpack (react.dev)
- Schema App (xero.com)
- Seal Subscriptions (vapestore.co.uk)
- Seel (eufylife.com)
- Sensors Data (eufylife.com)
- Sentry (shopee.tw, wiki.gg)
- SharpSpring (marinerschurch.org)
- Simple Icons (vite.dev)
- Site Kit (medgenome.com, lecrazyhorseparis.com, biprecherche.com)
- Slick (ridgewaysprayers.co.uk)
- Slider Revolution (guedelon.fr)
- Smart Ad Server (nintendo-town.fr)
- Squarespace (digimedia.com, linkplay.com)
- Squarespace Commerce (podscribe.com, youradchoices.ca)
- Statsig (august.com)
- Storyblok (morgenpost.de)
- styled-components (guedelon.fr)
- Taboola (macworld.com)
- Tagalys (vapestore.co.uk)
- Tapcart (ivycityco.com)
- The Events Calendar (saultstemarie.com, inmaricopa.com)
- Translate WordPress (ucu.ac.ug)
- Trustpilot (vapestore.co.uk, ivycityco.com)
- Ubuntu (uni-hamburg.de, docs.rs)
- UpSellit (august.com)
- Varify (vee-collective.com, chip.de)
- VideoAmp (paycomonline.net)
- VK Pixel (itmexpo.ru)
- VueUse (vite.dev)
- Wair (comfrt.com)
- Webpack (guedelon.fr, inmaricopa.com, wiki.gg, digimedia.com)
- WhatsApp Business Chat (diecutsmart.com, ladesk.com)
- Wix (wiki.gg)
- WordPress (guedelon.fr)
- WP Engine (saultstemarie.com)
- WPML (guedelon.fr)
- YouTube (guedelon.fr)
- YUI (digimedia.com)
- Zod (wiki.gg)
- Zucks (kamigame.jp)

## Wappalyzer, cookies accepted: false positives

- Adform (pensador.com)
- AdRoll CMP System (esri.com, cloudinary.com)
- Ahrefs Web Analytics (v0.app, redis.io, plesk.com, browserstack.com)
- Amazon Ads (eufylife.com)
- Amazon ALB (theverge.com)
- Amazon S3 (kyliecosmetics.com, agrarmonitor.de, comfrt.com, pushd.com, august.com)
- Amazon Web Services (kyliecosmetics.com, theverge.com, agrarmonitor.de, wyze.com, comfrt.com, vapestore.co.uk, crashgate.jp, august.com, therabody.eu, hinatalife.com, ivycityco.com, livechatenterprise.com, eepurl.com, elle.com, inmaricopa.com, mux.com)
- Amazon Webstore (gymshark.com, pushd.com, therabody.eu, xero.com)
- ArcSpan (military.com)
- Azure Edge Network (ivycityco.com)
- Bidmatic (pratico-pratiques.com)
- Bootstrap (biprecherche.com)
- Bunny CDN (august.com)
- CUE (bbc.com)
- Fastly (crashgate.jp)
- Font Awesome (bbc.com, ivycityco.com, algolianet.com, livescience.com, foreignaffairs.com)
- Fourthwall (bbc.com)
- GitHub Pages (github.com)
- Google Ads (mailgun.net)
- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, nintendo-town.fr, comfrt.com, wellbeinn.com, eufylife.com, smartadserver.com, psychprep.com, mailgun.net)
- Google Fonts (vite.dev, agrarmonitor.de, lecrazyhorseparis.com, sbs.com.au)
- Google Tag Manager (ikea.com, tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, wyze.com, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, military.com, mariefrance.fr, thehackernews.com, united-domains.de, ukrainealarm.com, psychprep.com, dmac-solutions.net, youradchoices.ca, mysterium.network, saharaai.com, perl.com, dev.to, gitbook.io, mailgun.net)
- HubSpot Analytics (livechatenterprise.com, foursquare.com, netbird.io)
- ID5 (comfrt.com, eufylife.com)
- Integral Ad Science (bbc.com)
- Kaltura (irishtimes.com, morgenpost.de)
- LazySizes (kyliecosmetics.com)
- Leafly (nextjs.org)
- Linkedin Insight Tag (gymshark.com, blog.cloudflare.com, macworld.com, snapkit.com, mailgun.net)
- LiteSpeed (nintendo-town.fr, lecrazyhorseparis.com)
- Microsoft Advertising (eufylife.com)
- Monaco Editor (supabase.com, clerk.com)
- Naver Analytics (posthog.com)
- Nginx (irishtimes.com)
- PyScript (webflow.com)
- reCAPTCHA (elle.com, jagran.com, newatlas.com, countryliving.com)
- SHE Media (theverge.com)
- Sign in with Google (wired.com)
- StackPath (ridgewaysprayers.co.uk)
- SWC (wired.com)
- Taboola (bbc.com, eufylife.com, cbsnews.com, time.com, abplive.com, sponichi.co.jp)
- TikTok Pixel (saya.pk, wellbeinn.com, hinatalife.com, infura.io)
- Yahoo Ads (suumo.jp)

## Wappalyzer, cookies accepted: false negatives

- 6sense (f5.com)
- Adagio (20min.ch)
- AdForge (military.com)
- Adobe Analytics (f5.com)
- Adobe Fonts (pushd.com, adobe.io)
- Adobe Target (xero.com)
- AdPushup (abplive.com)
- Ads Ninja (military.com)
- AdSense for Search (20min.ch)
- Adtraction (vapestore.co.uk)
- AEM Operational Telemetry (esri.com)
- AgeChecked (vapestore.co.uk)
- Ahrefs Web Analytics (ghost.org, value-domain.com)
- Airbrake (pushd.com)
- Algolia (docs.astro.build, vite.dev, vuejs.org, paycomonline.net, videojs.com, mux.com)
- Algolia DocSearch (docs.astro.build, vite.dev, vuejs.org, videojs.com, mux.com)
- Algolia Insights (gymshark.com, kyliecosmetics.com, comfrt.com, paycomonline.net, trimble.com, algolianet.com)
- Amazon CloudFront (figma.com, 105.net, nishinippon.co.jp, 20min.ch)
- Amazon S3 (xero.com)
- Amazon Web Services (figma.com, 105.net)
- Amplitude (notion.com, allbirds.com, ipinfo.io)
- Animate.css (agrarmonitor.de, persistentcasting.com)
- Apollo Client (zoominfo.com, nishinippon.co.jp, snapkit.com)
- AppLovin (gymshark.com, comfrt.com, pushd.com)
- Appstle Loyalty (vapestore.co.uk)
- Audigent (theverge.com, macworld.com, pensador.com)
- Auth0 (chip.de)
- Axeptio (guedelon.fr)
- Base UI (notion.com, supabase.com, resend.com, nextjs.org, bolt.new, v0.app, sangoma.net)
- Bizible (f5.com, onesignal.com)
- Blockthrough (theverge.com, elle.com, countryliving.com, military.com, time.com)
- Bombora (theverge.com)
- Bootstrap (medgenome.com, virtualmin.com, postgresql.org)
- BrightEdge (eepurl.com)
- Bunny CDN (personalelectrictransport.co.uk)
- Calendly (sangoma.net)
- Campaign Manager 360 (nike.com, f5.com, xero.com)
- Capterra (ladesk.com)
- Captify (livescience.com)
- Clay (webflow.com, trimble.com, alchemy.com)
- Clearbit (webflow.com)
- Cloudflare (linear.app, notion.com, allbirds.com, techcrunch.com, bolt.new, hinatalife.com, zoominfo.com, livescience.com, gitbook.io, epicgames.dev, alchemy.com)
- Cloudflare Turnstile (techcrunch.com, lovable.dev)
- Cloudflare Web Analytics (sistemas24h.com, inmaricopa.com, wiki.gg)
- cmdk (supabase.com, resend.com, v0.app, alchemy.com)
- Common Room (webflow.com)
- Comscore (cbsnews.com)
- Confiant (20min.ch)
- Connexity (eufylife.com)
- Contentful (github.com, gymshark.com, trimble.com, zoominfo.com)
- CookieHub (tradedoubler.com)
- Coral (theverge.com)
- core-js (notion.com, bolt.new, guedelon.fr, eufylife.com, onesignal.com, digimedia.com)
- Criteo (eufylife.com, 20min.ch)
- Day.js (figma.com, posthog.com, theguardian.com, wyze.com, diecutsmart.com, hinatalife.com, eufylife.com, redis.io, f5.com, xero.com, trimble.com, sbs.com.au, time.com, livescience.com, 20min.ch, mos.ru, vedomosti.ru)
- detectIncognito (github.com, diecutsmart.com, ivycityco.com, mariefrance.fr)
- DocsBot (value-domain.com)
- DOMPurify (v0.app, medgenome.com, agrarmonitor.de, f5.com, zoominfo.com, mos.ru)
- DotMetrics (wired.com, livescience.com)
- Dreamdata (zoominfo.com)
- Dub (clerk.com, ghost.org, framer.com)
- Dynatrace (esri.com)
- Echobox (20min.ch)
- Elevar (vee-collective.com, ivycityco.com)
- Ensighten (elle.com, countryliving.com)
- Envoy (f5.com)
- Epsilon (theverge.com, time.com, purepeople.com, chip.de, pensador.com)
- Equativ (nintendo-town.fr)
- European Unified ID (livescience.com)
- Express (vedomosti.ru)
- Facebook Pixel (onesignal.com)
- Fastly (theverge.com, bbc.com, livescience.com, adobe.io)
- Firebase (abplive.com)
- Flatpickr (ucu.ac.ug, plesk.com, inmaricopa.com)
- fluct (kamigame.jp)
- focus-visible (ikea.com, dev.to)
- Font Awesome (ridgewaysprayers.co.uk, snapkit.com)
- Formidable Forms (inmaricopa.com)
- Forter (ivycityco.com)
- Fred (developer.mozilla.org)
- FullStory (eepurl.com)
- Fumadocs (nextjs.org)
- G2 (paycomonline.net, onesignal.com, algolianet.com)
- GeoEdge (macworld.com)
- GLightbox (diecutsmart.com)
- GoDaddy (biprecherche.com)
- Goober (bolt.new, sangoma.net, wellbeinn.com, pushd.com, august.com, vee-collective.com)
- Google Ads (notion.com, clerk.com, gymshark.com, kyliecosmetics.com, nike.com, theverge.com, bbc.com, techcrunch.com, wired.com, bolt.new, framer.com, webflow.com, sangoma.net, openexo.com, dirxion.com, medgenome.com, agrarmonitor.de, comfrt.com, poshhaus.com, diecutsmart.com, crashgate.jp, wellbeinn.com, therabody.eu, vee-collective.com, ivycityco.com, eufylife.com, sistemas24h.com, wasistwas.de, redis.io, paycomonline.net, plesk.com, f5.com, xero.com, onesignal.com, ladesk.com, cloudinary.com, aditude.io, trimble.com, algolianet.com, jagran.com, macworld.com, foreignaffairs.com, aylanetworks.com, tradedoubler.com, dsiglobal.com, netbird.io, mux.com, alchemy.com)
- Google AdSense (bbc.com, redis.io, military.com, mariefrance.fr, wiki.gg)
- Google Analytics (notion.com, supabase.com, nike.com, sangoma.net, wiki.gg)
- Google API Client (wired.com)
- Google Cloud (linear.app, ipinfo.io, spotify.dev)
- Google Fonts (vuejs.org, allbirds.com, kyliecosmetics.com, guedelon.fr, sangoma.net, saya.pk, pushd.com, vee-collective.com, sistemas24h.com, wasistwas.de, inmaricopa.com, jagran.com, mariefrance.fr, purepeople.com, pensador.com, adtec.ru, digimedia.com, snapkit.com)
- Google Hosted Libraries (ivycityco.com, xero.com, inmaricopa.com)
- Google Publisher Tag (inmaricopa.com, 20min.ch)
- Google Reader Revenue Manager (wired.com, military.com, livescience.com, pensador.com)
- Google Tag Manager (notion.com, supabase.com, nike.com, guedelon.fr)
- Google Translate (value-domain.com)
- Greenhouse (august.com)
- GSAP (guedelon.fr, wiki.gg)
- GTranslate (ucu.ac.ug)
- Heap (xero.com)
- Heroku (dev.to)
- hls.js (sbs.com.au, irishtimes.com)
- Hotjar (sangoma.net, vee-collective.com, eufylife.com, plesk.com, infura.io, chip.de)
- HubSpot Ads (openexo.com, dirxion.com, infura.io, aditude.io, podscribe.com, dsiglobal.com, gitbook.io)
- HubSpot Analytics (bolt.new, sangoma.net)
- HubSpot Cookie Banner (bolt.new, sangoma.net, openexo.com, dirxion.com, aditude.io, podscribe.com, saharaai.com, gitbook.io)
- HubSpot Forms (techcrunch.com, sangoma.net, openexo.com, medgenome.com, infura.io, foursquare.com, arcpublishing.com, podscribe.com, dsiglobal.com, saharaai.com)
- Iconify (vite.dev)
- iframe-resizer (uni-hamburg.de)
- IIS (adtec.ru)
- IMask (eufylife.com, inmaricopa.com, mos.ru, vedomosti.ru)
- InMobi Choice (anonymised.io)
- Innovid (algolianet.com)
- Instagram Embed (sangoma.net)
- InsurAds (pensador.com)
- Integral Ad Science (purepeople.com)
- Intercom (onesignal.com)
- Intimate Merger (sponichi.co.jp)
- intl-tel-input (inmaricopa.com)
- IO Technologies (macworld.com)
- ipapi (smartadserver.com)
- iSpot.tv (therabody.eu)
- Jotai (elle.com)
- jQuery (vapestore.co.uk)
- js-cookie (marinerschurch.org, agrarmonitor.de, sistemas24h.com, niotekint.com, personalelectrictransport.co.uk, persistentcasting.com, wasistwas.de, foreignaffairs.com)
- js-sha256 (shopee.tw)
- js-xss (ikea.com, vee-collective.com, mos.ru, ukrainealarm.com, aylanetworks.com, tradedoubler.com)
- jsDelivr (trimble.com, jagran.com, cbsnews.com, livescience.com)
- JSON3 (figma.com, wired.com, eufylife.com)
- jsrsasign (allbirds.com)
- KaTeX (v0.app, mux.com)
- KickFire (macworld.com)
- Klaviyo Reviews (kyliecosmetics.com, wyze.com, wellbeinn.com, vee-collective.com, ivycityco.com)
- Leadfeeder (onesignal.com)
- LinkedIn Insight Tag (plesk.com, f5.com, trimble.com)
- LiveInternet (vedomosti.ru)
- LiveRamp (theverge.com, elle.com, countryliving.com, time.com, purepeople.com, livescience.com, chip.de)
- loadCSS (plesk.com)
- Lodash (nike.com, eufylife.com, admaster.cc, ukrainealarm.com, uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network, snapkit.com)
- LogRocket (pushd.com)
- Lucide (vite.dev)
- Lucky Orange (wasistwas.de)
- Marketo (onesignal.com)
- Material Icons (google.dev)
- Matomo (agrarmonitor.de)
- Maze (onesignal.com)
- Metadata.io (notion.com)
- Micromodal.js (vapestore.co.uk, crashgate.jp, hinatalife.com)
- Microsoft Advertising (notion.com, supabase.com, nike.com, bolt.new, poshhaus.com, onesignal.com, zoominfo.com)
- Microsoft Clarity (notion.com, eufylife.com, sistemas24h.com, personalelectrictransport.co.uk, plesk.com, xero.com, onesignal.com, trimble.com, algolianet.com, netbird.io)
- Mixpanel (bolt.new)
- Modernizr (saultstemarie.com, digimedia.com)
- Monotype Fonts (esri.com)
- Motion (allbirds.com)
- Mousetrap (sangoma.net, fecanbaloncesto.com, eufylife.com, personalelectrictransport.co.uk)
- Mux (videojs.com, mux.com)
- Navattic (onesignal.com, zoominfo.com)
- Netlify (figma.com, eufylife.com, trimble.com)
- Next.js (linear.app)
- Next.js App Router (vercel.com, figma.com, supabase.com, clerk.com, resend.com, nextjs.org, tailwindcss.com, overreacted.io, v0.app, redis.io, f5.com, trimble.com, sbs.com.au, time.com, nishinippon.co.jp, zstaticcdn.com, netbird.io, ipinfo.io, epicgames.dev, mux.com, alchemy.com)
- Nginx (105.net, nishinippon.co.jp)
- Nielsen (105.net)
- Novatiq (cbsnews.com, time.com)
- OneTrust (allbirds.com, esri.com, eepurl.com, zoominfo.com, cbsnews.com, irishtimes.com)
- OpenAI Ads (nike.com, onesignal.com)
- OpenX (jagran.com, time.com, abplive.com, pensador.com)
- Optable (theverge.com, elle.com, countryliving.com)
- OptinMonster (algolianet.com)
- OverlayScrollbars (poshhaus.com)
- Owl Carousel (august.com)
- Panda CSS (epicgames.dev)
- Parcel (chip.de)
- Payload (vercel.com)
- PayPal (ivycityco.com)
- Permutive (20min.ch)
- Phosphor Icons (alchemy.com)
- PhotoSwipe (theverge.com, wellbeinn.com, ridgewaysprayers.co.uk)
- PHP (guedelon.fr)
- Piano (elle.com, kurier.at)
- Piwik PRO (wasistwas.de)
- Popper (eepurl.com)
- Preact (wellbeinn.com, macworld.com)
- Prebid.js (20min.ch)
- Pubstack (nintendo-town.fr, purepeople.com)
- PubSubJS (shopee.tw)
- Qualtrics (cbsnews.com)
- Quora Pixel (infura.io, onesignal.com)
- Radix UI (resend.com, react.dev, zoominfo.com, livescience.com, shopee.tw, epicgames.dev)
- Rank Math (personalelectrictransport.co.uk)
- React (stripe.com, linear.app, wired.com, smashingmagazine.com, guedelon.fr, marinerschurch.org, medgenome.com, wyze.com, hinatalife.com, esri.com, foursquare.com, arcpublishing.com, purepeople.com, wiki.gg, podscribe.com, youradchoices.ca, dsiglobal.com)
- React Aria (supabase.com, zstaticcdn.com)
- reCAPTCHA (persistentcasting.com)
- Reddit Pixel (gymshark.com, nike.com, bolt.new, xero.com, trimble.com, netbird.io)
- Rive (redis.io)
- Rollbar (wyze.com, esri.com)
- Rolldown (docs.astro.build, anonymised.io, videojs.com)
- Rspack (clerk.com, elle.com, countryliving.com, livescience.com, shopee.tw, digimedia.com, podscribe.com, youradchoices.ca)
- RTB House (jagran.com, newatlas.com, cbsnews.com, time.com, nishinippon.co.jp, irishtimes.com, 20min.ch, abplive.com, kamigame.jp, pensador.com)
- Ruby on Rails (declic.ro)
- RxJS (figma.com, wyze.com, redis.io, f5.com, algolianet.com, zoominfo.com, elle.com, countryliving.com, gitbook.io, mux.com)
- Salesforce Personalization (xero.com, trimble.com)
- Sandpack (react.dev)
- Sentry (hinatalife.com, foreignaffairs.com, wiki.gg, epicgames.dev, spotify.dev)
- shadcn/ui (nextjs.org, f5.com, zstaticcdn.com)
- Shiki (supabase.com, tailwindcss.com)
- Shop Pay (allbirds.com, saya.pk, wyze.com, vapestore.co.uk, poshhaus.com, diecutsmart.com, crashgate.jp)
- Shopify (pushd.com)
- ShopMy (kyliecosmetics.com, therabody.eu, vee-collective.com, ivycityco.com)
- Sign in with Google (bolt.new, elle.com)
- Simple Icons (vite.dev)
- Slider Revolution (guedelon.fr)
- SmartNews Ads (nishinippon.co.jp)
- Smash Balloon (tourdesuisse.ch)
- Snap Pixel (kyliecosmetics.com, nike.com, wired.com, marinerschurch.org, pushd.com)
- Snowplow (ladesk.com)
- Solid (allbirds.com, august.com)
- Sophi (wired.com)
- Sourcepoint (bbc.com, theguardian.com, livescience.com)
- Sparteo (mariefrance.fr)
- SpeedCurve (f5.com)
- Sphinx (sphinx-doc.org)
- Spotify Pixel (suumo.jp)
- sprintf.js (persistentcasting.com)
- Statuspage (mux.com)
- Stimulus (livechatenterprise.com)
- styled-components (guedelon.fr)
- SuperNext (chip.de)
- Tagalys (vapestore.co.uk)
- Tailwind (sistemas24h.com, ipinfo.io)
- Tealium (morgenpost.de)
- Termly (podscribe.com)
- The Trade Desk (nike.com)
- TikTok Pixel (nike.com)
- Top.Mail.Ru (mos.ru, vedomosti.ru)
- Trackonomics (wired.com)
- tvScientific (comfrt.com)
- Typesense (personalelectrictransport.co.uk)
- Underscore.js (agrarmonitor.de, persistentcasting.com, wasistwas.de, plesk.com)
- Unify (xero.com)
- unpkg (redis.io, mariefrance.fr, macworld.com)
- Usercentrics (supabase.com)
- vanilla-lazyload (nintendo-town.fr, lecrazyhorseparis.com, mariefrance.fr, mailgun.net)
- Varioqub (vedomosti.ru)
- Vector (netbird.io)
- Vercel (vercel.com, notion.com, supabase.com, clerk.com, resend.com, f5.com, alchemy.com)
- Vercel Analytics (vercel.com, svelte.dev)
- VideoAmp (paycomonline.net)
- Vimeo (figma.com)
- Viously (mariefrance.fr)
- Visually (ivycityco.com)
- Vite (docs.astro.build, allbirds.com, ikea.com, blog.cloudflare.com, openexo.com, anonymised.io, nishinippon.co.jp, purepeople.com, vedomosti.ru, adtec.ru, admaster.cc, ukrainealarm.com, psychprep.com, dmac-solutions.net, tradedoubler.com, nic.ai, mysterium.network, videojs.com)
- VK Open API (itmexpo.ru)
- VueUse (vite.dev)
- Waypoints (udoym.edu.do, declic.ro, persistentcasting.com, military.com)
- Webpack (figma.com, supabase.com, allbirds.com, kyliecosmetics.com, nike.com, theverge.com, theguardian.com, techcrunch.com, wired.com, overreacted.io, bolt.new, guedelon.fr, 105.net, tourdesuisse.ch, pratico-pratiques.com, fecanbaloncesto.com, wyze.com, comfrt.com, crashgate.jp, wellbeinn.com, pushd.com, august.com, therabody.eu, hinatalife.com, vee-collective.com, ivycityco.com, persistentcasting.com, livechatenterprise.com, f5.com, eepurl.com, xero.com, cloudinary.com, aditude.io, algolianet.com, sportschau.de, inmaricopa.com, newatlas.com, cbsnews.com, mariefrance.fr, sbs.com.au, time.com, nishinippon.co.jp, irishtimes.com, macworld.com, purepeople.com, livescience.com, morgenpost.de, foreignaffairs.com, kurier.at, chip.de, united-domains.de, whatspos.com, wiki.gg, digimedia.com, podscribe.com, youradchoices.ca, snapkit.com, netbird.io, ipinfo.io)
- Wix (wiki.gg)
- WordPress (guedelon.fr, openexo.com, crashgate.jp, livechatenterprise.com, nishinippon.co.jp, united-domains.de, kamigame.jp, suumo.jp)
- WordPress VIP (techcrunch.com)
- WPBakery (browserstack.com)
- WPML (guedelon.fr)
- X Pixel (notion.com, bolt.new)
- Xandr (20min.ch, chip.de)
- Yahoo Ads (wired.com)
- Yahoo ConnectID (jagran.com, cbsnews.com, time.com, abplive.com, pensador.com)
- Yahoo! JAPAN Ads (crashgate.jp, trimble.com, value-domain.com, suumo.jp)
- Yandex Advertising Network (vedomosti.ru)
- Yoast SEO (thesnowcloud.com)
- Yotpo (kyliecosmetics.com, therabody.eu)
- YouTube (guedelon.fr, time.com, foreignaffairs.com)
- YUI (digimedia.com)
- Zephr (theverge.com)
- Zipkin (nike.com)
- Zod (linear.app, github.com, clerk.com, resend.com, allbirds.com, theguardian.com, blog.cloudflare.com, bolt.new, v0.app, vee-collective.com, ivycityco.com, eufylife.com, f5.com, trimble.com, arcpublishing.com, sportschau.de, military.com, time.com, livescience.com, morgenpost.de, chip.de, vedomosti.ru, wiki.gg, admaster.cc, psychprep.com, dmac-solutions.net, nic.ai, mysterium.network)
- ZoomInfo (medgenome.com, paycomonline.net, esri.com, algolianet.com)

## Unverified

- @algolia/autocomplete-js (cloudinary.com, algolianet.com)
- @algolia/autocomplete-theme-classic (cloudinary.com, algolianet.com)
- @lottiefiles/lottie-interactivity (onesignal.com)
- @lottiefiles/lottie-player (onesignal.com)
- @splidejs/splide-extension-auto-scroll (algolianet.com)
- Absquar-Diecutsmart (diecutsmart.com)
- AccuWeather (abplive.com)
- Actirise (mariefrance.fr)
- Adalyser (xero.com)
- ADFOX (vedomosti.ru)
- Adjust (theguardian.com)
- Adobe Audience Manager (esri.com, cbsnews.com)
- Adobe Client Data Layer (esri.com, sbs.com.au)
- Adobe Experience Platform Web SDK (esri.com, sbs.com.au)
- Adobe Fonts (cloudinary.com)
- AdRoll (livescience.com)
- Advanced Ads (declic.ro)
- Advanced Ads Pro (inmaricopa.com)
- Advanced Ads Tracking (inmaricopa.com)
- Afterpay (gymshark.com, kyliecosmetics.com, wellbeinn.com, august.com)
- Ahoy (dev.to)
- Aioseo Eeat (ucu.ac.ug)
- Aioseo Local Business (ucu.ac.ug)
- Airship (cbsnews.com)
- Ajax Search For WooCommerce Premium (sistemas24h.com)
- Akamai Bot Manager (nike.com, eepurl.com, xero.com)
- Akamai mPulse (eepurl.com)
- algoliasearch (cloudinary.com, algolianet.com, adobe.io)
- All in One SEO (105.net)
- allbirds-theme (allbirds.com)
- Amazon ELB (theverge.com)
- Amazon Pay (august.com)
- Amazon Publisher Services (theverge.com, wired.com, 105.net, elle.com, newatlas.com, cbsnews.com, countryliving.com, time.com, nishinippon.co.jp, purepeople.com, livescience.com, sponichi.co.jp, pensador.com, chip.de)
- Amazon S3 (nishinippon.co.jp, abplive.com, crashgate.jp)
- Amazon Web Services (notion.com, hostingrip.com, pushd.com, ladesk.com, livescience.com, wellbeinn.com, cloudinary.com, pensador.com)
- amCharts (hostingrip.com)
- Angler AI (comfrt.com)
- Animate.css (hostingrip.com)
- Anime.js (hostingrip.com)
- ANR Digital v.1.0.0 (ridgewaysprayers.co.uk)
- Ant Design (whatspos.com)
- Apollo (infura.io, zoominfo.com, nishinippon.co.jp, snapkit.com)
- Apollo Client (infura.io)
- Apple Pay (poshhaus.com)
- Ariakit (figma.com)
- Astra Addon (medgenome.com)
- Auryc (alchemy.com)
- Avada (saultstemarie.com, biprecherche.com)
- Avada Child Theme (saultstemarie.com, biprecherche.com)
- AvantLink (comfrt.com)
- Backbone.js (hostingrip.com, ivycityco.com)
- Base UI (posthog.com)
- Beaver Builder (agrarmonitor.de)
- Betheme (udoym.edu.do)
- Bitmovin (kurier.at)
- Black Book (elle.com)
- blueimp-md5 (theverge.com)
- Bnr Youtube Widget (inmaricopa.com)
- bodymovin (browserstack.com)
- Bootstrap (hostingrip.com, pushd.com)
- Borlabs Cookie (wasistwas.de)
- Brand Metrics (chip.de)
- Brightcove (newatlas.com)
- Browserstack (browserstack.com)
- BSS Commerce (crashgate.jp)
- Bugsnag (eepurl.com)
- BugSnag (kyliecosmetics.com, saya.pk, wyze.com, vapestore.co.uk, diecutsmart.com, crashgate.jp, wellbeinn.com, august.com, therabody.eu, vee-collective.com, ivycityco.com, eepurl.com, poshhaus.com)
- Business Field (thesnowcloud.com)
- Calendly (poshhaus.com)
- Cf7 Conditional Fields (udoym.edu.do)
- Channel.io (crashgate.jp, hinatalife.com)
- Chaty (hostingrip.com)
- Cld 2021 (cloudinary.com)
- CleverPush (chip.de)
- CleverReach (tourdesuisse.ch)
- Cloudflare (arcpublishing.com)
- Cloudflare Bot Management (marinerschurch.org, mailgun.net)
- Cloudflare Turnstile (hostingrip.com)
- Concept (wellbeinn.com)
- Contact Form 7 (hostingrip.com)
- Contentful (v0.app)
- Contentsquare (livescience.com)
- Contentstack (time.com)
- core-js (hostingrip.com)
- Cornerstone (crashgate.jp)
- Craft CMS (onesignal.com)
- Creame Whatsapp Me (persistentcasting.com)
- Crocoblock JetElements (plesk.com)
- CUE (time.com, sponichi.co.jp)
- daisyUI (trimble.com)
- Dawn (wyze.com, hinatalife.com)
- DebugBear RUM (framer.com)
- Declic Child (declic.ro)
- Digioh (therabody.eu)
- Django (google.dev)
- Download Manager (ucu.ac.ug)
- Duracelltomi Google Tag Manager (sistemas24h.com)
- Dusk (ivycityco.com)
- Dynamicconditions (plesk.com)
- ecbeing (crashgate.jp)
- Elementor (hostingrip.com)
- Elementor Header & Footer Builder (ucu.ac.ug)
- Elementor Pro (ucu.ac.ug, hostingrip.com, medgenome.com, fecanbaloncesto.com, wasistwas.de)
- Email Subscribers (ucu.ac.ug)
- Emarsys (united-domains.de, eufylife.com)
- Emotion (infura.io)
- Enllax (udoym.edu.do)
- Events Calendar Pro (saultstemarie.com, inmaricopa.com)
- Exhibit (vee-collective.com)
- F5 Distributed Cloud Services (paycomonline.net)
- Facebook Page Plugin (inmaricopa.com)
- Facebook Pixel (v0.app, framer.com, dirxion.com, comfrt.com, infura.io, aditude.io, arcpublishing.com, browserstack.com, jagran.com, mariefrance.fr, time.com, morgenpost.de, 20min.ch, foreignaffairs.com, gitbook.io, medgenome.com, netbird.io)
- Fathom (esri.com)
- Federacion Cantabra Baloncesto (fecanbaloncesto.com)
- FiboSearch (sistemas24h.com, ridgewaysprayers.co.uk)
- FingerprintJS (macworld.com)
- Firebase (sportschau.de)
- First-ID (purepeople.com)
- flag-icon-css (youradchoices.ca)
- Font Awesome (kyliecosmetics.com)
- Formidable Form (inmaricopa.com)
- Formidable Pro (inmaricopa.com)
- foundicons (agrarmonitor.de)
- Foursquare (foursquare.com)
- Framer 3ee48c3 (framer.com)
- Framer 50d5965 (aditude.io)
- Framer 9801af1 (saharaai.com)
- Framer da8df37 (gitbook.io)
- freezeframe (august.com)
- Frontify (algolianet.com)
- Fusion Builder (saultstemarie.com, biprecherche.com)
- G2 (cloudinary.com)
- G2 Track Your Prospects (paycomonline.net, cloudinary.com)
- Gamerheadlines (gamerheadlines.com)
- Gh Gta6 Hub (gamerheadlines.com)
- GitBook (gitbook.io)
- GlobalSign Secure Site Seal (value-domain.com)
- Goober (arcpublishing.com)
- Google Ads (personalelectrictransport.co.uk, arcpublishing.com)
- Google AdSense (20min.ch)
- Google Analytics for WooCommerce (personalelectrictransport.co.uk)
- Google Fonts (hostingrip.com, sponichi.co.jp)
- Google for WooCommerce (personalelectrictransport.co.uk)
- Google Language Translator (ucu.ac.ug)
- Google Listings And Ads (ridgewaysprayers.co.uk)
- Google Pay (poshhaus.com, wellbeinn.com)
- GraphQL (infura.io, zoominfo.com, nishinippon.co.jp, snapkit.com)
- GrowthBook (cbsnews.com)
- GSAP (hostingrip.com, pratico-pratiques.com, plesk.com, arcpublishing.com)
- Gutenberg (niotekint.com)
- Halledelamachine2023 (halledelamachine.fr)
- Handlebars (saya.pk)
- Heroicons (tailwindcss.com, eufylife.com, livescience.com)
- highlightjs-line-numbers.js (onesignal.com)
- HubSpot Ads (arcpublishing.com)
- HubSpot Analytics (arcpublishing.com)
- HubSpot Cookie Banner (infura.io, arcpublishing.com)
- HubSpot WordPress plugin (medgenome.com)
- Hugo (virtualmin.com)
- Iconify (ipinfo.io)
- Idg B2b Base Theme (macworld.com)
- Impact (pushd.com, eufylife.com)
- Industrio1 (persistentcasting.com)
- Infinity Call Tracking (eepurl.com)
- Infolinks (cbsnews.com)
- Instagram Feed Pro (tourdesuisse.ch)
- Instant.page (poshhaus.com, wellbeinn.com)
- InstantClick (dev.to)
- instantsearch.js (algolianet.com, adobe.io)
- Ionicons (dirxion.com)
- IPinfo (saya.pk)
- Ipsos DotMetrics (wired.com, livescience.com)
- Jahia DX (algolianet.com)
- jcf (onesignal.com)
- Jeg Elementor Kit (ucu.ac.ug)
- Jet Blog (plesk.com)
- Jet Compare Wishlist (wasistwas.de)
- Jet Engine (wasistwas.de)
- Jet Menu (plesk.com)
- Jet Popup (plesk.com)
- Jet Reviews (wasistwas.de)
- Jet Search (wasistwas.de)
- Jet Smart Filters (wasistwas.de)
- Jet Woo Builder (wasistwas.de)
- JetTabs (plesk.com)
- Joinchat (persistentcasting.com)
- Jotai (gymshark.com, countryliving.com)
- jPlayer (udoym.edu.do)
- jQuery (arcpublishing.com)
- jQuery BlockUI (niotekint.com, personalelectrictransport.co.uk, wasistwas.de)
- jQuery Migrate (hostingrip.com, cbsnews.com, itmexpo.ru)
- jQuery UI (hostingrip.com)
- jquery-cookie (sponichi.co.jp)
- jquery-mousewheel (persistentcasting.com)
- jquery.form (august.com)
- js-cookie (ridgewaysprayers.co.uk)
- JW Player (macworld.com)
- Kadence (wasistwas.de)
- Kadence Pro (wasistwas.de)
- Kalles (saya.pk)
- Keen-Slider (comfrt.com)
- Klaviyo Customer Hub (pushd.com, vee-collective.com)
- Klaviyo Forms (ivycityco.com)
- Kochava (105.net)
- KYLIE (kyliecosmetics.com)
- Laravel (openexo.com)
- Launch (august.com)
- LayerSlider (biprecherche.com)
- LazySizes (cbsnews.com)
- LeanData (foursquare.com)
- Lever (smartadserver.com)
- libphonenumber (vee-collective.com)
- libphonenumber-js (vee-collective.com)
- lightbox2 (105.net)
- LinkedIn Insight Tag (arcpublishing.com)
- LiteSpeed (medgenome.com)
- LiteSpeed Cache (hostingrip.com, medgenome.com, nintendo-town.fr)
- LiveAgent (ladesk.com)
- LiveRamp ATS (countryliving.com, time.com, livescience.com, elle.com)
- Loadable-Components (livescience.com)
- Login with Amazon (military.com)
- Loop Returns (gymshark.com)
- Lottie (onesignal.com, dsiglobal.com, bitcoin.org)
- Macworld Child Theme (macworld.com)
- MailChimp (smashingmagazine.com, feliciadarling.com)
- MailChimp for WordPress (feliciadarling.com)
- Mailin (niotekint.com)
- Mapp (105.net)
- Mariners (marinerschurch.org)
- Marketo (notion.com)
- Matomo Tag Manager (netbird.io)
- Max Mega Menu (udoym.edu.do, persistentcasting.com)
- mediarithmics (purepeople.com)
- Mediaset Frequencies (105.net)
- meta-capi-param-builder-clientjs (ladesk.com, livescience.com, cloudinary.com)
- Metform (ucu.ac.ug)
- Micromodal.js (hostingrip.com)
- Moment Timezone (sangoma.net)
- MUI (sbs.com.au, 20min.ch)
- Nagich (plesk.com)
- Nielsen (sportschau.de)
- NitroPack (plesk.com)
- Normalize.css (halledelamachine.fr)
- noUiSlider (sportschau.de)
- Onsen UI (august.com, morgenpost.de, tradedoubler.com, nic.ai, mysterium.network)
- Oopspam Anti Spam (inmaricopa.com)
- Owl Carousel (hostingrip.com)
- Oxyextras (sistemas24h.com)
- Oxygen (sistemas24h.com)
- Packery (sponichi.co.jp)
- Page Links To (declic.ro, thesnowcloud.com)
- PayPal (sistemas24h.com, united-domains.de)
- PayU Payment (agrarmonitor.de)
- Pet (personalelectrictransport.co.uk)
- Phox (hostingrip.com)
- Phox Host (hostingrip.com)
- Piano Analytics (bbc.com, sportschau.de)
- Pinterest Tag (wellbeinn.com, ivycityco.com, vee-collective.com)
- Piotnetforms Pro (sistemas24h.com)
- Plesk Be (plesk.com)
- Plyr (marinerschurch.org)
- Podscribe (notion.com, pushd.com, podscribe.com, framer.com, xero.com)
- Polylang (gamerheadlines.com, lecrazyhorseparis.com)
- Popper (hostingrip.com)
- Popup Builder (marinerschurch.org)
- Popup Maker (sangoma.net)
- PoshHaus Luxe (poshhaus.com)
- Post Affiliate Pro (ladesk.com)
- Post Views Counter Pro (inmaricopa.com)
- Powerful Form (crashgate.jp)
- Powerpack Elements (persistentcasting.com)
- Preact (docs.astro.build, theguardian.com, wired.com, wordpress.org, comfrt.com, august.com, vee-collective.com, ivycityco.com, esri.com, anonymised.io, onesignal.com, algolianet.com, elle.com, countryliving.com, time.com, livescience.com, kurier.at, chip.de, mos.ru, vedomosti.ru, podscribe.com, dsiglobal.com)
- Premio Chaty (hostingrip.com)
- prettyPhoto (ridgewaysprayers.co.uk)
- Pricing Table By Supsystic (thesnowcloud.com)
- Prism (nextjs.org)
- Product Hunt (livechatenterprise.com)
- ProseMirror (resend.com, bolt.new, v0.app)
- Pure CSS (docs.rs)
- Pygments (sphinx-doc.org)
- PyScript (paycomonline.net, f5.com, esri.com, cloudinary.com)
- Radio 105 Theme (105.net)
- Railway (macworld.com)
- Rapid Search (diecutsmart.com)
- Raven (plesk.com)
- React (sistemas24h.com, eepurl.com)
- React Native for Web (fecanbaloncesto.com)
- Redis (redis.io)
- Redux (shopee.tw)
- Relevanssi Premium (105.net)
- Responsive Lightbox & Gallery (agrarmonitor.de)
- Rw Partners Manager (mariefrance.fr)
- Sailthru Widget (techcrunch.com)
- Salesforce (nike.com)
- Salesforce Enhanced Web Chat (nike.com)
- Say What (declic.ro)
- scrollbooster (ohmy.bid)
- scrollreveal (foursquare.com)
- search-insights (kyliecosmetics.com, paycomonline.net, algolianet.com)
- SeedGrow (diecutsmart.com)
- Segment (bolt.new, zoominfo.com, cloudinary.com)
- SEOmatic (onesignal.com)
- SeQura (wellbeinn.com)
- Seriously Simple Podcasting (wordpress.org)
- ServiceNow (esri.com, cbsnews.com, suumo.jp)
- shadcn/ui (adtec.ru)
- SharpSpring Ads (marinerschurch.org)
- Shopify Web Components (wellbeinn.com)
- Shoplift (wellbeinn.com, august.com)
- Sign in with Google (google.dev)
- Signals (cloudinary.com)
- Simple CAPTCHA with Cloudflare Turnstile (personalelectrictransport.co.uk)
- Simpletexting Theme Blank (mailgun.net)
- Site Kit by Google (medgenome.com, lecrazyhorseparis.com, biprecherche.com)
- Sitepress Multilingual CMS (tourdesuisse.ch, halledelamachine.fr, biprecherche.com)
- Skrollr (personalelectrictransport.co.uk)
- Slider Revolution (hostingrip.com, persistentcasting.com)
- SnatchBot (sangoma.net)
- Social Snowball (algolianet.com)
- Stackable (niotekint.com)
- Stackable Ultimate Gutenberg Blocks (niotekint.com)
- Store Vantage (admaster.cc, ukrainealarm.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network)
- Substack (pensador.com)
- Sui Blocks (sangoma.net)
- Supabase (supabase.com, bolt.new)
- Support Custom (sangoma.net)
- Surge (anonymised.io, dmac-solutions.net, tradedoubler.com)
- Svelte (ivycityco.com)
- Swell (smashingmagazine.com)
- Swiper (lecrazyhorseparis.com, hinatalife.com, ivycityco.com, arcpublishing.com, sportschau.de)
- Swym Wishlist Plus (ivycityco.com)
- Talkable (august.com)
- Tangiblee (vee-collective.com)
- TanStack Query (github.com)
- Tatari (pushd.com)
- Tawk.to (hostingrip.com)
- Tc 24 (techcrunch.com)
- Tessloff Search Ranking (wasistwas.de)
- Therabody Theme (therabody.eu)
- Tiptap (resend.com, bolt.new, v0.app)
- Totalpoll (inmaricopa.com)
- Tourdesuisse.ch (tourdesuisse.ch)
- Translatepress Multilingual (niotekint.com)
- Trident AB (eufylife.com)
- tRPC (resend.com)
- Ts Poll (saultstemarie.com)
- TypeScript (infura.io, zoominfo.com, nishinippon.co.jp, snapkit.com)
- U-KOMI (hinatalife.com)
- Underscore.js (hostingrip.com, ivycityco.com)
- Universally Language Translation Multilingual Tool (ucu.ac.ug)
- unpkg (cloudinary.com)
- Utiq (chip.de)
- Vapestore (vapestore.co.uk)
- Vercel Speed Insights (vercel.com, nextjs.org, svelte.dev, planalto.gov.br)
- Video.js (marinerschurch.org, cloudinary.com, sbs.com.au, 20min.ch)
- Vidyard (arcpublishing.com)
- Vike (chip.de)
- Vinext (linear.app)
- Visitwidget Filter Plugin (saultstemarie.com)
- Vite (chip.de, programmaticx.ai)
- Vue (saultstemarie.com, kamigame.jp, wpscdn.cn)
- web-vitals (vercel.com, notion.com, clerk.com, nextjs.org, svelte.dev, kyliecosmetics.com, bbc.com, theguardian.com, ghost.org, smashingmagazine.com, v0.app, tourdesuisse.ch, udoym.edu.do, openexo.com, gamerheadlines.com, nintendo-town.fr, saya.pk, vapestore.co.uk, poshhaus.com, diecutsmart.com, crashgate.jp, wellbeinn.com, august.com, therabody.eu, vee-collective.com, ivycityco.com, sistemas24h.com, personalelectrictransport.co.uk, persistentcasting.com, redis.io, jagran.com, sbs.com.au, time.com, irishtimes.com, purepeople.com, foreignaffairs.com, kamigame.jp, value-domain.com, suumo.jp, digimedia.com, uadns.com, podscribe.com, linkplay.com, steaminventoryhelper.com, mux.com, alchemy.com, nike.com, blog.cloudflare.com, f5.com, elle.com, youradchoices.ca)
- Webflow (arcpublishing.com)
- Webpack (elle.com, countryliving.com)
- Webpushr (ucu.ac.ug)
- Website WordPress Template (sangoma.net)
- WhatsApp Business Chat (hostingrip.com, wellbeinn.com, persistentcasting.com)
- Wix eCommerce (aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai)
- Wix.com Website Builder (admaster.cc, ukrainealarm.com, uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network)
- WooCommerce Redsys Gateway v.34.1.0 (sistemas24h.com)
- Woolentor Addons (wasistwas.de)
- Woolentor Addons Pro (wasistwas.de)
- Wootric (pushd.com)
- WordPress Download Manager (ucu.ac.ug)
- WordPress Interactivity API (wordpress.org)
- Wow Carousel For Divi Lite (ridgewaysprayers.co.uk)
- WP Autotrack (saultstemarie.com)
- WP Bootstrap 4 (declic.ro)
- WP Glossary (plesk.com)
- WP Logo Showcase Responsive Slider Slider (biprecherche.com)
- WP Responsive Recent Post Slider (declic.ro)
- WP Show Posts (declic.ro)
- WP Simple Firewall (declic.ro)
- WP-Optimize (feliciadarling.com)
- WP-PageNavi (105.net)
- WPBakery (personalelectrictransport.co.uk)
- Wpdatatables (ucu.ac.ug)
- Wpdm Gutenberg Blocks (ucu.ac.ug)
- Wpfront Scroll Top (declic.ro)
- Wpjobboard (inmaricopa.com)
- Wporg News 2021 (wordpress.org)
- X Pixel (cloudinary.com)
- Xtremepush (irishtimes.com)
- Yii (onesignal.com)
- Yith WooCommerce Ajax Product Filter Premium (ridgewaysprayers.co.uk)
- Yith WooCommerce Request A Quote (niotekint.com)
- YITH WooCommerce Wishlist (ridgewaysprayers.co.uk)
- Yoast SEO Premium (techcrunch.com, declic.ro, thesnowcloud.com, foursquare.com, inmaricopa.com, mariefrance.fr, macworld.com)
- Zod (nextjs.org, programmaticx.ai)
- ZURB Foundation (agrarmonitor.de)

## By site

Each tool's findings with cookies refused, then accepted.

### https://vercel.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.6.0-canary.24  | ✓                   | 16.6.0-canary.24   | ✓                    | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| Payload               | ✓                 | ✓                   | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  |                      | present      |
| Vercel Analytics      | ✓                 | ✓                   | ✓                  |                      | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sift                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Vercel Speed Insights |                   | 0.1.3               |                    | 0.1.3                | unverified   |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://stripe.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React              | ✓                 |                     | ✓                  |                      | present      |
| TanStack Router    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Three.js           | 178               | 178                 | 178                | 178                  | present      |
| core-js            | 3.6.5             | 3.6.5               | 3.6.5              | 3.6.5                | present      |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cart Functionality |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |

### https://linear.app/

Well-known sites, picked by hand, test set.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js           | 1.4.5             |                     | 1.4.5              |                      | present      |
| React             | ✓                 |                     | ✓                  |                      | present      |
| Motion            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MobX              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Zod               | ✓                 |                     | ✓                  |                      | present      |
| Base UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components | 6.1.24            | 6.1.24              | 6.1.24             | 6.1.24               | present      |
| Cloudflare        | ✓                 |                     | ✓                  |                      | present      |
| Google Cloud      | ✓                 |                     | ✓                  |                      | present      |
| PostHog           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints    |                   | ✓                   |                    | ✓                    | out of scope |
| PWA               |                   | ✓                   |                    | ✓                    | out of scope |
| Vinext            |                   | ✓                   |                    | ✓                    | unverified   |

### https://github.com/

Well-known sites, picked by hand, test set.

| Technology      | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React Router    | 8                 | 8                   | 8                  | 8                    | present      |
| Contentful      | ✓                 |                     | ✓                  |                      | present      |
| React           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit             | 1.4.1             | 1.4.1               | 1.4.1              | 1.4.1                | present      |
| Turbo           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TanStack Query  | ✓                 |                     | ✓                  |                      | unverified   |
| Three.js        | 148               | 148                 | 148                | 148                  | present      |
| GSAP            | 3.15.1            | ✓                   | 3.15.1             | ✓                    | present      |
| Zod             | ✓                 |                     | ✓                  |                      | present      |
| detectIncognito | ✓                 |                     | ✓                  |                      | present      |
| Tailwind        | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| GitHub Pages    |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints  |                   | ✓                   |                    | ✓                    | out of scope |
| PWA             |                   | ✓                   |                    | ✓                    | out of scope |
| FullStory       |                   |                     | ✓                  | ✓                    | present      |

### https://www.notion.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             |                      | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  |                      | present      |
| Microsoft Clarity     | ✓                 |                     | ✓                  |                      | present      |
| Amplitude             | ✓                 |                     | ✓                  |                      | present      |
| Marketo               | ✓                 | ✓                   | ✓                  |                      | unverified   |
| Naver Analytics       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Statsig               | ✓                 | 3.33.3              | ✓                  | 3.33.3               | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 | 0.1.3               | ✓                  | 0.1.3                | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  |                      | present      |
| Facebook Pixel        | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  |                      | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | 0.1.106              | present      |
| Metadata.io           | ✓                 |                     | ✓                  |                      | present      |
| Transcend             | ✓                 | 4.31.0              | ✓                  | 4.31.0               | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Podscribe             |                   | ✓                   |                    |                      | unverified   |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://www.figma.com/

Well-known sites, picked by hand, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js             | 15.5.24           | 15.5.24             | 15.5.24            | 15.5.24              | present      |
| Next.js App Router  | ✓                 |                     | ✓                  |                      | present      |
| Sanity              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js              | ✓                 |                     | ✓                  |                      | present      |
| RxJS                | ✓                 |                     | ✓                  |                      | present      |
| JSON3               | ✓                 |                     | ✓                  |                      | present      |
| Ariakit             | ✓                 |                     | ✓                  |                      | unverified   |
| Emotion             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Netlify             | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services | ✓                 |                     | ✓                  |                      | present      |
| Amazon CloudFront   | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google | ✓                 |                     | ✓                  | ✓                    | present      |
| Statsig             | ✓                 | 3.29.1              | ✓                  | 3.29.1               | present      |
| Sentry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vimeo               | ✓                 |                     | ✓                  |                      | present      |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                 |                   | ✓                   |                    | ✓                    | out of scope |

### https://supabase.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.5.1            | 16.5.1              | 16.5.1             | 16.5.1               | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shiki                 | ✓                 |                     | ✓                  |                      | present      |
| cmdk                  | ✓                 |                     | ✓                  |                      | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria            | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | 4.2.4             | ✓                   | 4.2.4              | ✓                    | present      |
| Lucide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Vercel                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 |                     | ✓                  |                      | present      |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  |                      | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | present      |
| Usercentrics          | ✓                 |                     | ✓                  |                      | present      |
| Monaco Editor         |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PostgreSQL            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Supabase              |                   | ✓                   |                    | ✓                    | unverified   |

### https://posthog.com/

Well-known sites, picked by hand, test set.

| Technology      | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Gatsby          | 4.25.9            | 4.25.9              | 4.25.9             | 4.25.9               | present      |
| Strapi          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js         | 3.45.1            | 3.45.1              | 3.45.1             | 3.45.1               | present      |
| Prism           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js          | ✓                 |                     | ✓                  |                      | present      |
| Radix UI        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind        | 3.4.17            | ✓                   | 3.4.17             | ✓                    | present      |
| Webpack         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudinary      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PostHog         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI         |                   | ✓                   |                    | ✓                    | unverified   |
| Naver Analytics |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints  |                   | ✓                   |                    | ✓                    | out of scope |
| PWA             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS             |                   | ✓                   |                    | ✓                    | out of scope |

### https://clerk.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rspack                | ✓                 |                     | ✓                  |                      | present      |
| Vercel                | ✓                 |                     | ✓                  |                      | present      |
| Clerk                 | 6.50.6            | ✓                   | 6.50.6             | ✓                    | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Dub                   | ✓                 |                     | ✓                  |                      | present      |
| Vercel Speed Insights | ✓                 | 0.1.3               | ✓                  | 0.1.3                | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Monaco Editor         |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://resend.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.5.0            | 16.5.0              | 16.5.0             | 16.5.0               | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Three.js           | 149               | 149                 | 149                | 149                  | present      |
| Motion             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js            | 3.49.0            | 3.49.0              | 3.49.0             | 3.49.0               | present      |
| Prism              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| tRPC               | ✓                 |                     | ✓                  |                      | unverified   |
| cmdk               | ✓                 |                     | ✓                  |                      | present      |
| Tiptap             | ✓                 |                     | ✓                  |                      | unverified   |
| ProseMirror        | ✓                 |                     | ✓                  |                      | unverified   |
| Base UI            | ✓                 |                     | ✓                  |                      | present      |
| Radix UI           | ✓                 |                     | ✓                  |                      | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 |                     | ✓                  |                      | present      |
| PostHog            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog            | 7.5.0             | ✓                   | 7.5.0              | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://react.dev/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 15.1.12           | 15.1.12             | 15.1.12            | 15.1.12              | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI           | ✓                 |                     | ✓                  |                      | present      |
| Tailwind           | 3.4.1             | ✓                   | 3.4.1              | ✓                    | present      |
| Webpack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia DocSearch  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Sandpack           |                   |                     |                    |                      | present      |

### https://nextjs.org/docs

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.6.0-canary.24  | ✓                   | 16.6.0-canary.24   | ✓                    | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| Fumadocs              | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prism                 | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Zod                   | ✓                 |                     | ✓                  |                      | unverified   |
| Base UI               | ✓                 | ✓                   | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui             | ✓                 |                     | ✓                  |                      | present      |
| React Aria            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Leafly                |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Vercel Speed Insights |                   | 0.1.3               |                    | 0.1.3                | unverified   |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://docs.astro.build/

Well-known sites, picked by hand, test set.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro             | 7.4.2             | 7.4.2               | 7.4.2              | 7.4.2                | present      |
| Starlight         | 0.42.7            | 0.42.7              | 0.42.7             | 0.42.7               | present      |
| Preact            | ✓                 |                     | ✓                  |                      | unverified   |
| Vite              | ✓                 |                     | ✓                  |                      | present      |
| Rolldown          | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fathom            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia           | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch | ✓                 |                     | ✓                  |                      | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |

### https://tailwindcss.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.2.6            | 16.2.6              | 16.2.6             | 16.2.6               | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shiki              | ✓                 |                     | ✓                  |                      | present      |
| Headless UI        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Heroicons          | ✓                 |                     | ✓                  |                      | unverified   |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia DocSearch  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://vite.dev/

Well-known sites, picked by hand, test set.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| VitePress         | 2.0.0             | ✓                   | 2.0.0              | ✓                    | present      |
| Vue               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Iconify           | ✓                 |                     | ✓                  |                      | present      |
| Vite              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia           | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts      |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS               |                   | ✓                   |                    | ✓                    | out of scope |
| VueUse            |                   |                     |                    |                      | present      |
| Lucide            |                   |                     |                    |                      | present      |
| Simple Icons      |                   |                     |                    |                      | present      |

### https://developer.mozilla.org/

Well-known sites, picked by hand, test set.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Fred           | ✓                 |                     | ✓                  |                      | present      |
| Lit            | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Google Cloud   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fastly         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |
| PWA            |                   | ✓                   |                    | ✓                    | out of scope |
| RSS            |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish        |                   | ✓                   |                    | ✓                    | out of scope |

### https://svelte.dev/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| SvelteKit             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Svelte                | 5                 | 5                   | 5                  | 5                    | present      |
| Vite                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 |                     | ✓                  | ✓                    | present      |
| Vercel Analytics      | ✓                 |                     | ✓                  |                      | present      |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Vercel Speed Insights |                   | 0.1.3               |                    | 0.1.3                | unverified   |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://vuejs.org/

Well-known sites, picked by hand, test set.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| VitePress         | 2.0.0             | ✓                   | 2.0.0              | ✓                    | present      |
| Vue               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts      | ✓                 |                     | ✓                  |                      | present      |
| Vite              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fathom            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia           | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch | ✓                 |                     | ✓                  |                      | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.allbirds.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vue                | 3.5.31            | ✓                   | 3.5.31             | ✓                    | present      |
| Solid              | ✓                 |                     | ✓                  |                      | present      |
| GSAP               | 3.14.2            | ✓                   | 3.14.2             | ✓                    | present      |
| Motion             | ✓                 |                     | ✓                  |                      | present      |
| core-js            | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| jsrsasign          | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts       | ✓                 |                     | ✓                  |                      | present      |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 |                     | ✓                  |                      | present      |
| PayPal             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay           | ✓                 |                     | ✓                  |                      | present      |
| Apple Pay          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Amplitude          | ✓                 |                     | ✓                  |                      | present      |
| Datadog            | 6.22.0            | ✓                   | 6.22.0             | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust           | ✓                 |                     | ✓                  |                      | present      |
| allbirds-theme     |                   | 1.231.12            |                    | 1.231.12             | unverified   |
| Attentive          |                   | ✓                   |                    | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.gymshark.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 15.5.28           | 15.5.28             | 15.5.28            | 15.5.28              | present      |
| Contentful            | ✓                 |                     | ✓                  |                      | present      |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Loop Returns          | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Jotai                 | ✓                 |                     | ✓                  |                      | unverified   |
| Webpack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   | ✓                 |                     | ✓                  | ✓                    | present      |
| Amazon CloudFront     | ✓                 |                     | ✓                  | ✓                    | present      |
| Afterpay              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| mParticle             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia Insights      | ✓                 |                     | ✓                  |                      | present      |
| Dynamic Yield         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog               | 6.7.0             | ✓                   | 6.7.0              | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  | ✓                    | present      |
| Algolia               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intercom              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Braze                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Ads            |                   |                     | ✓                  | ✓                    | present      |
| TikTok Pixel          |                   |                     | ✓                  | ✓                    | present      |
| Google Ads            |                   |                     | ✓                  |                      | present      |
| Pinterest Tag         |                   |                     | ✓                  | ✓                    | present      |
| Reddit Pixel          |                   |                     | ✓                  |                      | present      |
| The Trade Desk        |                   |                     | ✓                  | ✓                    | present      |
| AppLovin              |                   |                     | ✓                  |                      | present      |
| Amazon Webstore       |                   |                     |                    | ✓                    | absent       |
| Linkedin Insight Tag  |                   |                     |                    | ✓                    | absent       |

### https://kyliecosmetics.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nosto                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Global-e              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yotpo Loyalty         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vue                   | 3.5.38            | ✓                   | 3.5.38             | ✓                    | present      |
| Lit                   | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| core-js               | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Instant.page          | 5.2.0             | ✓                   | 5.2.0              | ✓                    | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 |                     | ✓                  |                      | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ip-api                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klarna                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Treasure Data         | ✓                 | 4.1.0               | ✓                  | 4.1.0                | present      |
| Algolia Insights      | ✓                 |                     | ✓                  |                      | present      |
| AB Tasty              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Pinterest Tag         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ShopMy                | ✓                 |                     | ✓                  |                      | present      |
| The Trade Desk        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rakuten Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Firework              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Forter                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | 202504.1.0          | ✓                  | 202504.1.0           | present      |
| Yotpo                 | ✓                 |                     | ✓                  |                      | present      |
| Klaviyo Reviews       | ✓                 |                     | ✓                  |                      | present      |
| Bazaarvoice           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Foursixty             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Attentive             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay              |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag               |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Font Awesome          |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| KYLIE                 |                   | ✓                   |                    | ✓                    | unverified   |
| LazySizes             |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| search-insights       |                   | 2.7.0               |                    | 2.7.0                | unverified   |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://www.nike.com/

Well-known sites, picked by hand, test set.

| Technology                   | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                      | 15.5.11           | 15.5.11             | 15.5.11            | 15.5.11              | present      |
| React                        | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| core-js                      | 3.47.0            | 3.47.0              | 3.47.0             | 3.47.0               | present      |
| Lodash                       | 4.17.21           |                     | 4.17.21            |                      | present      |
| Radix UI                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Emotion                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                      | ✓                 |                     | ✓                  |                      | present      |
| Akamai                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics             | ✓                 | GA4                 | ✓                  |                      | present      |
| New Relic                    | 1.325.1           | ✓                   | 1.325.1            | ✓                    | present      |
| Akamai mPulse                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang                    | 1.792.20          | 1.792.20            | 1.792.20           | 1.792.20             | present      |
| Zipkin                       | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager           | ✓                 | ✓                   | ✓                  |                      | present      |
| Amazon Ads                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel               | 2.9.451           | 2.9.451             | 2.9.451            | ✓                    | present      |
| TikTok Pixel                 | ✓                 | ✓                   | ✓                  |                      | present      |
| Microsoft Advertising        | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Ads                   | ✓                 |                     | ✓                  |                      | present      |
| Pinterest Tag                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel                   | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel                 | ✓                 | ✓                   | ✓                  |                      | present      |
| OpenAI Ads                   | ✓                 | ✓                   | ✓                  |                      | present      |
| The Trade Desk               | ✓                 | ✓                   | ✓                  |                      | present      |
| Campaign Manager 360         | ✓                 |                     | ✓                  |                      | present      |
| Video.js                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Kasada                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai Bot Manager           |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services          |                   | ✓                   |                    | ✓                    | present      |
| Amazon Webstore              |                   | ✓                   |                    |                      | absent       |
| Cart Functionality           |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                   |                   | ✓                   |                    | ✓                    | out of scope |
| Salesforce                   |                   | ✓                   |                    |                      | unverified   |
| Salesforce Enhanced Web Chat |                   | ✓                   |                    |                      | unverified   |
| web-vitals                   |                   |                     |                    | ✓                    | unverified   |

### https://www.ikea.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Svelte             | 5                 | 5                   | 5                  | 5                    | present      |
| js-xss             | ✓                 |                     | ✓                  |                      | present      |
| focus-visible      | ✓                 |                     | ✓                  |                      | present      |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | 9.12.0              | ✓                  | 9.12.0               | present      |
| OneTrust           | ✓                 | 202508.2.0          | ✓                  | 202508.2.0           | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Google Analytics   |                   |                     | ✓                  | ✓                    | present      |
| Google Tag Manager |                   |                     | ✓                  | ✓                    | absent       |

### https://www.etsy.com/

Well-known sites, picked by hand, test set.

| Technology | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Fastly     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DataDome   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3     |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish    |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.theverge.com/

Well-known sites, picked by hand, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                   | 16.3.0            | 16.3.0              | 16.3.0             | 16.3.0               | present      |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress Multisite       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MobX                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                   | 3.36.1            | 3.36.1              | 3.36.1             | 3.36.1               | present      |
| PhotoSwipe                | ✓                 |                     | ✓                  |                      | present      |
| Headless UI               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Fastly                    | ✓                 |                     | ✓                  |                      | present      |
| cdnjs                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Parse.ly                  | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Comscore                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.37.0           | 11.37.0             | 11.37.0            | 11.37.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Criteo                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                | ✓                 |                     | ✓                  |                      | present      |
| Permutive                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp                  | ✓                 |                     | ✓                  |                      | present      |
| Magnite                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Blockthrough              | ✓                 |                     | ✓                  |                      | present      |
| 33Across                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Concert                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable                   | ✓                 |                     | ✓                  |                      | present      |
| Audigent                  | ✓                 |                     | ✓                  |                      | present      |
| Bombora                   | ✓                 |                     | ✓                  |                      | present      |
| Epsilon                   | ✓                 |                     | ✓                  |                      | present      |
| Zephr                     | 1.9.1             |                     | 1.9.1              |                      | present      |
| reCAPTCHA                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                  | ✓                 | 202602.1.0          | ✓                  | 202602.1.0           | present      |
| Coral                     | ✓                 |                     | ✓                  |                      | present      |
| Sailthru                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon ALB                |                   | ✓                   |                    | ✓                    | absent       |
| Amazon ELB                |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services       |                   | ✓                   |                    | ✓                    | absent       |
| AppNexus                  |                   | ✓                   |                    |                      | out of scope |
| blueimp-md5               |                   | 2.19.0              |                    | 2.19.0               | unverified   |
| Index Exchange            |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| OpenX                     |                   | ✓                   |                    |                      | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                  |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                       |                   | ✓                   |                    | ✓                    | out of scope |
| SHE Media                 |                   | ✓                   |                    | ✓                    | absent       |
| Tapad                     |                   | ✓                   |                    |                      | out of scope |
| TripleLift                |                   | ✓                   |                    | ✓                    | out of scope |
| Vox Media                 |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.nytimes.com/

Well-known sites, picked by hand, test set.

| Technology | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| ---------- | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Fastly     | ✓                 | ✓                   | ✓                  | ✓                    | present |
| DataDome   | ✓                 | ✓                   | ✓                  | ✓                    | present |

### https://www.bbc.com/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.2.6            | 16.2.6              | 16.2.6             | 16.2.6               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js              | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| RequireJS            | 2.0.5             | 2.0.5               | 2.0.5              | 2.0.5                | present      |
| styled-components    | 6.1.19            | 6.1.19              | 6.1.19             | 6.1.19               | present      |
| Turbopack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fastly               | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Chartbeat            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cxense               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| mParticle            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optimizely           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SpeedCurve           | ✓                 | 4.5.3               | ✓                  | 4.5.3                | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | 202612100101         | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense       | ✓                 |                     | ✓                  |                      | present      |
| Piano                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sourcepoint          | ✓                 |                     | ✓                  |                      | present      |
| CUE                  |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome         |                   | ✓                   |                    | ✓                    | absent       |
| Fourthwall           |                   | ✓                   |                    | ✓                    | absent       |
| Integral Ad Science  |                   | ✓                   |                    | ✓                    | absent       |
| Kaltura              |                   | ✓                   |                    |                      | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Piano Analytics      |                   | 6.15.2              |                    | 6.15.2               | unverified   |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola              |                   | ✓                   |                    | ✓                    | absent       |
| web-vitals           |                   | ✓                   |                    |                      | unverified   |

### https://www.theguardian.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Svelte             | 5                 | 5                   | 5                  | 5                    | present      |
| Preact             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js            | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| Day.js             | ✓                 |                     | ✓                  |                      | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| Emotion            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Adjust             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Sourcepoint        | ✓                 |                     | ✓                  |                      | present      |
| Cart Functionality |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals         |                   | ✓                   |                    | ✓                    | unverified   |

### https://techcrunch.com/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | 7.1.5             | 7.1.5               | 7.1.5              | 7.1.5                | present      |
| Yoast SEO            | ✓                 | 25.1                | ✓                  | 25.1                 | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.38.0            | 3.38.0              | 3.38.0             | 3.38.0               | present      |
| web-vitals           | 4                 | 4                   | 4                  | 4                    | present      |
| Twemoji              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| iframe-resizer       | ✓                 |                     |                    |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  |                      | present      |
| WordPress VIP        | ✓                 | ✓                   | ✓                  |                      | present      |
| unpkg                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| HubSpot Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly             | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | 202612100101        |                    |                      | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Admiral              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveIntent           | ✓                 | ✓                   |                    |                      | present      |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  |                      | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   |                    |                      | present      |
| HubSpot Forms        | ✓                 |                     | ✓                  |                      | present      |
| Sailthru             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads           |                   | ✓                   |                    | ✓                    | out of scope |
| Bidmatic             |                   | 1.3.4               |                    |                      | out of scope |
| HTTP/3               |                   | ✓                   |                    |                      | out of scope |
| Index Exchange       |                   | ✓                   |                    |                      | out of scope |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic             |                   | ✓                   |                    |                      | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Sailthru Widget      |                   | ✓                   |                    | ✓                    | unverified   |
| Tc 24                |                   | ✓                   |                    | ✓                    | unverified   |
| Yoast SEO Premium    |                   | 25.1                |                    | 25.1                 | unverified   |

### https://www.wired.com/

Well-known sites, picked by hand, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                         | ✓                 |                     | ✓                  |                      | present      |
| Preact                        | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Lit                           | 4.0.6             | 3.1.4               | 4.0.6              | 3.1.4                | present      |
| core-js                       | 3.35.1            | 3.35.1              | 3.35.1             | 3.35.1               | present      |
| web-vitals                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| JSON3                         | ✓                 |                     | ✓                  |                      | present      |
| Google API Client             | ✓                 |                     | ✓                  |                      | present      |
| styled-components             | 6.3.8             | 6.3.8               | 6.3.8              | 6.3.8                | present      |
| Google Fonts                  | ✓                 |                     | ✓                  |                      | absent       |
| Webpack                       | ✓                 |                     | ✓                  |                      | present      |
| Parcel                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Snowplow                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly                      | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Comscore                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Treasure Data                 | ✓                 | 2.2.0               | ✓                  | 2.2.0                | present      |
| DotMetrics                    | ✓                 |                     | ✓                  |                      | present      |
| Boomerang                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag          | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                     | 11.55.0           | 11.55.0             | 11.55.0            | 11.55.0              | present      |
| Amazon Ads                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                    | ✓                 |                     | ✓                  |                      | present      |
| Snap Pixel                    | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Permutive                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| The Trade Desk                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rokt                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Skimlinks                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo Ads                     | ✓                 |                     | ✓                  |                      | present      |
| Trackonomics                  | ✓                 |                     | ✓                  |                      | present      |
| Sophi                         | ✓                 |                     | ✓                  |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| Firework                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FingerprintJS                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Gladly                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Wunderkind                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sailthru                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services     |                   | ✓                   |                    | ✓                    | unverified   |
| Sign in with Google           |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                        |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange                |                   | ✓                   |                    | ✓                    | out of scope |
| Ipsos DotMetrics              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                       |                   | ✓                   |                    | ✓                    | out of scope |
| SWC                           |                   | ✓                   |                    | ✓                    | absent       |
| TripleLift                    |                   | ✓                   |                    | ✓                    | out of scope |

### https://wordpress.org/news/

Well-known sites, picked by hand, test set.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                   | 7.3               | ✓                   | 7.3                | ✓                    | present      |
| Jetpack                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                      | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Nginx                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MySQL                       |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                         |                   | ✓                   |                    | ✓                    | out of scope |
| Seriously Simple Podcasting |                   | 3.18.1              |                    | 3.18.1               | unverified   |
| WordPress Interactivity API |                   | ✓                   |                    | ✓                    | unverified   |
| Wporg News 2021             |                   | ✓                   |                    | ✓                    | unverified   |

### https://ghost.org/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Hugo                 | 0.119.0           | 0.119.0             | 0.119.0            | 0.119.0              | present      |
| Alpine.js            | 3.10.0            | 3.10.0              | 3.10.0             | 3.10.0               | present      |
| Tailwind             | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Netlify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Plausible            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ahrefs Web Analytics | ✓                 |                     | ✓                  |                      | present      |
| Dub                  | ✓                 |                     | ✓                  |                      | present      |
| FirstPromoter        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals           |                   | ✓                   |                    | ✓                    | unverified   |

### https://blog.cloudflare.com/

Well-known sites, picked by hand, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| EmDash                   | ✓                 | 1                   | ✓                  | 1                    | present      |
| React                    | ✓                 |                     | ✓                  | ✓                    | present      |
| Zod                      | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                 | ✓                 |                     | ✓                  | ✓                    | present      |
| Tailwind                 | 4.3.3             | 4.3.3               | 4.3.3              | 4.3.3                | present      |
| Vite                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                 | ✓                 | 202503.1.0          | ✓                  | 202503.1.0           | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Linkedin Insight Tag     |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| Cloudflare Zaraz         |                   |                     | ✓                  | ✓                    | present      |
| web-vitals               |                   |                     |                    | ✓                    | unverified   |

### https://overreacted.io/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 15.4.0-canary.23  | ✓                   | 15.4.0-canary.23   | ✓                    | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | 3.3.5             | ✓                   | 3.3.5              | ✓                    | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Plausible          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.smashingmagazine.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React              | ✓                 |                     | ✓                  |                      | present      |
| Webpack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MailChimp          |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Swell              |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals         |                   | ✓                   |                    | ✓                    | unverified   |

### https://lovable.dev/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  |                      | present      |
| AngularJS            |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |

### https://bolt.new/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React Router          | 7.18.7            | 7.18.7              | 7.18.7             | 7.18.7               | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            |                     | 3.32.2             |                      | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| Tiptap                | ✓                 |                     | ✓                  |                      | unverified   |
| ProseMirror           | ✓                 |                     | ✓                  |                      | unverified   |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| UnoCSS                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google   | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics     | ✓                 |                     | ✓                  |                      | present      |
| Mixpanel              | ✓                 |                     | ✓                  |                      | present      |
| LaunchDarkly          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PostgreSQL            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Segment               |                   | ✓                   |                    | ✓                    | unverified   |
| Supabase              |                   | ✓                   |                    | ✓                    | unverified   |

### https://v0.app/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.6.0-canary.24  | ✓                   | 16.6.0-canary.24   | ✓                    | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| KaTeX                 | ✓                 |                     | ✓                  |                      | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify             | 3.4.17            |                     | 3.4.17             |                      | present      |
| cmdk                  | ✓                 |                     | ✓                  |                      | present      |
| Tiptap                | ✓                 |                     | ✓                  |                      | unverified   |
| ProseMirror           | ✓                 |                     | ✓                  |                      | unverified   |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pusher                | 7.0.3             | ✓                   | 7.0.3              | ✓                    | present      |
| Vercel Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 | 0.1.3               | ✓                  | ✓                    | present      |
| Ahrefs Web Analytics  |                   | ✓                   |                    | ✓                    | absent       |
| Facebook Pixel        |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |
| Contentful            |                   |                     |                    | ✓                    | unverified   |

### https://www.framer.com/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Framer               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shopify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| HubSpot Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Dub                  | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag | ✓                 |                     | ✓                  | ✓                    | present      |
| OpenAI Ads           | ✓                 | 0.1.106             | ✓                  | 0.1.106              | present      |
| DebugBear RUM        |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Pixel       |                   | ✓                   |                    | ✓                    | unverified   |
| Framer 3ee48c3       |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| X Pixel              |                   |                     | ✓                  | ✓                    | present      |
| HTTP/3               |                   |                     |                    | ✓                    | out of scope |
| Podscribe            |                   |                     |                    | ✓                    | unverified   |

### https://webflow.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| Three.js              | 128               | 128                 | 128                | 128                  | present      |
| GSAP                  | 3.15.0            | 3.15.0              | 3.15.0             | 3.15.0               | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Swiper                | 11.2.10           | 11.2.10             | 11.2.10            | 11.2.10              | present      |
| Jetboost              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Marketo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Clearbit              | ✓                 |                     | ✓                  |                      | present      |
| Clay                  | ✓                 |                     | ✓                  |                      | present      |
| Common Room           | ✓                 |                     | ✓                  |                      | present      |
| Intellimize           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PartnerStack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Transcend             | ✓                 | 4.30.3              | ✓                  | 4.30.3               | present      |
| Qualified             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo Forms         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3             |                   | ✓                   |                    | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript              |                   |                     |                    | ✓                    | absent       |
| Python                |                   |                     |                    | ✓                    | out of scope |

### https://guedelon.fr/

Small WordPress sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Plesk              | ✓                 | ✓                   | ✓                  | ✓                    | present |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present |
| WordPress          |                   |                     |                    |                      | present |
| WPML               |                   |                     |                    |                      | present |
| Slider Revolution  |                   |                     |                    |                      | present |
| GSAP               |                   |                     |                    |                      | present |
| React              |                   |                     |                    |                      | present |
| Webpack            |                   |                     |                    |                      | present |
| core-js            |                   |                     |                    |                      | present |
| styled-components  |                   |                     |                    |                      | present |
| Axeptio            |                   |                     |                    |                      | present |
| Google Tag Manager |                   |                     |                    |                      | present |
| YouTube            |                   |                     |                    |                      | present |
| Google Fonts       |                   |                     |                    |                      | present |
| PHP                |                   |                     |                    |                      | present |

### https://105.net/

Small WordPress sites, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                    | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate            | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| Swiper                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lightbox                  | 2.11.3            | ✓                   | 2.11.3             | ✓                    | present      |
| AddToAny                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services       | ✓                 | ✓                   | ✓                  |                      | present      |
| Amazon CloudFront         | ✓                 |                     | ✓                  |                      | present      |
| cdnjs                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                     | ✓                 |                     | ✓                  |                      | present      |
| SAP Customer Data Cloud   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nielsen                   | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MediaElement.js           | ✓                 | 5.1.0               | ✓                  | 5.1.0                | present      |
| Didomi                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| All in One SEO            |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Connexity                 |                   | ✓                   |                    |                      | absent       |
| Kochava                   |                   | ✓                   |                    |                      | unverified   |
| lightbox2                 |                   | 2.11.3              |                    | 2.11.3               | unverified   |
| Mapp                      |                   | ✓                   |                    | ✓                    | unverified   |
| Mediaset Frequencies      |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Radio 105 Theme           |                   | ✓                   |                    | ✓                    | unverified   |
| Relevanssi Premium        |                   | ✓                   |                    | ✓                    | unverified   |
| WP-PageNavi               |                   | 3.0.1               |                    | 3.0.1                | unverified   |

### https://ucu.ac.ug/

Small WordPress sites, holdout.

| Technology                                         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                                          | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Elementor                                          | 4.4.4             | 4.4.4               | 4.4.4              | 4.4.4                | present      |
| All in One SEO                                     | 5.0.7             | ✓                   | 5.0.7              | ✓                    | present      |
| React                                              | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                                             | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                                     | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                                            | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Flatpickr                                          | ✓                 |                     | ✓                  |                      | present      |
| SweetAlert2                                        | ✓                 | 11.6.16             | ✓                  | 11.6.16              | present      |
| jQuery UI                                          | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                                             | 8.4.5             | 8.4.5               | 8.4.5              | 8.4.5                | present      |
| Font Awesome                                       | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Google Fonts                                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                                              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                                   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Matomo                                             | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Tag Manager                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GTranslate                                         | ✓                 |                     | ✓                  |                      | present      |
| Aioseo Eeat                                        |                   | ✓                   |                    | ✓                    | unverified   |
| Aioseo Local Business                              |                   | ✓                   |                    | ✓                    | unverified   |
| Download Manager                                   |                   | ✓                   |                    | ✓                    | unverified   |
| Elementor Header & Footer Builder                  |                   | 2.9.9               |                    | 2.9.9                | unverified   |
| Elementor Pro                                      |                   | ✓                   |                    | ✓                    | unverified   |
| Email Subscribers                                  |                   | ✓                   |                    | ✓                    | unverified   |
| Google Language Translator                         |                   | ✓                   |                    | ✓                    | unverified   |
| Hello Elementor                                    |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                                             |                   | ✓                   |                    | ✓                    | out of scope |
| Jeg Elementor Kit                                  |                   | ✓                   |                    | ✓                    | unverified   |
| Metform                                            |                   | ✓                   |                    | ✓                    | unverified   |
| MonsterInsights                                    |                   | 11.3.1              |                    | 11.3.1               | present      |
| MySQL                                              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                                                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                                     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                                                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                                                |                   | ✓                   |                    | ✓                    | out of scope |
| Translate WordPress                                |                   | 7.0.2               |                    | 7.0.2                | present      |
| Universally Language Translation Multilingual Tool |                   | ✓                   |                    | ✓                    | unverified   |
| Webpushr                                           |                   | ✓                   |                    | ✓                    | unverified   |
| WordPress Download Manager                         |                   | 3.3.83              |                    | 3.3.83               | unverified   |
| Wpdatatables                                       |                   | ✓                   |                    | ✓                    | unverified   |
| Wpdm Gutenberg Blocks                              |                   | ✓                   |                    | ✓                    | unverified   |

### https://tourdesuisse.ch/

Small WordPress sites, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                        | 8.3.38            | 8.3.38              | 8.3.38             | 8.3.38               | present      |
| WordPress                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPML                       | 5.4.2             | 5.4.2               | 5.4.2              | 5.4.2                | present      |
| Smash Balloon              | ✓                 |                     | ✓                  |                      | present      |
| Alpine.js                  | 3.15.11           | 3.15.11             | 3.15.11            | 3.15.11              | present      |
| jQuery                     | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate             | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Swiper                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Plesk                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TikTok Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CleverReach                |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Pixel             |                   | ✓                   | 2.9.451            | ✓                    | present      |
| Google Tag Manager         |                   | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3                     |                   | ✓                   |                    | ✓                    | out of scope |
| Instagram Feed Pro         |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                      |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Ownbit Consent Manager     |                   | ✓                   |                    | ✓                    | present      |
| Sitepress Multilingual CMS |                   | ✓                   |                    | ✓                    | unverified   |
| Tourdesuisse.ch            |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals                 |                   | ✓                   |                    | ✓                    | unverified   |
| core-js                    |                   |                     | 3.32.2             | 3.32.2               | present      |
| Hammer.js                  |                   |                     | 2.0.7              | 2                    | present      |

### https://udoym.edu.do/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                      | 8.4.27            | 8.4.27              | 8.4.27             | 8.4.27               | present      |
| WordPress                | 5.7               | 5.7                 | 5.7                | 5.7                  | present      |
| Contact Form 7           | 5.3.2             | 5.3.2               | 5.3.2              | 5.3.2                | present      |
| Slider Revolution        | ✓                 | 6.3.3               | ✓                  | 6.3.3                | present      |
| Smash Balloon            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                   | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| jQuery Migrate           | 3.3.2             | 3.3.2               | 3.3.2              | 3.3.2                | present      |
| GSAP                     | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Waypoints                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                | 1.12.1            | 1.12.1              | 1.12.1             | 1.12.1               | present      |
| Slick                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Isotope                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| reCAPTCHA                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Betheme                  |                   | ✓                   |                    | ✓                    | unverified   |
| Cf7 Conditional Fields   |                   | ✓                   |                    | ✓                    | unverified   |
| Enllax                   |                   | 1.1.0               |                    | 1.1.0                | unverified   |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| jPlayer                  |                   | 2.5.0               |                    | 2.5.0                | unverified   |
| Masonry                  |                   | ✓                   |                    | ✓                    | present      |
| Max Mega Menu            |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |

### https://hostingrip.com/

Small WordPress sites, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress              | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Elementor              | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | unverified   |
| Contact Form 7         | 6.2.6             | 6.2.6               | 6.2.6              | 6.2.6                | unverified   |
| Slider Revolution      | ✓                 | 6.7.29              | ✓                  | 6.7.29               | unverified   |
| Backbone.js            | 1.6.1             | 1.6.1               | 1.6.1              | 1.6.1                | unverified   |
| jQuery                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate         | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | unverified   |
| GSAP                   | 3.9.1             | ✓                   | 3.9.1              | ✓                    | unverified   |
| core-js                | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | unverified   |
| Popper                 | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Underscore.js          | 1.13.8            | ✓                   | 1.13.8             | ✓                    | unverified   |
| Anime.js               | 3.2.1             | 3.2.1               | 3.2.1              | 3.2.1                | unverified   |
| Micromodal.js          | ✓                 |                     | ✓                  |                      | unverified   |
| jQuery UI              | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | unverified   |
| Owl Carousel           | 2.3.4             | 2.3.4               | 2.3.4              | 2.3.4                | unverified   |
| Bootstrap              | 4.2.1             | 4.2.1               | 4.2.1              | 4.2.1                | unverified   |
| Animate.css            | 3.7.0             |                     | 3.7.0              |                      | unverified   |
| Font Awesome           | 5.15.1            | ✓                   | 5.15.1             | ✓                    | present      |
| Google Fonts           | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| LiteSpeed              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile   | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Tawk.to                | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Amazon Web Services    |                   | ✓                   |                    | ✓                    | unverified   |
| amCharts               |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| Chaty                  |                   | ✓                   |                    | ✓                    | unverified   |
| Elementor Pro          |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| LiteSpeed Cache        |                   | 7.9.5               |                    | 7.9.5                | unverified   |
| MySQL                  |                   | ✓                   |                    | ✓                    | out of scope |
| Phox                   |                   | ✓                   |                    | ✓                    | unverified   |
| Phox Host              |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                    |                   | ✓                   |                    | ✓                    | out of scope |
| Premio Chaty           |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                    |                   | ✓                   |                    | ✓                    | out of scope |
| WhatsApp Business Chat |                   | ✓                   |                    | ✓                    | unverified   |

### https://sangoma.net/

Small WordPress sites, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                  | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO                  | 28.8              | 28.8                | 28.8               | 28.8                 | present      |
| React                      | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                     | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate             | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                    | 3.11.0            | 3.11.0              | 3.11.0             | 3.11.0               | present      |
| Moment.js                  | 2.31.0            | 2.31.0              | 2.31.0             | 2.31.0               | present      |
| Mousetrap                  | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                  | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Instagram Embed            | ✓                 |                     | ✓                  |                      | present      |
| Base UI                    | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Kinsta                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising      | ✓                 |                     | ✓                  |                      | absent       |
| Bitmovin                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Usercentrics               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chatwoot                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms              | ✓                 |                     | ✓                  |                      | present      |
| Calendly                   | ✓                 |                     | ✓                  |                      | present      |
| Linkedin Insight Tag       |                   | ✓                   |                    |                      | present      |
| Moment Timezone            |                   | 0.5.43              |                    | 0.5.43               | unverified   |
| MySQL                      |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                        |                   | ✓                   |                    | ✓                    | out of scope |
| Popup Maker                |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                        |                   | ✓                   |                    | ✓                    | out of scope |
| SnatchBot                  |                   | ✓                   |                    | ✓                    | unverified   |
| Sui Blocks                 |                   | ✓                   |                    | ✓                    | unverified   |
| Support Custom             |                   | ✓                   |                    | ✓                    | unverified   |
| Website WordPress Template |                   | ✓                   |                    | ✓                    | unverified   |
| Goober                     |                   |                     | ✓                  |                      | present      |
| Google Analytics           |                   |                     | ✓                  |                      | present      |
| Hotjar                     |                   |                     | ✓                  |                      | present      |
| HubSpot Analytics          |                   |                     | ✓                  |                      | present      |
| LinkedIn Insight Tag       |                   |                     | ✓                  | ✓                    | present      |
| Google Ads                 |                   |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner      |                   |                     | ✓                  |                      | present      |

### https://openexo.com/

Small WordPress sites, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 |                     | ✓                  |                      | present      |
| React                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                  | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Tailwind                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vite                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| PostHog                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Crazy Egg                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel           | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads              | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner    | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Chat             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms            | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Laravel                  |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |

### https://marinerschurch.org/

Small WordPress sites, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO                 | 29.1              | 29.1                | 29.1               | 29.1                 | present      |
| WP Rocket                 | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| Smash Balloon             | ✓                 | 6.19.0              | ✓                  | 6.19.0               | present      |
| React                     | ✓                 |                     | ✓                  |                      | present      |
| jQuery                    | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js                   | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| AOS                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| js-cookie                 | ✓                 |                     | ✓                  |                      | present      |
| Slick                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FancyBox                  | 3.5.7             | 3.5.7               | 3.5.7              | 3.5.7                | present      |
| Tailwind                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Crazy Egg                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel                | ✓                 |                     | ✓                  |                      | present      |
| StackAdapt                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Buttonizer                |                   | ✓                   |                    | ✓                    | present      |
| Cloudflare Bot Management |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| Mariners                  |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Plyr                      |                   | ✓                   |                    | ✓                    | unverified   |
| Popup Builder             |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                       |                   | ✓                   |                    | ✓                    | out of scope |
| SharpSpring               |                   | ✓                   |                    | ✓                    | present      |
| SharpSpring Ads           |                   | ✓                   |                    | ✓                    | unverified   |
| Video.js                  |                   | ✓                   |                    | ✓                    | unverified   |
| WP Engine                 |                   | ✓                   | ✓                  | ✓                    | present      |

### https://gamerheadlines.com/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Rank Math                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Gamerheadlines           |                   | ✓                   |                    | ✓                    | unverified   |
| Gh Gta6 Hub              |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Polylang                 |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |

### https://dirxion.com/

Small WordPress sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rank Math             | ✓                 |                     | ✓                  | ✓                    | present      |
| GSAP                  | 3.13.0            | 3.13.0              | 3.13.0             | 3.13.0               | present      |
| core-js               | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Twemoji               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Splide                | ✓                 | 4.1.4               | ✓                  | 4.1.4                | present      |
| Font Awesome          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ionicons              | ✓                 |                     | ✓                  |                      | unverified   |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WP Engine             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Bricks                |                   | ✓                   |                    | ✓                    | present      |
| Facebook Pixel        |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                   |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |

### https://medgenome.com/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor                | 4.4.4             | 4.4.4               | 4.4.4              | 4.4.4                | present      |
| Yoast SEO                | 29.1              | 29.1                | 29.1               | 29.1                 | present      |
| Contact Form 7           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                    | ✓                 |                     | ✓                  |                      | present      |
| jQuery                   | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate           | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js                  | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Twemoji                  | ✓                 | ✓                   |                    |                      | present      |
| DOMPurify                | 3.5.1             |                     | 3.5.1              |                      | present      |
| jQuery UI                | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                   | 8.4.5             | 8.4.5               | 8.4.5              | 8.4.5                | present      |
| Bootstrap                | 4.0.0             |                     | 4.0.0              |                      | present      |
| Goober                   | ✓                 |                     | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WP Engine                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity        | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| HubSpot Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ZoomInfo                 | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| reCAPTCHA                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Chat             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms            | ✓                 |                     | ✓                  |                      | present      |
| Astra                    |                   | ✓                   |                    | ✓                    | present      |
| Astra Addon              |                   | ✓                   |                    | ✓                    | unverified   |
| Elementor Pro            |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| HubSpot WordPress plugin |                   | 11.3.85             |                    | 11.3.85              | unverified   |
| LiteSpeed                |                   | ✓                   |                    | ✓                    | unverified   |
| LiteSpeed Cache          |                   | 7.9.5               |                    | 7.9.5                | unverified   |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit                 |                   | 1.194.0             |                    | 1.194.0              | present      |
| Site Kit by Google       |                   | 1.194.0             |                    | 1.194.0              | unverified   |
| Facebook Pixel           |                   |                     |                    | ✓                    | unverified   |

### https://declic.ro/

Small WordPress sites, test set.

| Technology                       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails                    | ✓                 |                     | ✓                  |                      | present      |
| WordPress                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO                        | ✓                 | 29.1                | ✓                  | 29.1                 | present      |
| Contact Form 7                   | 6.2.6             | 6.2.6               | 6.2.6              | ✓                    | present      |
| jQuery                           | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                   | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                          | 3.48.0            | 3.48.0              | 3.48.0             | 3.48.0               | present      |
| Waypoints                        | ✓                 |                     | ✓                  |                      | present      |
| Slick                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap                        | 4.1.3             | 4.1.3               | 4.1.3              | 4.1.3                | present      |
| Font Awesome                     | 5.14.0            | 5.14.0              | 5.14.0             | 5.14.0               | present      |
| Cloudflare                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Advanced Ads                     |                   | ✓                   |                    | ✓                    | unverified   |
| Declic Child                     |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                       |                   | ✓                   |                    | ✓                    | out of scope |
| Page Links To                    |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                   |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                              |                   | ✓                   |                    | ✓                    | out of scope |
| Say What                         |                   | ✓                   |                    | ✓                    | unverified   |
| WP Bootstrap 4                   |                   | ✓                   |                    | ✓                    | unverified   |
| WP Responsive Recent Post Slider |                   | ✓                   |                    | ✓                    | unverified   |
| WP Show Posts                    |                   | ✓                   |                    | ✓                    | unverified   |
| WP Simple Firewall               |                   | ✓                   |                    | ✓                    | unverified   |
| Wpfront Scroll Top               |                   | ✓                   |                    | ✓                    | unverified   |
| Yoast SEO Premium                |                   | 29.1                |                    |                      | unverified   |

### https://thesnowcloud.com/

Small WordPress sites, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                  | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO                  | 9.2.1             |                     | 9.2.1              |                      | present      |
| jQuery                     | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate             | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                    | 3.48.0            | 3.48.0              | 3.48.0             | 3.48.0               | present      |
| Font Awesome               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Business Field             |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                      |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Page Links To              |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                        |                   | ✓                   |                    | ✓                    | out of scope |
| Pricing Table By Supsystic |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                        |                   | ✓                   |                    | ✓                    | out of scope |
| Yoast SEO Premium          |                   | 9.2.1               |                    | 9.2.1                | unverified   |

### https://agrarmonitor.de/

Small WordPress sites, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                     | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO                     | 28.0              | 28.0                | 28.0               | 28.0                 | present      |
| jQuery                        | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                       | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Underscore.js                 | 1.13.8            |                     | 1.13.8             |                      | present      |
| js-cookie                     | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify                     | 3.3.1             |                     | 3.3.1              |                      | present      |
| Animate.css                   | 3.5.1             |                     | 3.5.1              |                      | present      |
| Font Awesome                  | 7.2.0             | ✓                   | 7.2.0              | ✓                    | present      |
| cdnjs                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Matomo                        | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads                    | ✓                 |                     | ✓                  |                      | present      |
| Complianz                     | 7.5.0             | 7.5.0               | 7.5.0              | 7.5.0                | present      |
| Amazon S3                     |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services           |                   | ✓                   |                    | ✓                    | absent       |
| Beaver Builder                |                   | ✓                   |                    | ✓                    | unverified   |
| Contact Form 7                |                   | ✓                   |                    | ✓                    | present      |
| foundicons                    |                   | 3.0.0               |                    | 3.0.0                | unverified   |
| Google Fonts                  |                   | ✓                   |                    | ✓                    | absent       |
| Masonry                       |                   | 4.2.2               |                    | 4.2.2                | present      |
| MySQL                         |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| PayU Payment                  |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| Responsive Lightbox & Gallery |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| ZURB Foundation               |                   | ✓                   |                    | ✓                    | unverified   |

### https://halledelamachine.fr/

Small WordPress sites, holdout.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                        | 8.5               | 8.5                 | 8.5                | 8.5                  | present      |
| WordPress                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPML                       | 4.6.4             | 4.6.4               | 4.6.4              | 4.6.4                | present      |
| jQuery                     | 3.6.4             | 3.6.4               | 3.6.4              | 3.6.4                | present      |
| Flickity                   | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Masonry                    | ✓                 | 4.2.2               | ✓                  | 4.2.2                | present      |
| Google Fonts               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics           | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Matomo                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Halledelamachine2023       |                   | ✓                   |                    | ✓                    | unverified   |
| jQuery Migrate             |                   | ✓                   |                    | ✓                    | present      |
| MySQL                      |                   | ✓                   |                    | ✓                    | out of scope |
| Normalize.css              |                   | ✓                   |                    | ✓                    | unverified   |
| PWA                        |                   | ✓                   |                    | ✓                    | out of scope |
| Sitepress Multilingual CMS |                   | ✓                   |                    | ✓                    | unverified   |

### https://pratico-pratiques.com/

Small WordPress sites, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO            | 28.7              | 28.7                | 28.7               | 28.7                 | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.39.0            | 3.39.0              | 3.39.0             | 3.39.0               | present      |
| ScrollMagic          | 2.0.8             | 2.0.8               | 2.0.8              | 2.0.8                | present      |
| Slick                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap            | 4.6.0             | 4.6.0               | 4.6.0              | 4.6.0                | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js            | 10.18.0           | 10.18.0             | 10.18.0            | 10.18.0              | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Admiral              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brevo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads           |                   | ✓                   |                    | ✓                    | out of scope |
| Bidmatic             |                   | 1.3.4               |                    | 1.3.4                | absent       |
| Contact Form 7       |                   | ✓                   |                    | ✓                    | present      |
| GSAP                 |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |

### https://nintendo-town.fr/

Small WordPress sites, holdout.

| Technology       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPBakery         | 9.2               | 9.2                 | 9.2                | 9.2                  | present      |
| core-js          | 3.19.1            | 3.19.1              | 3.19.1             | 3.19.1               | present      |
| vanilla-lazyload | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pubstack         | ✓                 |                     | ✓                  |                      | present      |
| Equativ          | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics |                   | GA4                 |                    | GA4                  | absent       |
| ID5              |                   | ✓                   |                    | ✓                    | out of scope |
| LiteSpeed        |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed Cache  |                   | 7.9.5               |                    | 7.9.5                | unverified   |
| MySQL            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph       |                   | ✓                   |                    | ✓                    | out of scope |
| PHP              |                   | ✓                   |                    | ✓                    | out of scope |
| RSS              |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite          |                   | ✓                   |                    | ✓                    | out of scope |
| Smart Ad Server  |                   | ✓                   |                    | ✓                    | present      |
| Teads            |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals       |                   | ✓                   |                    | ✓                    | unverified   |

### https://saultstemarie.com/

Small WordPress sites, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO                 | 29.1              | 29.1                | 29.1               | 29.1                 | present      |
| Slider Revolution         | ✓                 | 6.8.2               | ✓                  | 6.8.2                | present      |
| jQuery                    | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate            | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| GSAP                      | 3.14.2            | 3.14.2              | 3.14.2             | 3.14.2               | present      |
| core-js                   | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Modernizr                 | 3.12.0            |                     | 3.12.0             |                      | present      |
| Twemoji                   | ✓                 | ✓                   |                    |                      | present      |
| Swiper                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WP Engine                 | ✓                 | ✓                   |                    | ✓                    | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pinterest Tag             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vimeo                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| UserWay                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Avada                     |                   | ✓                   |                    | ✓                    | unverified   |
| Avada Child Theme         |                   | ✓                   |                    | ✓                    | unverified   |
| Events Calendar Pro       |                   | ✓                   |                    | ✓                    | unverified   |
| Fusion Builder            |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                       |                   | ✓                   |                    | ✓                    | out of scope |
| The Events Calendar       |                   | ✓                   |                    | ✓                    | present      |
| Ts Poll                   |                   | ✓                   |                    | ✓                    | unverified   |
| Visitwidget Filter Plugin |                   | ✓                   |                    | ✓                    | unverified   |
| Vue                       |                   | 2.7.9               |                    | 2.7.9                | unverified   |
| WP Autotrack              |                   | ✓                   |                    | ✓                    | unverified   |

### https://fecanbaloncesto.com/

Small WordPress sites, test set.

| Technology                     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor                      | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Yoast SEO                      | 29.1              | 29.1                | 29.1               | 29.1                 | present      |
| WP Rocket                      | 3.24.4            | 3.24.4              | 3.24.4             | 3.24.4               | present      |
| React                          | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| Backbone.js                    | 1.6.1             | 1.6.1               | 1.6.1              | 1.6.1                | present      |
| jQuery                         | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                 | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                        | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Underscore.js                  | 1.13.8            | ✓                   | 1.13.8             | ✓                    | present      |
| Mousetrap                      | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                      | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Slick                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                         | 8.4.5             | 8.4.5               | 8.4.5              | 8.4.5                | present      |
| Webpack                        | ✓                 |                     | ✓                  |                      | present      |
| Apache HTTP Server             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CookieYes                      | ✓                 | 3.6.0               | ✓                  | 3.6.0                | present      |
| Elementor Pro                  |                   | ✓                   |                    | ✓                    | unverified   |
| Federacion Cantabra Baloncesto |                   | ✓                   |                    | ✓                    | unverified   |
| Font Awesome                   |                   | ✓                   |                    | ✓                    | present      |
| Hello Elementor                |                   | ✓                   |                    | ✓                    | present      |
| MySQL                          |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                     |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                 |                   | ✓                   |                    | ✓                    | out of scope |
| React Native for Web           |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                            |                   | ✓                   |                    | ✓                    | out of scope |

### https://feliciadarling.com/

Small WordPress sites, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                     | 8.3.38            | 8.3.38              | 8.3.38             | 8.3.38               | present      |
| WordPress               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate          | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MailChimp               |                   | ✓                   |                    | ✓                    | unverified   |
| MailChimp for WordPress |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                   |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| WP-Optimize             |                   | ✓                   |                    | ✓                    | unverified   |

### https://lecrazyhorseparis.com/

Small WordPress sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| vanilla-lazyload   | ✓                 |                     | ✓                  |                      | present      |
| Nginx              | 1.22.1            | 1.22.1              | 1.22.1             | 1.22.1               | present      |
| Google Fonts       |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed          |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed Cache    |                   | 7.9.5               |                    | 7.9.5                | present      |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| Polylang           |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit           |                   | 1.194.0             |                    | 1.194.0              | present      |
| Site Kit by Google |                   | 1.194.0             |                    | 1.194.0              | unverified   |
| Swiper             |                   | ✓                   |                    | ✓                    | unverified   |

### https://saya.pk/

Shopify and WooCommerce stores, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.6.0             | 1.12.0              | 3.6.0              | 1.12.0               | present      |
| core-js                 | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Day.js                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                  | 11.1.1            | 11.1.1              | 11.1.1             | 11.1.1               | present      |
| PhotoSwipe              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Mailchimp               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| BugSnag                 |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| D.Engage                |                   | ✓                   |                    | ✓                    | present      |
| Handlebars              |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| IPinfo                  |                   | ✓                   |                    | ✓                    | unverified   |
| Kalles                  |                   | 4.2.2               |                    | 4.2.2                | unverified   |
| Masonry                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| TikTok Pixel            |                   | ✓                   |                    | ✓                    | absent       |
| web-vitals              |                   | ✓                   |                    | ✓                    | unverified   |

### https://wyze.com/

Shopify and WooCommerce stores, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 |                     | ✓                  |                      | present      |
| Vue                   | 3.5.44            | ✓                   | 3.5.44             | ✓                    | present      |
| Lit                   | 2.8.0             | 2.8.0               | 2.8.0              | 2.8.0                | present      |
| core-js               | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Day.js                | ✓                 |                     | ✓                  |                      | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| Splide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Recharge              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay              | ✓                 | ✓                   | ✓                  |                      | present      |
| Apple Pay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Intelligems           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rollbar               | 2.26.4            |                     | 2.26.4             |                      | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Osano                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews       | ✓                 |                     | ✓                  |                      | present      |
| Bazaarvoice           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Weglot                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag               |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Dawn                  |                   | 10.0.0              |                    | 10.0.0               | unverified   |
| Google Tag Manager    |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://comfrt.com/

Shopify and WooCommerce stores, holdout.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Lit                 | 2.8.0             | 2.8.0               | 2.8.0              | 2.8.0                | present      |
| core-js             | 3.50.0            | 3.50.0              | 3.43.0             | 3.43.0               | present      |
| Tailwind            | 3.2.4             | ✓                   | 3.2.4              | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Snowplow            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FullStory           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Northbeam           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| mParticle           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AppsFlyer           | ✓                 | 0.0.70              | ✓                  | ✓                    | present      |
| Algolia Insights    | ✓                 |                     | ✓                  |                      | present      |
| Datadog             | 7.19.0            | ✓                   | 7.19.0             | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TikTok Pixel        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads          | ✓                 |                     | ✓                  |                      | present      |
| X Pixel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rokt                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| tvScientific        | ✓                 |                     | ✓                  |                      | present      |
| AppLovin            | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RTB House           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Osano               | ✓                 | ✓                   | ✓                  | 2026.12.4            | present      |
| Amazon S3           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | absent       |
| Angler AI           |                   | ✓                   |                    | ✓                    | unverified   |
| AppNexus            |                   | ✓                   |                    | ✓                    | out of scope |
| AvantLink           |                   | ✓                   |                    | ✓                    | unverified   |
| Black Crow          |                   | ✓                   |                    | ✓                    | present      |
| BlokID              |                   | ✓                   |                    | ✓                    | present      |
| Facebook Pixel      |                   | ✓                   |                    | ✓                    | unverified   |
| ID5                 |                   | ✓                   |                    | ✓                    | absent       |
| Keen-Slider         |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| Recart              |                   | ✓                   |                    | ✓                    | present      |
| Wair                |                   | 4.64.18             |                    | ✓                    | present      |

### https://vapestore.co.uk/

Shopify and WooCommerce stores, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Micromodal.js         | ✓                 |                     | ✓                  |                      | present      |
| Swiper                | 11.1.4            | 11.1.4              | 11.1.4             | 11.1.4               | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay              | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Cookiebot             | ✓                 | 2.153.0             | ✓                  | 2.153.0              | present      |
| Judge.me              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag               |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Cookie Control        |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Mastercard            |                   | ✓                   |                    | ✓                    | out of scope |
| Ometria               |                   | ✓                   |                    | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Trustpilot            |                   | ✓                   |                    | ✓                    | present      |
| Vapestore             |                   | 1.0.0               |                    | 1.0.0                | unverified   |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |
| Seal Subscriptions    |                   |                     |                    | ✓                    | present      |
| Tagalys               |                   |                     |                    |                      | present      |
| Appstle Loyalty       |                   |                     |                    |                      | present      |
| AgeChecked            |                   |                     |                    |                      | present      |
| Adtraction            |                   |                     |                    |                      | present      |
| jQuery                |                   |                     |                    |                      | present      |

### https://poshhaus.com/

Shopify and WooCommerce stores, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay              | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| American Express      |                   | ✓                   |                    | ✓                    | out of scope |
| Apple Pay             |                   | ✓                   |                    | ✓                    | unverified   |
| Calendly              |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Google Pay            |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Instant.page          |                   | 5.2.0               |                    | 5.2.0                | unverified   |
| Mastercard            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag         |                   | ✓                   |                    | ✓                    | present      |
| PoshHaus Luxe         |                   | 1.0.35              |                    | 1.0.35               | unverified   |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Visa                  |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |
| Microsoft Advertising |                   |                     |                    |                      | present      |
| OverlayScrollbars     |                   |                     |                    |                      | present      |
| BugSnag               |                   |                     |                    | 7.22.2               | unverified   |

### https://diecutsmart.com/

Shopify and WooCommerce stores, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Day.js                 | ✓                 |                     | ✓                  |                      | present      |
| detectIncognito        | ✓                 |                     | ✓                  |                      | present      |
| Swiper                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GLightbox              | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay               | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity      | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Absquar-Diecutsmart    |                   | 4.0.0               |                    | 4.0.0                | unverified   |
| BugSnag                |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| Rapid Search           |                   | ✓                   |                    | ✓                    | unverified   |
| SeedGrow               |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals             |                   | ✓                   |                    |                      | unverified   |
| WhatsApp Business Chat |                   | ✓                   |                    | ✓                    | present      |

### https://crashgate.jp/

Shopify and WooCommerce stores, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress               | ✓                 |                     | ✓                  |                      | present      |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                 | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Micromodal.js           | ✓                 |                     | ✓                  |                      | present      |
| Swiper                  | 11.2.10           | 11.0.5              | 11.2.10            | 11.0.5               | present      |
| styled-components       | 5.3.9             | 5.3.9               | 5.3.9              | 5.3.9                | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Microsoft Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| Yahoo! JAPAN Ads        | ✓                 |                     | ✓                  |                      | present      |
| Judge.me                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | absent       |
| BSS Commerce            |                   | ✓                   |                    |                      | unverified   |
| BugSnag                 |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Channel.io              |                   | ✓                   |                    | ✓                    | unverified   |
| Cornerstone             |                   | 3.0.0               |                    | 3.0.0                | unverified   |
| ecbeing                 |                   | ✓                   |                    | ✓                    | unverified   |
| Fastly                  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals              |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon S3               |                   |                     |                    | ✓                    | unverified   |
| Powerful Form           |                   |                     |                    | ✓                    | unverified   |

### https://wellbeinn.com/

Shopify and WooCommerce stores, holdout.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                 | ✓                 |                     | ✓                  |                      | present      |
| core-js                | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| PhotoSwipe             | ✓                 |                     | ✓                  |                      | present      |
| Flickity               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                 | ✓                 |                     | ✓                  |                      | present      |
| Webpack                | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | absent       |
| Microsoft Clarity      | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| VWO                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intelligems            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Taboola                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Klaviyo Reviews        | ✓                 |                     | ✓                  |                      | present      |
| Judge.me               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay               |                   | ✓                   |                    | ✓                    | unverified   |
| American Express       |                   | ✓                   |                    | ✓                    | out of scope |
| BugSnag                |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| Concept                |                   | 6.0.2               |                    | 6.0.2                | unverified   |
| Google Pay             |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| Instant.page           |                   | 5.2.0               |                    | 5.2.0                | unverified   |
| Mastercard             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag          |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| SeQura                 |                   | ✓                   |                    | ✓                    | unverified   |
| Shopify Web Components |                   | ✓                   |                    | ✓                    | unverified   |
| Shoplift               |                   | ✓                   |                    | ✓                    | unverified   |
| TikTok Pixel           |                   | ✓                   |                    | ✓                    | absent       |
| Visa                   |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals             |                   | ✓                   |                    | ✓                    | unverified   |
| WhatsApp Business Chat |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services    |                   |                     |                    | ✓                    | unverified   |

### https://pushd.com/

Shopify and WooCommerce stores, holdout.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shopify                     | ✓                 |                     | ✓                  |                      | present      |
| jQuery                      | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| GSAP                        | 3.13.0            | 3.13.0              | 3.13.0             | 3.13.0               | present      |
| core-js                     | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| web-vitals                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                      | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts                | ✓                 |                     | ✓                  |                      | present      |
| Adobe Fonts                 | ✓                 |                     | ✓                  |                      | present      |
| Webpack                     | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services         | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Amazon CloudFront           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| LogRocket                   | ✓                 |                     | ✓                  |                      | present      |
| VWO                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Airbrake                    | ✓                 |                     | ✓                  |                      | present      |
| Pingdom RUM                 | ✓                 | 1.4.1               | ✓                  | 1.4.1                | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Amazon Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel              | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pinterest Tag               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel                  | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads                  | ✓                 | 0.1.106             | ✓                  | 0.1.106              | present      |
| AppLovin                    | ✓                 |                     | ✓                  |                      | present      |
| Nextdoor Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cookiebot                   | ✓                 | 2.153.0             | ✓                  | 2.153.0              | present      |
| Klaviyo                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3                   |                   | ✓                   |                    | ✓                    | absent       |
| BigDataCloud IP Geolocation |                   | ✓                   |                    | ✓                    | present      |
| Bootstrap                   |                   | 3.3.7               |                    | 3.3.7                | unverified   |
| Cart Functionality          |                   | ✓                   |                    | ✓                    | out of scope |
| Cookie Control              |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                      |                   | ✓                   |                    | ✓                    | out of scope |
| Impact                      |                   | ✓                   |                    | ✓                    | unverified   |
| Klaviyo Customer Hub        |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| Phusion Passenger           |                   | ✓                   |                    | ✓                    | present      |
| Podscribe                   |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                         |                   | ✓                   |                    | ✓                    | out of scope |
| Ruby                        |                   | ✓                   |                    | ✓                    | out of scope |
| Wootric                     |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Webstore             |                   |                     |                    | ✓                    | absent       |
| Tatari                      |                   |                     |                    | ✓                    | unverified   |

### https://august.com/

Shopify and WooCommerce stores, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Solid               | ✓                 |                     | ✓                  |                      | present      |
| Preact              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Knockout.js         | 3.5.0             | 3.5.0               | 3.5.0              | 3.5.0                | present      |
| jQuery              | 2.2.4             | 2.2.4               | 2.2.4              | 2.2.4                | present      |
| core-js             | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| AOS                 | ✓                 | 2.3.1               | ✓                  | 2.3.1                | present      |
| Slick               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper              | 11.2.10           | 11.2.10             | 11.2.10            | 11.2.10              | present      |
| Owl Carousel        | ✓                 |                     | ✓                  |                      | present      |
| Tailwind            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober              | ✓                 |                     | ✓                  |                      | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Affirm              | ✓                 | 2                   | ✓                  | 2                    | present      |
| Shop Pay            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics    | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity   | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| VWO                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel      | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Ketch               | 2.12              | ✓                   | 2.12               | ✓                    | present      |
| Greenhouse          | ✓                 |                     | ✓                  |                      | present      |
| Bazaarvoice         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay            |                   | ✓                   |                    | ✓                    | unverified   |
| Alpine.js           |                   | ✓                   |                    | ✓                    | present      |
| Amazon Pay          |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon S3           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag             |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Bunny CDN           |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality  |                   | ✓                   |                    | ✓                    | out of scope |
| Extend              |                   | 1                   |                    | 1                    | present      |
| freezeframe         |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| jquery.form         |                   | 3.32                |                    | 3.32                 | unverified   |
| Launch              |                   | 2.6.4               |                    | 2.6.4                | unverified   |
| Onsen UI            |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| Riskified           |                   | ✓                   |                    | ✓                    | present      |
| Shoplift            |                   | ✓                   |                    | ✓                    | unverified   |
| Statsig             |                   | 3.14.1              |                    | 3.14.1               | present      |
| Talkable            |                   | 5.3.10              |                    | 5.3.10               | unverified   |
| UpSellit            |                   | ✓                   |                    | ✓                    | present      |
| web-vitals          |                   | ✓                   |                    | ✓                    | unverified   |

### https://therabody.eu/

Shopify and WooCommerce stores, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery               | 3.6.4             | 3.6.4               | 3.6.4              | 3.6.4                | present      |
| core-js              | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Slick                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper               | 11.2.6            | ✓                   | 11.2.6             | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| FullStory            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Pinterest Tag        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Reddit Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ShopMy               | ✓                 |                     | ✓                  |                      | present      |
| Campaign Manager 360 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| iSpot.tv             | ✓                 |                     | ✓                  |                      | present      |
| OneTrust             | ✓                 | 202605.1.0          | ✓                  | 202605.1.0           | present      |
| Yotpo                | ✓                 |                     | ✓                  |                      | present      |
| UserWay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Webstore      |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag              |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality   |                   | ✓                   |                    | ✓                    | out of scope |
| Digioh               |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Riskified            |                   | ✓                   |                    | ✓                    | present      |
| Therabody Theme      |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals           |                   | ✓                   |                    |                      | unverified   |

### https://hinatalife.com/

Shopify and WooCommerce stores, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | ✓                 |                     | ✓                  |                      | present      |
| core-js                 | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Day.js                  | ✓                 |                     | ✓                  |                      | present      |
| Micromodal.js           | ✓                 |                     | ✓                  |                      | present      |
| Swiper                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Splide                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components       | 5.3.9             | 5.3.9               | 5.3.9              | 5.3.9                | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 |                     | ✓                  |                      | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 |                     | ✓                  | ✓                    | present      |
| Apple Pay               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Sentry                  | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Plyr                    | 3.6.7             | ✓                   | 3.6.7              | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Channel.io              |                   | ✓                   |                    | ✓                    | unverified   |
| Dawn                    |                   | 15.4.1              |                    | 15.4.1               | unverified   |
| jQuery                  |                   | 3.1.0               |                    | 3.1.0                | present      |
| Masonry                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| TikTok Pixel            |                   | ✓                   |                    | ✓                    | absent       |
| U-KOMI                  |                   | ✓                   |                    | ✓                    | unverified   |

### https://vee-collective.com/

Shopify and WooCommerce stores, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js              | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Zod                  | ✓                 |                     | ✓                  |                      | present      |
| js-xss               | ✓                 |                     | ✓                  |                      | present      |
| Swiper               | 11.2.10           | 11.2.10             | 11.2.10            | 11.2.10              | present      |
| Tailwind             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober               | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts         | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elevar               | ✓                 |                     | ✓                  |                      | present      |
| ShopMy               | ✓                 |                     | ✓                  |                      | present      |
| Gorgias              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews      | ✓                 |                     | ✓                  |                      | present      |
| Judge.me             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| BugSnag              |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Exhibit              |                   | 1.1.0               |                    | 1.1.0                | unverified   |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Klaviyo Customer Hub |                   | ✓                   |                    | ✓                    | unverified   |
| libphonenumber       |                   | ✓                   |                    | ✓                    | unverified   |
| libphonenumber-js    |                   | 1.12.31             |                    | 1.12.31              | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Tangiblee            |                   | ✓                   |                    | ✓                    | unverified   |
| Varify               |                   | ✓                   |                    | ✓                    | present      |
| web-vitals           |                   | ✓                   |                    | ✓                    | unverified   |
| Hotjar               |                   |                     | ✓                  |                      | present      |
| Facebook Pixel       |                   |                     | 2.9.451            | ✓                    | present      |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| Pinterest Tag        |                   |                     |                    | ✓                    | unverified   |

### https://ivycityco.com/

Shopify and WooCommerce stores, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Global-e                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js                 | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Zod                     | ✓                 |                     | ✓                  |                      | present      |
| Mustache.js             | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| detectIncognito         | ✓                 |                     | ✓                  |                      | present      |
| Swiper                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Tailwind                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 |                     | ✓                  |                      | present      |
| PayPal                  | ✓                 |                     | ✓                  |                      | present      |
| Venmo                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Visually                | ✓                 |                     | ✓                  |                      | present      |
| Sentry                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| Elevar                  | ✓                 |                     | ✓                  |                      | present      |
| ShopMy                  | ✓                 |                     | ✓                  |                      | present      |
| Tolstoy                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Forter                  | ✓                 |                     | ✓                  |                      | present      |
| Klaviyo Reviews         | ✓                 |                     | ✓                  |                      | present      |
| Okendo                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| accessiBe               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | absent       |
| Azure Edge Network      |                   | ✓                   |                    | ✓                    | absent       |
| Backbone.js             |                   | ✓                   |                    | ✓                    | unverified   |
| BugSnag                 |                   | 7.22.2              |                    | 7.22.2               | unverified   |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Dusk                    |                   | 2.4.0               |                    | 2.4.0                | unverified   |
| Font Awesome            |                   | ✓                   |                    | ✓                    | absent       |
| Foursixty               |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Klaviyo Forms           |                   | ✓                   |                    | ✓                    | unverified   |
| NoFraud                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag           |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Svelte                  |                   | ✓                   |                    | ✓                    | unverified   |
| Swym Wishlist Plus      |                   | ✓                   |                    | ✓                    | unverified   |
| Tapcart                 |                   | ✓                   |                    | ✓                    | present      |
| Trustpilot              |                   | ✓                   |                    | ✓                    | present      |
| Underscore.js           |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals              |                   | ✓                   |                    | ✓                    | unverified   |

### https://eufylife.com/

Shopify and WooCommerce stores, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 14.2.35           | 14.2.35             | 14.2.35            | 14.2.35              | present      |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GSAP                  | 3.13.0            | ✓                   | 3.13.0             | ✓                    | present      |
| core-js               | 3.32.2            |                     | 3.32.2             |                      | present      |
| Lodash                | 4.18.1            |                     | 4.18.1             |                      | present      |
| Day.js                | ✓                 |                     | ✓                  |                      | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| JSON3                 | ✓                 |                     | ✓                  |                      | present      |
| IMask                 | ✓                 |                     | ✓                  |                      | present      |
| Mousetrap             | ✓                 |                     | ✓                  |                      | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            | ✓                   | 3.4.19             | ✓                    | present      |
| Heroicons             | ✓                 |                     | ✓                  |                      | unverified   |
| Webpack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify               | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google   | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | absent       |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.78             |                      | present      |
| Hotjar                | ✓                 |                     | ✓                  |                      | present      |
| mParticle             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| VWO                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel        | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| TikTok Pixel          | ✓                 |                     | ✓                  |                      | absent       |
| LinkedIn Insight Tag  | ✓                 |                     | ✓                  |                      | absent       |
| Criteo                | ✓                 |                     | ✓                  |                      | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 |                     | ✓                  |                      | absent       |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | 0.1.106              | present      |
| Campaign Manager 360  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rokt                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RTB House             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Connexity             | ✓                 |                     | ✓                  |                      | present      |
| Firework              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me              | ✓                 |                     | ✓                  | ✓                    | present      |
| Amazon Ads            |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| ID5                   |                   | ✓                   |                    | ✓                    | absent       |
| Impact                |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Sensors Data          |                   | ✓                   |                    | ✓                    | present      |
| Taboola               |                   | ✓                   |                    | ✓                    | absent       |
| Trident AB            |                   | ✓                   |                    | ✓                    | unverified   |
| AddShoppers           |                   |                     |                    | ✓                    | present      |
| Affirm                |                   |                     |                    | 2                    | present      |
| Emarsys               |                   |                     |                    | ✓                    | unverified   |
| Seel                  |                   |                     |                    | ✓                    | present      |

### https://sistemas24h.com/

Shopify and WooCommerce stores, holdout.

| Technology                          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WooCommerce                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                               | ✓                 |                     | ✓                  |                      | unverified   |
| jQuery                              | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| core-js                             | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| js-cookie                           | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                           | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| PhotoSwipe                          | 4.1.3             | ✓                   | 4.1.3              | ✓                    | present      |
| Flickity                            | 2.2.1             | ✓                   | 2.2.1              | ✓                    | present      |
| Tailwind                            | 4.3.3             |                     | 4.3.3              |                      | present      |
| Font Awesome                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                        | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                    | ✓                 |                     | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics            | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                      | 2.0               | ✓                   | 2.9.451            | ✓                    | present      |
| Complianz                           | 7.5.9             | 7.5.9               | 7.5.9              | 7.5.9                | present      |
| Ajax Search For WooCommerce Premium |                   | ✓                   |                    | ✓                    | unverified   |
| DHL                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Duracelltomi Google Tag Manager     |                   | ✓                   |                    | ✓                    | unverified   |
| FiboSearch                          |                   | ✓                   |                    | ✓                    | unverified   |
| FlyingPress                         |                   | ✓                   |                    | ✓                    | present      |
| GLS                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Google Tag Manager for WordPress    |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                              |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                          |                   | ✓                   |                    | ✓                    | out of scope |
| Oxyextras                           |                   | ✓                   |                    | ✓                    | unverified   |
| Oxygen                              |                   | ✓                   |                    | ✓                    | unverified   |
| PayPal                              |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Piotnetforms Pro                    |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints                      |                   | ✓                   |                    | ✓                    | out of scope |
| Tipsa                               |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals                          |                   | ✓                   |                    | ✓                    | unverified   |
| WooCommerce Redsys Gateway v.34.1.0 |                   | ✓                   |                    | ✓                    | unverified   |
| Microsoft Clarity                   |                   |                     | 0.8.82-beta        |                      | present      |
| Google Ads                          |                   |                     | ✓                  |                      | present      |
| OpenAI Ads                          |                   |                     | ✓                  | 0.1.106              | present      |

### https://ridgewaysprayers.co.uk/

Shopify and WooCommerce stores, test set.

| Technology                                   | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                                          | 8.3.38            | 8.3.38              | 8.3.38             | 8.3.38               | present      |
| WordPress                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WooCommerce                                  | ✓                 | 11.3.2              | ✓                  | 11.3.2               | present      |
| Divi                                         | ✓                 | 4.27.9              | ✓                  | 4.27.9               | present      |
| core-js                                      | 3.36.1            | 3.36.1              | 3.36.1             | 3.36.1               | present      |
| js-cookie                                    | ✓                 |                     | ✓                  |                      | unverified   |
| PhotoSwipe                                   | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome                                 | 6.5.2             |                     | 6.5.2              |                      | present      |
| Google Fonts                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                             | ✓                 |                     | ✓                  |                      | absent       |
| CookieYes                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ANR Digital v.1.0.0                          |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality                           |                   | ✓                   |                    | ✓                    | out of scope |
| FiboSearch                                   |                   | 1.34.3              |                    | 1.34.3               | unverified   |
| Google Ads                                   |                   | ✓                   | ✓                  | ✓                    | present      |
| Google for WooCommerce                       |                   | ✓                   |                    | ✓                    | present      |
| Google Listings And Ads                      |                   | ✓                   |                    | ✓                    | unverified   |
| jQuery                                       |                   | ✓                   |                    | ✓                    | present      |
| jQuery Migrate                               |                   | 3.6.0               |                    | 3.6.0                | present      |
| MySQL                                        |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                   |                   | ✓                   |                    | ✓                    | out of scope |
| prettyPhoto                                  |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints                               |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                                          |                   | ✓                   |                    | ✓                    | out of scope |
| Slick                                        |                   | ✓                   |                    | ✓                    | present      |
| StackPath                                    |                   | ✓                   |                    | ✓                    | absent       |
| Wow Carousel For Divi Lite                   |                   | ✓                   |                    | ✓                    | unverified   |
| Yith WooCommerce Ajax Product Filter Premium |                   | ✓                   |                    | ✓                    | unverified   |
| YITH WooCommerce Wishlist                    |                   | ✓                   |                    | ✓                    | unverified   |
| Google Tag Manager                           |                   |                     | ✓                  | ✓                    | absent       |

### https://niotekint.com/

Shopify and WooCommerce stores, holdout.

| Technology                          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                                 | 8.2.37            | 8.2.37              | 8.2.37             | 8.2.37               | present      |
| WordPress                           | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| WooCommerce                         | ✓                 | 11.4.1              | ✓                  | 11.4.1               | present      |
| Rank Math                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                              | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                      | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| js-cookie                           | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Hostinger                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Matomo                              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brevo                               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Blocksy                             |                   | ✓                   |                    | ✓                    | present      |
| Blocksy Companion                   |                   | 2.1.66              |                    | 2.1.66               | present      |
| Gutenberg                           |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                              |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery BlockUI                      |                   | ✓                   |                    | ✓                    | unverified   |
| Mailin                              |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Stackable                           |                   | 3.20.5              |                    | 3.20.5               | unverified   |
| Stackable Ultimate Gutenberg Blocks |                   | ✓                   |                    | ✓                    | unverified   |
| Translatepress Multilingual         |                   | ✓                   |                    | ✓                    | unverified   |
| Yith WooCommerce Request A Quote    |                   | ✓                   |                    | ✓                    | unverified   |

### https://personalelectrictransport.co.uk/

Shopify and WooCommerce stores, holdout.

| Technology                               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rank Math                                | ✓                 | ✓                   | ✓                  |                      | present      |
| WPBakery                                 | 9.0.1             |                     | 9.0.1              |                      | unverified   |
| React                                    | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                                   | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                           | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| js-cookie                                | ✓                 |                     | ✓                  |                      | present      |
| Mousetrap                                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                                | 1.12.1            | 1.12.1              | 1.12.1             | 1.12.1               | present      |
| Bootstrap                                | 3.2.0             | ✓                   | 3.2.0              | ✓                    | present      |
| UIkit                                    | 3.2.3             | 3.2.3               | 3.2.3              | 3.2.3                | present      |
| Cloudflare                               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bunny CDN                                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics                         | ✓                 |                     | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager                       | ✓                 |                     | ✓                  | ✓                    | present      |
| Typesense                                | ✓                 |                     | ✓                  |                      | present      |
| Trustpilot                               | ✓                 |                     | ✓                  | ✓                    | present      |
| Cart Functionality                       |                   | ✓                   |                    | ✓                    | out of scope |
| Contact Form 7                           |                   | ✓                   |                    |                      | present      |
| Google Ads                               |                   | ✓                   |                    |                      | unverified   |
| Google Analytics for WooCommerce         |                   | ✓                   |                    |                      | unverified   |
| Google for WooCommerce                   |                   | ✓                   |                    |                      | unverified   |
| HTTP/3                                   |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery BlockUI                           |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                               |                   | ✓                   |                    | ✓                    | out of scope |
| Pet                                      |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                           |                   | ✓                   |                    | ✓                    | out of scope |
| Simple CAPTCHA with Cloudflare Turnstile |                   | ✓                   |                    |                      | unverified   |
| Skrollr                                  |                   | 0.6.26              |                    | 0.6.26               | unverified   |
| web-vitals                               |                   | ✓                   |                    | ✓                    | unverified   |
| WooCommerce                              |                   | ✓                   |                    |                      | present      |
| core-js                                  |                   |                     | 3.32.2             | 3.32.2               | present      |
| Microsoft Clarity                        |                   |                     | 0.8.78             |                      | present      |
| Facebook Pixel                           |                   |                     | 2.9.451            | ✓                    | present      |
| Chatwoot                                 |                   |                     | ✓                  | ✓                    | present      |

### https://fireplacejunction.com/

Shopify and WooCommerce stores, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AngularJS            |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |

### https://persistentcasting.com/

Shopify and WooCommerce stores, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | 6.0               | 6.0                 | 6.0                | 6.0                  | present      |
| WooCommerce              | ✓                 | 6.6.1               | ✓                  | 6.6.1                | present      |
| Elementor                | 3.6.6             | 3.6.6               | 3.6.6              | 3.6.6                | present      |
| Contact Form 7           | 5.6               | 5.6                 | 5.6                | 5.6                  | present      |
| Lit                      | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| jQuery                   | 1.12.4            | 1.12.4              | 1.12.4             | 1.12.4               | present      |
| core-js                  | 3.19.1            | 3.19.1              | 3.19.1             | 3.19.1               | present      |
| Underscore.js            | 1.13.3            |                     | 1.13.3             |                      | present      |
| js-cookie                | ✓                 |                     | ✓                  |                      | present      |
| Waypoints                | ✓                 |                     | ✓                  |                      | present      |
| sprintf.js               | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                | 1.13.1            | 1.13.1              | 1.13.1             | 1.13.1               | present      |
| Swiper                   | 5.3.6             | ✓                   | 5.3.6              | ✓                    | present      |
| FancyBox                 | 3.5.2             | 3.5.2               | 3.5.2              | 3.5.2                | present      |
| Owl Carousel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Isotope                  | 3.0.2             | 3.0.2               | 3.0.2              | 3.0.2                | present      |
| Bootstrap                | ✓                 | 3.3.6               | ✓                  | 3.3.6                | present      |
| Animate.css              | 3.5.1             |                     | 3.5.1              |                      | present      |
| Font Awesome             | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Maps              | 3.67.5c           | 3.67.5c             | 3.67.5c            | 3.67.5c              | present      |
| reCAPTCHA                | ✓                 |                     | ✓                  |                      | present      |
| Creame Whatsapp Me       |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Industrio1               |                   | ✓                   |                    | ✓                    | unverified   |
| Joinchat                 |                   | ✓                   |                    | ✓                    | unverified   |
| jquery-mousewheel        |                   | 3.1.13              |                    | 3.1.13               | unverified   |
| Masonry                  |                   | ✓                   |                    | ✓                    | present      |
| Max Mega Menu            |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Powerpack Elements       |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| Slider Revolution        |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |
| WhatsApp Business Chat   |                   | ✓                   |                    | ✓                    | unverified   |

### https://wasistwas.de/

Shopify and WooCommerce stores, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress               | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| WooCommerce             | ✓                 | 11.3.2              | ✓                  | 11.3.2               | present      |
| Elementor               | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Rank Math               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vue                     | 3.5.42            | 2.6.11              | 3.5.42             | 2.6.11               | present      |
| jQuery                  | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate          | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                 | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Underscore.js           | 1.13.8            |                     | 1.13.8             |                      | present      |
| js-cookie               | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI               | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Slick                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PhotoSwipe              | 4.1.3             | ✓                   | 4.1.3              | ✓                    | present      |
| Font Awesome            | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Apache HTTP Server      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Borlabs Cookie          |                   | 3.5.2               |                    | 3.5.2                | unverified   |
| Elementor Pro           |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Compare Wishlist    |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Engine              |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Reviews             |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Search              |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Smart Filters       |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Woo Builder         |                   | ✓                   |                    | ✓                    | unverified   |
| jQuery BlockUI          |                   | ✓                   |                    | ✓                    | unverified   |
| Kadence                 |                   | ✓                   |                    | ✓                    | unverified   |
| Kadence Pro             |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| Tessloff Search Ranking |                   | ✓                   |                    | ✓                    | unverified   |
| Woolentor Addons        |                   | ✓                   |                    | ✓                    | unverified   |
| Woolentor Addons Pro    |                   | ✓                   |                    | ✓                    | unverified   |
| Google Fonts            |                   |                     | ✓                  |                      | present      |
| Google Analytics        |                   |                     | ✓                  |                      | absent       |
| Matomo                  |                   |                     | ✓                  | ✓                    | present      |
| Lucky Orange            |                   |                     | ✓                  |                      | present      |
| Piwik PRO               |                   |                     | ✓                  |                      | present      |
| Google Tag Manager      |                   |                     | ✓                  | ✓                    | absent       |
| Facebook Pixel          |                   |                     | 2.9.451            | ✓                    | present      |
| Google Ads              |                   |                     | ✓                  |                      | present      |

### https://livechatenterprise.com/

B2B software marketing sites, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 |                     | ✓                  |                      | present      |
| Stimulus             | ✓                 |                     | ✓                  |                      | present      |
| GSAP                 | 3.15.1            | ✓                   | 3.15.1             | ✓                    | present      |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Netlify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| HubSpot Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Akamai mPulse        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang            | 1.720.0           | 1.720.0             | 1.720.0            | 1.720.0              | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Awin                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveChat             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Product Hunt         |                   | ✓                   |                    | ✓                    | unverified   |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |

### https://redis.io/

B2B software marketing sites, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                  | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router       | ✓                 |                     | ✓                  |                      | present      |
| Sanity                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prism                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js                   | ✓                 |                     | ✓                  |                      | present      |
| RxJS                     | ✓                 |                     | ✓                  |                      | present      |
| Turbopack                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                    | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights    | ✓                 | 0.1.3               | ✓                  | 0.1.3                | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense           | ✓                 |                     | ✓                  |                      | present      |
| TrustArc                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ahrefs Web Analytics     |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| Redis                    |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |
| Rive                     |                   |                     |                    |                      | present      |

### https://paycomonline.net/

B2B software marketing sites, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                        | 3.7.0             | 3.7.0               | 3.7.0              | 3.7.0                | present      |
| core-js                       | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Slick                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap                     | 4.3.1             | 4.3.1               | 4.3.1              | 4.3.1                | present      |
| Animate.css                   | 4.1.1             | ✓                   | 4.1.1              | ✓                    | present      |
| Font Awesome                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Marketo                       | ✓                 | 165                 | ✓                  | 165                  | present      |
| ZoomInfo                      | ✓                 |                     | ✓                  |                      | present      |
| Salesloft                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia Insights              | 2.15.0            |                     | 2.15.0             |                      | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                    | ✓                 |                     | ✓                  |                      | present      |
| X Pixel                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| G2                            | ✓                 |                     | ✓                  |                      | present      |
| The Trade Desk                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vidyard                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                      | ✓                 | 202510.2.0          | ✓                  | 202510.2.0           | present      |
| F5 Distributed Cloud Services |                   | ✓                   |                    | ✓                    | unverified   |
| G2 Track Your Prospects       |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| Podscribe                     |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                           |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                      |                   | ✓                   |                    | ✓                    | unverified   |
| Python                        |                   | ✓                   |                    | ✓                    | out of scope |
| search-insights               |                   | 2.15.0              |                    | 2.15.0               | unverified   |
| Algolia                       |                   |                     |                    |                      | present      |
| VideoAmp                      |                   |                     |                    |                      | present      |

### https://plesk.com/

B2B software marketing sites, holdout.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| PHP                    | 8.3.38            | 8.3.38              | 8.3.38             | 8.3.38               | present      |
| WordPress              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor              | 4.4.1             | 4.4.1               | 4.4.1              | 4.4.1                | present      |
| jQuery                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate         | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| LazySizes              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Underscore.js          | 1.13.8            |                     | 1.13.8             |                      | present      |
| Anime.js               | 2.2.0             | 2.2.0               | 2.2.0              | 2.2.0                | present      |
| Flatpickr              | ✓                 |                     | ✓                  |                      | present      |
| loadCSS                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI              | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Font Awesome           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Plesk                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiteSpeed              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| Microsoft Clarity      | 0.8.82-beta       |                     | 0.8.78             |                      | present      |
| Hotjar                 | ✓                 |                     | ✓                  |                      | present      |
| VWO                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel         | 2.9.451           |                     | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag   | ✓                 |                     | ✓                  |                      | present      |
| Microsoft Advertising  | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FirstPromoter          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PartnerStack           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Usercentrics           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| EqualWeb               | 5.1.13            | 5                   | 5.1.13             | 5                    | present      |
| AdRoll CMP System      |                   | ✓                   |                    | ✓                    | present      |
| Ahrefs Web Analytics   |                   | ✓                   |                    | ✓                    | absent       |
| Blocksy                |                   | ✓                   |                    | ✓                    | present      |
| Crocoblock JetElements |                   | ✓                   |                    | ✓                    | unverified   |
| Dynamicconditions      |                   | ✓                   |                    | ✓                    | unverified   |
| GSAP                   |                   | 2.0.2               |                    | 2.0.2                | unverified   |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| Jet Blog               |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Menu               |                   | ✓                   |                    | ✓                    | unverified   |
| Jet Popup              |                   | ✓                   |                    | ✓                    | unverified   |
| JetTabs                |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                  |                   | ✓                   |                    | ✓                    | out of scope |
| Nagich                 |                   | 5.1.13              |                    | 5.1.13               | unverified   |
| NitroPack              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Plesk Be               |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| Raven                  |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                    |                   | ✓                   |                    | ✓                    | out of scope |
| WP Glossary            |                   | ✓                   |                    | ✓                    | unverified   |

### https://f5.com/

B2B software marketing sites, test set.

| Technology                                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                                    | 15.5.29           | 15.5.29             | 15.5.29            | 15.5.29              | present      |
| Next.js App Router                         | ✓                 |                     | ✓                  |                      | present      |
| React                                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js                                     | ✓                 |                     | ✓                  |                      | present      |
| RxJS                                       | ✓                 |                     | ✓                  |                      | present      |
| Zod                                        | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify                                  | 3.5.0             |                     | 3.5.0              |                      | present      |
| Radix UI                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui                                  | ✓                 |                     | ✓                  |                      | present      |
| Tailwind                                   | 4.1.18            | ✓                   | 4.1.18             | ✓                    | present      |
| Webpack                                    | ✓                 |                     | ✓                  |                      | present      |
| Vercel                                     | ✓                 |                     | ✓                  |                      | present      |
| Envoy                                      | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics                           | ✓                 | GA4                 | ✓                  | ✓                    | present      |
| Amplitude                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo                                    | ✓                 | 165                 | ✓                  | ✓                    | present      |
| 6sense                                     | ✓                 | ✓                   | ✓                  |                      | present      |
| Adobe Analytics                            | ✓                 |                     | ✓                  |                      | present      |
| Bizible                                    | ✓                 |                     | ✓                  |                      | present      |
| SpeedCurve                                 | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Tag Manager                         | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag                       | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Ads                                 | ✓                 |                     | ✓                  |                      | present      |
| Tealium                                    | ✓                 | 4.48.0              | ✓                  | 4.48.0               | present      |
| The Trade Desk                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360                       | ✓                 |                     | ✓                  |                      | present      |
| TrustArc                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Experience Platform Identity Service |                   | ✓                   |                    | ✓                    | present      |
| Ceros                                      |                   | ✓                   |                    | ✓                    | present      |
| Coveo                                      |                   | ✓                   |                    |                      | present      |
| Dreamdata                                  |                   | ✓                   |                    | ✓                    | present      |
| ID5                                        |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                                   |                   | ✓                   |                    |                      | unverified   |
| Python                                     |                   | ✓                   |                    |                      | out of scope |
| web-vitals                                 |                   |                     |                    | ✓                    | unverified   |

### https://esri.com/

B2B software marketing sites, test set.

| Technology                                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Adobe Experience Manager                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                                      | ✓                 |                     | ✓                  |                      | present      |
| Preact                                     | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                                     | 1.12.4-aem        | 1.12.4              | 1.12.4-aem         | 1.12.4               | present      |
| core-js                                    | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Hammer.js                                  | 2.0.7             | 2                   | 2.0.7              | 2                    | present      |
| Monotype Fonts                             | ✓                 |                     | ✓                  |                      | present      |
| Mouseflow                                  | 19.24             | ✓                   | 19.24              | ✓                    | present      |
| Marketo                                    | ✓                 | 165                 | ✓                  | 165                  | present      |
| Pardot                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Demandbase                                 | ✓                 | 11.10.1             |                    |                      | present      |
| ZoomInfo                                   | ✓                 |                     | ✓                  |                      | present      |
| Adobe Analytics                            | 2.27.0            | 2.27.0              | ✓                  | ✓                    | present      |
| Dynatrace                                  | ✓                 |                     | ✓                  |                      | present      |
| Rollbar                                    | ✓                 |                     | ✓                  |                      | present      |
| AEM Operational Telemetry                  | ✓                 |                     | ✓                  |                      | present      |
| Adobe Launch                               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                             | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                                     | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| Kaltura                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                                   | ✓                 | 202610.1.0          | ✓                  |                      | present      |
| Adobe Audience Manager                     |                   | 9.6                 |                    | 9.6                  | unverified   |
| Adobe Client Data Layer                    |                   | 2.0.2               |                    | 2.0.2                | unverified   |
| Adobe Experience Platform Identity Service |                   | ✓                   |                    | ✓                    | present      |
| Adobe Experience Platform Web SDK          |                   | ✓                   |                    | ✓                    | unverified   |
| AdRoll CMP System                          |                   | ✓                   |                    | ✓                    | absent       |
| ArcGIS API for JavaScript                  |                   | ✓                   |                    | ✓                    | present      |
| Fathom                                     |                   | ✓                   |                    | ✓                    | unverified   |
| Java                                       |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                             |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                                   |                   | ✓                   |                    | ✓                    | unverified   |
| Python                                     |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow                                 |                   | ✓                   |                    | ✓                    | unverified   |

### https://mosyle.com/

B2B software marketing sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery             | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Apache HTTP Server | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| reCAPTCHA          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |

### https://eepurl.com/

B2B software marketing sites, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                  | ✓                 |                     | ✓                  |                      | unverified   |
| core-js                | 3.32.2            | 3.32.2              |                    |                      | present      |
| Popper                 | ✓                 |                     | ✓                  |                      | present      |
| web-vitals             | 5.0.1             | 5.0.1               | 5.0.1              | 5.0.1                | present      |
| Webpack                | ✓                 |                     | ✓                  |                      | present      |
| unpkg                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| FullStory              | ✓                 | ✓                   | ✓                  |                      | present      |
| Segment                | ✓                 | ✓                   |                    |                      | present      |
| Demandbase             | ✓                 | 11.10.1             |                    |                      | present      |
| Siteimprove Analytics  | ✓                 | ✓                   |                    |                      | present      |
| Oracle Eloqua          | ✓                 | ✓                   |                    |                      | present      |
| BrightEdge             | ✓                 |                     | ✓                  |                      | present      |
| Optimizely             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang              | 1.766.0           | 1.766.0             | 1.766.0            | 1.766.0              | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads             | ✓                 | ✓                   |                    |                      | present      |
| Facebook Pixel         | 2.9.451           | ✓                   |                    | ✓                    | present      |
| TikTok Pixel           | ✓                 | ✓                   |                    |                      | present      |
| LinkedIn Insight Tag   | ✓                 | ✓                   |                    |                      | present      |
| Microsoft Advertising  | ✓                 | ✓                   |                    |                      | present      |
| Google Ads             | ✓                 |                     |                    |                      | present      |
| Pinterest Tag          | ✓                 | ✓                   |                    |                      | present      |
| Reddit Pixel           | ✓                 | ✓                   |                    |                      | present      |
| X Pixel                | ✓                 | ✓                   |                    |                      | present      |
| OpenAI Ads             | ✓                 | ✓                   |                    |                      | present      |
| Campaign Manager 360   | ✓                 | ✓                   |                    |                      | present      |
| Spotify Pixel          | ✓                 |                     |                    |                      | present      |
| Yahoo Ads              | ✓                 |                     |                    |                      | present      |
| Podscribe              | ✓                 |                     |                    |                      | present      |
| Bombora                | ✓                 | ✓                   |                    |                      | present      |
| reCAPTCHA              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust               | ✓                 | 202601.2.0          | ✓                  |                      | present      |
| LivePerson             | ✓                 | 1.10.0              |                    |                      | present      |
| Navattic               | ✓                 |                     |                    |                      | present      |
| Qualtrics              | ✓                 | ✓                   |                    |                      | present      |
| Akamai Bot Manager     |                   | ✓                   |                    | ✓                    | unverified   |
| Akamai mPulse          |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services    |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Webstore        |                   | ✓                   |                    |                      | absent       |
| BugSnag                |                   | 4.7.3               |                    |                      | unverified   |
| Infinity Call Tracking |                   | ✓                   |                    |                      | unverified   |
| Nativo                 |                   | ✓                   |                    |                      | present      |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Podsights              |                   | ✓                   |                    |                      | present      |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| Bugsnag                |                   |                     | ✓                  | 4.7.3                | unverified   |

### https://anonymised.io/

B2B software marketing sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Rolldown           | ✓                 |                     | ✓                  |                      | present      |
| Google Cloud       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| InMobi Choice      | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Surge              |                   | ✓                   |                    | ✓                    | unverified   |

### https://infura.io/

B2B software marketing sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Contentful            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                   | 2.8.0             | 2.8.0               | 2.8.0              | 2.8.0                | present      |
| Instant.page          | 5.1.0             | ✓                   | 5.1.0              | ✓                    | present      |
| Apollo Client         | 3.14.1            |                     | 3.14.1             |                      | unverified   |
| Headless UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            | ✓                   | 3.4.19             | ✓                    | present      |
| Goober                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Hotjar                | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Segment               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LaunchDarkly          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag  | ✓                 |                     | ✓                  |                      | absent       |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 |                     | ✓                  |                      | absent       |
| Quora Pixel           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| Osano                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| Qualtrics             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apollo                |                   | 3.14.1              |                    | 3.14.1               | unverified   |
| Emotion               |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Pixel        |                   | ✓                   |                    | ✓                    | unverified   |
| GraphQL               |                   | ✓                   |                    | ✓                    | unverified   |
| HubSpot Cookie Banner |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| TypeScript            |                   | ✓                   |                    | ✓                    | unverified   |

### https://xero.com/

B2B software marketing sites, holdout.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                    | 16.4.2            | 16.4.2              | 16.4.2             | 16.4.2               | present      |
| React                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js                     | ✓                 |                     | ✓                  |                      | present      |
| styled-components          | 6.1.18            | 6.1.18              | 6.1.18             | 6.1.18               | present      |
| Turbopack                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                    | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3                  | ✓                 |                     | ✓                  |                      | present      |
| Akamai                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Stripe                     | ✓                 | 3                   | ✓                  | 3                    | present      |
| Contentsquare              | ✓                 |                     | ✓                  | ✓                    | present      |
| Adobe Target               | ✓                 |                     | ✓                  |                      | present      |
| LaunchDarkly               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| New Relic                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                   | ✓                 | 202603.1.0          | ✓                  | 202603.1.0           | present      |
| Akamai Bot Manager         |                   | ✓                   |                    | ✓                    | unverified   |
| Highlight.js               |                   | ✓                   |                    | ✓                    | present      |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| Schema App                 |                   | 1.98.5              |                    | 1.98.5               | present      |
| core-js                    |                   |                     | 3.32.2             | 3.32.2               | present      |
| Google Hosted Libraries    |                   |                     | ✓                  |                      | present      |
| Google Analytics           |                   |                     | ✓                  | ✓                    | present      |
| Microsoft Clarity          |                   |                     | 0.8.78             |                      | present      |
| Heap                       |                   |                     | ✓                  |                      | present      |
| Demandbase                 |                   |                     | ✓                  | 11.10.1              | present      |
| Unify                      |                   |                     | ✓                  |                      | present      |
| Salesforce Personalization |                   |                     | ✓                  |                      | present      |
| Amazon Ads                 |                   |                     | ✓                  | ✓                    | present      |
| Facebook Pixel             |                   |                     | 2.9.451            | ✓                    | present      |
| TikTok Pixel               |                   |                     | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag       |                   |                     | ✓                  | ✓                    | present      |
| Microsoft Advertising      |                   |                     | ✓                  | ✓                    | present      |
| Google Ads                 |                   |                     | ✓                  |                      | present      |
| Reddit Pixel               |                   |                     | ✓                  |                      | present      |
| OpenAI Ads                 |                   |                     | ✓                  | ✓                    | present      |
| Campaign Manager 360       |                   |                     | ✓                  |                      | present      |
| Adalyser                   |                   |                     |                    | ✓                    | unverified   |
| Amazon Webstore            |                   |                     |                    | ✓                    | absent       |
| ConvertFlow                |                   |                     |                    | ✓                    | present      |
| Podscribe                  |                   |                     |                    | ✓                    | unverified   |

### https://onesignal.com/

B2B software marketing sites, holdout.

| Technology                        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact                            | ✓                 |                     | ✓                  |                      | unverified   |
| Lit                               | 3.1.2             | 2.1.2               | 3.1.2              | 2.1.2                | present      |
| jQuery                            | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                           | 3.32.2            |                     | 3.32.2             |                      | present      |
| Popper                            | ✓                 | 1.14.7              | ✓                  | 1.14.7               | present      |
| Cloudflare Rocket Loader          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                            | 8.4.7             | 8.4.7               | 8.4.7              | 8.4.7                | present      |
| Bootstrap                         | 4.6.2             | 4.6.2               | 4.6.2              | 4.6.2                | present      |
| Google Fonts                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PostHog                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity                 | 0.8.78            |                     | 0.8.78             |                      | present      |
| Marketo                           | ✓                 |                     | ✓                  |                      | present      |
| Leadfeeder                        | ✓                 |                     | ✓                  |                      | present      |
| Bizible                           | ✓                 |                     | ✓                  |                      | present      |
| Maze                              | ✓                 |                     | ✓                  |                      | present      |
| HockeyStack                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                            | ✓                 | 9.6.1               | ✓                  | 9.6.1                | present      |
| Google Tag Manager                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                    | 2.9.451           |                     | 2.9.451            |                      | present      |
| LinkedIn Insight Tag              | ✓                 |                     | ✓                  | ✓                    | present      |
| Microsoft Advertising             | ✓                 |                     | ✓                  |                      | present      |
| Google Ads                        | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel                      | ✓                 |                     | ✓                  | ✓                    | present      |
| G2                                | ✓                 |                     | ✓                  |                      | present      |
| OpenAI Ads                        | ✓                 |                     | ✓                  |                      | present      |
| Quora Pixel                       | ✓                 |                     | ✓                  |                      | present      |
| Wistia                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ClickCease                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intercom                          | ✓                 |                     | ✓                  |                      | present      |
| Navattic                          | ✓                 |                     | ✓                  |                      | present      |
| OneSignal                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| @lottiefiles/lottie-interactivity |                   | ✓                   |                    | ✓                    | unverified   |
| @lottiefiles/lottie-player        |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services               |                   | ✓                   |                    | ✓                    | present      |
| Craft CMS                         |                   | ✓                   |                    | ✓                    | unverified   |
| Dreamdata                         |                   | ✓                   |                    | ✓                    | present      |
| Highlight.js                      |                   | 11.11.1             |                    | 11.11.1              | present      |
| highlightjs-line-numbers.js       |                   | 2.8.0               |                    | 2.8.0                | unverified   |
| HTTP/3                            |                   | ✓                   |                    | ✓                    | out of scope |
| ipdata                            |                   | ✓                   |                    | ✓                    | present      |
| jcf                               |                   | 1.2.3               |                    | 1.2.3                | unverified   |
| Lottie                            |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                        |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                    |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                               |                   | ✓                   |                    | ✓                    | out of scope |
| SEOmatic                          |                   | ✓                   |                    | ✓                    | unverified   |
| Yii                               |                   | ✓                   |                    | ✓                    | unverified   |

### https://ladesk.com/

B2B software marketing sites, holdout.

| Technology                       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Hugo                             | 0.161.1           | 0.161.1             | 0.161.1            | 0.161.1              | present      |
| core-js                          | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Splide                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                         | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Amazon Web Services              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Amazon S3                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                 | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity                | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| Snowplow                         | 3.24.3            |                     | 3.24.3             |                      | present      |
| Google Tag Manager               | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel                   | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads                       | ✓                 |                     | ✓                  |                      | present      |
| Capterra                         | ✓                 |                     | ✓                  |                      | present      |
| OpenAI Ads                       | ✓                 | 0.1.106             | ✓                  | 0.1.106              | present      |
| HTTP/3                           |                   | ✓                   |                    | ✓                    | out of scope |
| LiveAgent                        |                   | ✓                   |                    | ✓                    | unverified   |
| meta-capi-param-builder-clientjs |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                       |                   | ✓                   |                    | ✓                    | out of scope |
| Post Affiliate Pro               |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints                   |                   | ✓                   |                    | ✓                    | out of scope |
| WhatsApp Business Chat           |                   | ✓                   |                    | ✓                    | present      |

### https://cloudinary.com/

B2B software marketing sites, holdout.

| Technology                          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress Multisite                 | ✓                 |                     | ✓                  | ✓                    | present      |
| Yoast SEO                           | 28.3              | 28.3                | 28.3               | 28.3                 | present      |
| jQuery                              | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| GSAP                                | 3.12.5            | 3.12.5              | 3.12.5             | 3.12.5               | present      |
| core-js                             | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Swiper                              | 11.0.6            | 11.0.6              | 11.0.6             | 11.0.6               | present      |
| Owl Carousel                        | 2.3.4             | 2.3.4               | 2.3.4              | 2.3.4                | present      |
| Bootstrap                           | 3.3.7             | 3.3.7               | 3.3.7              | 3.3.7                | present      |
| Font Awesome                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudinary                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                    | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| Parse.ly                            | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Convert                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                      | 2.9.451           | ✓                   | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                              | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| OneTrust                            | ✓                 | 202609.1.0          | ✓                  | 202609.1.0           | present      |
| @algolia/autocomplete-js            |                   | 1.17.9              |                    | 1.17.9               | unverified   |
| @algolia/autocomplete-theme-classic |                   | ✓                   |                    | ✓                    | unverified   |
| Adobe Fonts                         |                   | ✓                   |                    | ✓                    | unverified   |
| AdRoll CMP System                   |                   | ✓                   |                    | ✓                    | absent       |
| Algolia                             |                   | 4.26.0              |                    | 4.26.0               | present      |
| algoliasearch                       |                   | 4                   |                    | 4                    | unverified   |
| Cld 2021                            |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                              |                   | ✓                   |                    | ✓                    | out of scope |
| Lever                               |                   | ✓                   |                    | ✓                    | present      |
| MySQL                               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                          |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Signals                             |                   | ✓                   |                    | ✓                    | unverified   |
| unpkg                               |                   | ✓                   |                    | ✓                    | unverified   |
| Video.js                            |                   | ✓                   |                    | ✓                    | unverified   |
| Webpack                             |                   |                     | ✓                  |                      | present      |
| Marketo                             |                   |                     | ✓                  | 165                  | present      |
| CaliberMind                         |                   |                     | ✓                  | ✓                    | present      |
| Google Ads                          |                   |                     | ✓                  |                      | present      |
| X Pixel                             |                   |                     | ✓                  | ✓                    | unverified   |
| G2                                  |                   |                     | ✓                  |                      | unverified   |
| OpenAI Ads                          |                   |                     | ✓                  | 0.1.106              | present      |
| Amazon Web Services                 |                   |                     |                    | ✓                    | unverified   |
| G2 Track Your Prospects             |                   |                     |                    | ✓                    | unverified   |
| meta-capi-param-builder-clientjs    |                   |                     |                    | ✓                    | unverified   |
| Priority Hints                      |                   |                     |                    | ✓                    | out of scope |
| PyScript                            |                   |                     |                    | ✓                    | unverified   |
| Python                              |                   |                     |                    | ✓                    | out of scope |
| Segment                             |                   |                     |                    | ✓                    | unverified   |

### https://aditude.io/

B2B software marketing sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Framer                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Three.js              | 136               | 136                 | 136                | 136                  | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Lenis                 | 1.1.9             | 1.1.9               | 1.1.9              | 1.1.9                | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| accessiBe             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        |                   | ✓                   |                    | ✓                    | unverified   |
| Framer 50d5965        |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://trimble.com/

B2B software marketing sites, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                    | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router         | ✓                 |                     | ✓                  |                      | present      |
| Contentful                 | ✓                 |                     | ✓                  |                      | present      |
| React                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                    | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Day.js                     | ✓                 |                     | ✓                  |                      | present      |
| Zod                        | ✓                 |                     | ✓                  |                      | present      |
| Tailwind                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify                    | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr                   | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity          | 0.8.78            |                     | 0.8.78             |                      | present      |
| Clay                       | ✓                 |                     | ✓                  |                      | present      |
| VWO                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Salesforce Personalization | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel             | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag       | ✓                 |                     | ✓                  |                      | present      |
| Microsoft Advertising      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                 | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel               | ✓                 |                     | ✓                  |                      | present      |
| Yahoo! JAPAN Ads           | ✓                 |                     | ✓                  |                      | present      |
| OneTrust                   | ✓                 | 202611.1.0          | ✓                  | 202611.1.0           | present      |
| daisyUI                    |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                        |                   | ✓                   |                    | ✓                    | out of scope |
| Algolia Insights           |                   |                     | ✓                  |                      | present      |

### https://foursquare.com/

B2B software marketing sites, holdout.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress           | 6.9.12            | 6.9.12              | 6.9.12             | 6.9.12               | present      |
| WordPress Multisite | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO           | ✓                 | 27.2                | ✓                  | 27.2                 | present      |
| React               | ✓                 |                     | ✓                  |                      | present      |
| jQuery              | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| GSAP                | 3.11.0            | 3.11.0              | 3.11.0             | 3.11.0               | present      |
| Lottie              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Select2             | 4.1.0             | ✓                   | 4.1.0              | ✓                    | present      |
| WordPress VIP       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fastly              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Parse.ly            | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms       | ✓                 |                     | ✓                  |                      | present      |
| Foursquare          |                   | ✓                   |                    | ✓                    | unverified   |
| LeanData            |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |
| scrollreveal        |                   | 4.0.9               |                    | 4.0.9                | unverified   |
| Varnish             |                   | ✓                   |                    | ✓                    | out of scope |
| Yoast SEO Premium   |                   | 27.2                |                    | 27.2                 | unverified   |

### https://algolianet.com/

B2B software marketing sites, test set.

| Technology                             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact                                 | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| core-js                                | 2.6.10            | 2.6.10              | 2.6.10             | 2.6.10               | present      |
| Prism                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RxJS                                   | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify                              | 3.4.12            | 3.4.12              | 3.4.12             | 3.4.12               | present      |
| Marked                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Splide                                 | ✓                 | 4.1.4               | ✓                  | 4.1.4                | present      |
| Tailwind                               | 3.4.17            | ✓                   | 3.4.17             | ✓                    | present      |
| Webpack                                | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity                      | 0.8.78            |                     | 0.8.78             |                      | present      |
| Amplitude                              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Segment                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Demandbase                             | ✓                 | 11.10.1             | ✓                  | ✓                    | present      |
| ZoomInfo                               | ✓                 |                     | ✓                  |                      | present      |
| Algolia Insights                       | 2.17.3            |                     | 2.17.3             |                      | present      |
| Google Tag Manager                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                             | ✓                 |                     | ✓                  |                      | present      |
| G2                                     | ✓                 |                     | ✓                  |                      | present      |
| The Trade Desk                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                                 | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| Innovid                                | ✓                 |                     | ✓                  |                      | present      |
| Algolia                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                               | ✓                 | 202512.1.0          | ✓                  | 202512.1.0           | present      |
| Qualified                              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OptinMonster                           | ✓                 | ✓                   | ✓                  |                      | present      |
| Weglot                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| @algolia/autocomplete-js               |                   | ✓                   |                    | ✓                    | unverified   |
| @algolia/autocomplete-theme-classic    |                   | 1.9.4               |                    | 1.9.4                | unverified   |
| @splidejs/splide-extension-auto-scroll |                   | 0.5.3               |                    | 0.5.3                | unverified   |
| algoliasearch                          |                   | 5.29.0              |                    | 5.29.0               | unverified   |
| Font Awesome                           |                   | ✓                   |                    | ✓                    | absent       |
| Frontify                               |                   | ✓                   |                    | ✓                    | unverified   |
| instantsearch.js                       |                   | 4.79.0              |                    | 4.79.0               | unverified   |
| ipify                                  |                   | ✓                   |                    | ✓                    | present      |
| Jahia DX                               |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                             |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                         |                   | ✓                   |                    | ✓                    | out of scope |
| search-insights                        |                   | 2.17.3              |                    | 2.17.3               | unverified   |
| Social Snowball                        |                   | ✓                   |                    |                      | unverified   |

### https://zoominfo.com/

B2B software marketing sites, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.3.8            | 16.3.8              | 16.3.8             | 16.3.8               | present      |
| Contentful            | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify             | 3.4.3             |                     | 3.4.3              |                      | present      |
| Apollo Client         | 3.14.1            |                     | 3.14.1             |                      | present      |
| Radix UI              | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | ✓                    | present      |
| Dreamdata             | ✓                 |                     | ✓                  |                      | present      |
| LaunchDarkly          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog               | 7.2.0             | ✓                   | 7.2.0              | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  |                      | present      |
| OneTrust              | ✓                 | 202611.1.0          | ✓                  |                      | present      |
| Navattic              | ✓                 |                     | ✓                  |                      | present      |
| Apollo                |                   | 3.14.1              |                    | 3.14.1               | unverified   |
| Cloudflare            |                   | ✓                   | ✓                  |                      | present      |
| GraphQL               |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    |                      | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Segment               |                   | ✓                   |                    | ✓                    | unverified   |
| TypeScript            |                   | ✓                   |                    | ✓                    | unverified   |

### https://arcpublishing.com/

B2B software marketing sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| React                 | ✓                 |                     | ✓                  |                      | present      |
| jQuery                | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | unverified   |
| GSAP                  | 3.15.0            | 3.15.0              | 3.15.0             | 3.15.0               | unverified   |
| core-js               | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| Goober                | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | unverified   |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Ads            | ✓                 |                     | ✓                  |                      | unverified   |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | unverified   |
| Vidyard               | ✓                 |                     | ✓                  |                      | unverified   |
| OneTrust              | ✓                 | 202401.2.0          | ✓                  | 202401.2.0           | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | unverified   |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Swiper                |                   | ✓                   |                    | ✓                    | unverified   |

### https://smartadserver.com/

B2B software marketing sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery             | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| Swiper             | 8.4.7             | 11.2.10             | 8.4.7              | 11.2.10              | present      |
| Google Fonts       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts        | ✓                 | 1.21.0              | ✓                  | 1.21.0               | present      |
| Webpack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ipapi              | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Matomo             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pardot             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Lever              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |

### https://browserstack.com/

B2B software marketing sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPBakery             | 9.2               |                     | 9.2                |                      | present      |
| Lottie               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Kinsta               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fastly               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amplitude            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TrustArc             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ahrefs Web Analytics |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | present      |
| bodymovin            |                   | 5.12.2              |                    | 5.12.2               | unverified   |
| Browserstack         |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Pixel       |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish              |                   | ✓                   |                    | ✓                    | out of scope |

### https://elle.com/

News and media, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                   | 16.4.5            | 16.4.5              | 16.4.5             | 16.4.5               | present      |
| React                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                    | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js                   | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| RxJS                      | ✓                 |                     | ✓                  |                      | present      |
| Jotai                     | ✓                 |                     | ✓                  |                      | present      |
| Tailwind                  | 4.2.1             | ✓                   | 4.2.1              | ✓                    | present      |
| Emotion                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rspack                    | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google       | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics          | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| Amplitude                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly                  | 2.3.0             | ✓                   | 2.3.0              | 2.3.0                | present      |
| Comscore                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optimizely                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SpeedCurve                | ✓                 | 4.5.3               | ✓                  | 4.5.3                | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.41.0           | 11.41.0             | 11.41.0            | 11.41.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Permutive                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ensighten                 | ✓                 |                     | ✓                  |                      | present      |
| Integral Ad Science       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp                  | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough              | ✓                 |                     | ✓                  |                      | present      |
| Skimlinks                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable                   | ✓                 |                     | ✓                  |                      | present      |
| DataDome                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                  | ✓                 | 202610.1.0          | ✓                  | 202610.1.0           | present      |
| Sailthru                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services       |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                    |                   | ✓                   |                    |                      | out of scope |
| Index Exchange            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                 |                   | ✓                   |                    | ✓                    | absent       |
| Magnite                   |                   | ✓                   |                    | ✓                    | out of scope |
| Teads                     |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift                |                   | ✓                   |                    | ✓                    | out of scope |
| Webpack                   |                   | ✓                   |                    | ✓                    | unverified   |
| Pushly                    |                   |                     |                    | ✓                    | present      |
| Piano                     |                   |                     |                    |                      | present      |
| Black Book                |                   |                     |                    | ✓                    | unverified   |
| LiveRamp ATS              |                   |                     |                    | ✓                    | unverified   |
| web-vitals                |                   |                     |                    | ✓                    | unverified   |

### https://sportschau.de/

News and media, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js            | 3.51.0            | 3.51.0              | 3.51.0             | 3.51.0               | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| noUiSlider         | ✓                 |                     | ✓                  |                      | unverified   |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Varnish            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nielsen            | ✓                 |                     |                    |                      | unverified   |
| Cart Functionality |                   | ✓                   |                    | ✓                    | out of scope |
| Firebase           |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Piano Analytics    |                   | 6.18.1              |                    | 6.18.1               | unverified   |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://inmaricopa.com/

News and media, test set.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                   | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Elementor                   | 4.4.4             | 4.4.4               | 4.4.4              | 4.4.4                | present      |
| Yoast SEO                   | ✓                 | 29.1                | ✓                  | 29.1                 | present      |
| jQuery                      | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate              | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                     | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Flatpickr                   | ✓                 |                     | ✓                  |                      | present      |
| Dropzone                    | 5.9.3             | 5.9.3               | 5.9.3              | 5.9.3                | present      |
| IMask                       | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                   | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                      | 8.4.5             | 8.4.5               | 8.4.5              | 8.4.5                | present      |
| Facebook SDK for JavaScript | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome                | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Cloudflare                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Matomo                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag        | ✓                 |                     | ✓                  |                      | present      |
| Mediavine                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Advanced Ads                |                   | ✓                   |                    | ✓                    | present      |
| Advanced Ads Pro            |                   | ✓                   |                    | ✓                    | unverified   |
| Advanced Ads Tracking       |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services         |                   | ✓                   |                    | ✓                    | absent       |
| Bnr Youtube Widget          |                   | ✓                   |                    | ✓                    | unverified   |
| Breeze                      |                   | ✓                   |                    | ✓                    | present      |
| Elementor Pro               |                   | ✓                   |                    | ✓                    | present      |
| ElementsKit                 |                   | ✓                   |                    | ✓                    | present      |
| Events Calendar Pro         |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Page Plugin        |                   | ✓                   |                    | ✓                    | unverified   |
| Formidable Form             |                   | ✓                   |                    | ✓                    | unverified   |
| Formidable Pro              |                   | ✓                   |                    | ✓                    | unverified   |
| Hello Elementor             |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                      |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                       |                   | ✓                   |                    | ✓                    | out of scope |
| Oopspam Anti Spam           |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                         |                   | ✓                   |                    | ✓                    | out of scope |
| Post Views Counter          |                   | ✓                   |                    | ✓                    | present      |
| Post Views Counter Pro      |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                         |                   | ✓                   |                    | ✓                    | out of scope |
| The Events Calendar         |                   | ✓                   |                    | ✓                    | present      |
| Totalpoll                   |                   | ✓                   |                    | ✓                    | unverified   |
| Wpjobboard                  |                   | ✓                   |                    | ✓                    | unverified   |
| Yoast SEO Premium           |                   | 29.1                |                    | 29.1                 | unverified   |
| Cloudflare Web Analytics    |                   |                     |                    |                      | present      |
| Google Hosted Libraries     |                   |                     |                    |                      | present      |
| Formidable Forms            |                   |                     |                    |                      | present      |
| intl-tel-input              |                   |                     |                    |                      | present      |
| Google Fonts                |                   |                     |                    |                      | present      |
| Webpack                     |                   |                     |                    |                      | present      |

### https://jagran.com/

News and media, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 15.1.7            | 15.1.7              | 15.1.7             | 15.1.7               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | 202612100101        | ✓                  | ✓                    | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Lotame               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID      | ✓                 |                     | ✓                  |                      | present      |
| RTB House            | ✓                 |                     | ✓                  |                      | present      |
| OpenX                | ✓                 |                     | ✓                  |                      | present      |
| YouTube              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals           |                   | ✓                   |                    | ✓                    | unverified   |
| reCAPTCHA            |                   |                     |                    | ✓                    | absent       |

### https://newatlas.com/

News and media, holdout.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| web-vitals                  | 5.0.1             | 5.0.1               | 5.0.1              | 5.0.1                | present      |
| Flickity                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook SDK for JavaScript | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Clicky                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag        | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                   | 11.39.0           | 11.39.0             | 11.39.0            | 11.39.0              | present      |
| Amazon Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Taboola                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                         | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| RTB House                   | ✓                 |                     | ✓                  |                      | present      |
| Amazon Publisher Services   |                   | ✓                   |                    | ✓                    | unverified   |
| Brightcove                  |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange              |                   | ✓                   |                    | ✓                    | out of scope |
| Loggly                      |                   | ✓                   |                    | ✓                    | present      |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                    |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                         |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                   |                   | ✓                   |                    | ✓                    | absent       |
| RSS                         |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                     |                   | ✓                   |                    | ✓                    | out of scope |

### https://cbsnews.com/

News and media, holdout.

| Technology                                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                                     | 1.11.3            | 1.11.3              | 1.11.3             | 1.11.3               | present      |
| core-js                                    | 3.48.0            | 3.48.0              | 3.48.0             | 3.48.0               | present      |
| RequireJS                                  | 2.3.5             | 2.3.5               | 2.3.5              | 2.3.5                | present      |
| Tailwind                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                                    | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr                                   | ✓                 |                     | ✓                  |                      | present      |
| Varnish                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chartbeat                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Comscore                                   | ✓                 |                     | ✓                  |                      | present      |
| Adobe Analytics                            | 2.17.0            | 2.17.0              | 2.17.0             | 2.17.0               | present      |
| Google Publisher Tag                       | ✓                 | 202612100101        | ✓                  | ✓                    | present      |
| Prebid.js                                  | 11.39.0           | 11.39.0             | 11.39.0            | 11.39.0              | present      |
| Amazon Ads                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tealium                                    | ✓                 | 4.49.0              | ✓                  | 4.49.0               | present      |
| Confiant                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID                            | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Novatiq                                    | ✓                 |                     | ✓                  |                      | present      |
| RTB House                                  | ✓                 |                     | ✓                  |                      | present      |
| PubMatic                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenX                                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                                   | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ketch                                      | 2.12              | ✓                   | 2.12               | ✓                    | present      |
| Qualtrics                                  | ✓                 |                     | ✓                  |                      | present      |
| Adobe Audience Manager                     |                   | ✓                   |                    | ✓                    | unverified   |
| Adobe Experience Platform Identity Service |                   | 4.4.1               |                    | 4.4.1                | present      |
| Airship                                    |                   | 2.25.2              |                    | 2.25.2               | unverified   |
| Amazon Publisher Services                  |                   | ✓                   |                    | ✓                    | unverified   |
| AppNexus                                   |                   | ✓                   |                    | ✓                    | out of scope |
| Google AdSense                             |                   | ✓                   |                    | ✓                    | present      |
| GrowthBook                                 |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange                             |                   | ✓                   |                    | ✓                    | out of scope |
| Infolinks                                  |                   | ✓                   |                    | ✓                    | unverified   |
| Intercom                                   |                   | ✓                   |                    | ✓                    | present      |
| jQuery Migrate                             |                   | ✓                   |                    | ✓                    | unverified   |
| LazySizes                                  |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                             |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                                        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                                        |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                                    |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow                                 |                   | ✓                   |                    | ✓                    | unverified   |
| Taboola                                    |                   | ✓                   |                    | ✓                    | absent       |
| Teads                                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://countryliving.com/

News and media, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                   | 16.4.5            | 16.4.5              | 16.4.5             | 16.4.5               | present      |
| React                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                    | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js                   | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| RxJS                      | ✓                 |                     | ✓                  |                      | present      |
| Jotai                     | ✓                 |                     | ✓                  |                      | unverified   |
| Tailwind                  | 4.2.2             | 4.2.2               | 4.2.2              | 4.2.2                | present      |
| Emotion                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rspack                    | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics          | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| Amplitude                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly                  | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| Comscore                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optimizely                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SpeedCurve                | ✓                 | 4.5.3               | ✓                  | 4.5.3                | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.41.0           | 11.41.0             | 11.41.0            | 11.41.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Permutive                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ensighten                 | ✓                 |                     | ✓                  |                      | present      |
| Integral Ad Science       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp                  | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough              | ✓                 |                     | ✓                  |                      | present      |
| Skimlinks                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable                   | ✓                 |                     | ✓                  |                      | present      |
| DataDome                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                  | ✓                 | 202610.1.0          | ✓                  | 202610.1.0           | present      |
| Sailthru                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange            |                   | ✓                   |                    | ✓                    | out of scope |
| LiveRamp ATS              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| Pushly                    |                   | ✓                   |                    | ✓                    | present      |
| reCAPTCHA                 |                   | ✓                   |                    | ✓                    | absent       |
| RSS                       |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                   |                   | ✓                   |                    | ✓                    | out of scope |
| Teads                     |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift                |                   | ✓                   |                    | ✓                    | out of scope |
| Webpack                   |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                    |                   |                     |                    | ✓                    | out of scope |

### https://andhrajyothy.com/

News and media, holdout.

Couldn't be opened with cookies accepted: page.goto: Timeout 30000ms exceeded.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                         | ✓                 | ✓                   |                    |                      | present      |
| Lit                           | 4.2.2             | 3.3.3               |                    |                      | present      |
| jQuery                        | 3.6.0             | 3.6.0               |                    |                      | present      |
| Swiper                        | ✓                 | ✓                   |                    |                      | present      |
| Google Fonts                  | ✓                 | ✓                   |                    |                      | present      |
| Webpack                       | ✓                 |                     |                    |                      | present      |
| Amazon Web Services           | ✓                 | ✓                   |                    |                      | present      |
| Amazon S3                     | ✓                 | ✓                   |                    |                      | present      |
| Amazon CloudFront             | ✓                 | ✓                   |                    |                      | present      |
| jsDelivr                      | ✓                 | ✓                   |                    |                      | present      |
| Google Analytics              | ✓                 | GA4                 |                    |                      | present      |
| Sentry                        | ✓                 | 6.13.3              |                    |                      | present      |
| Google Tag Manager            | ✓                 | ✓                   |                    |                      | absent       |
| Google Publisher Tag          | ✓                 | 202612100101        |                    |                      | present      |
| Criteo                        | ✓                 | ✓                   |                    |                      | present      |
| Google AdSense                | ✓                 | ✓                   |                    |                      | present      |
| Lotame                        | ✓                 | ✓                   |                    |                      | present      |
| ID5                           | ✓                 | ✓                   |                    |                      | present      |
| Yahoo ConnectID               | ✓                 |                     |                    |                      | present      |
| RTB House                     | ✓                 |                     |                    |                      | present      |
| PubMatic                      | ✓                 | ✓                   |                    |                      | present      |
| Google Interactive Media Ads  | ✓                 | ✓                   |                    |                      | present      |
| OpenX                         | ✓                 |                     |                    |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     |                    |                      | present      |
| YouTube                       | ✓                 | ✓                   |                    |                      | present      |
| Funding Choices               | ✓                 | ✓                   |                    |                      | present      |
| AMP                           |                   | ✓                   |                    |                      | out of scope |
| Cart Functionality            |                   | ✓                   |                    |                      | out of scope |
| Campaign Manager 360          |                   | ✓                   |                    |                      | absent       |
| Open Graph                    |                   | ✓                   |                    |                      | out of scope |
| Priority Hints                |                   | ✓                   |                    |                      | out of scope |

### https://military.com/

News and media, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                           | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| core-js                       | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Zod                           | ✓                 |                     | ✓                  |                      | present      |
| Waypoints                     | ✓                 |                     | ✓                  |                      | present      |
| hls.js                        | 1.7.5             | ✓                   | 1.7.5              | ✓                    | present      |
| jsDelivr                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Reddit Pixel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Blockthrough                  | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense                | ✓                 |                     | ✓                  |                      | present      |
| AdForge                       | ✓                 |                     | ✓                  |                      | present      |
| Ads Ninja                     | ✓                 |                     | ✓                  |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| Video.js                      | 8.24.1            | 8.24.1              | 8.24.1             | 8.24.1               | present      |
| reCAPTCHA                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ArcSpan                       |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                        |                   | ✓                   |                    | ✓                    | out of scope |
| Login with Amazon             |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                         |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                           |                   | ✓                   |                    | ✓                    | out of scope |
| Prebid.js                     |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |

### https://mariefrance.fr/

News and media, holdout.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO           | ✓                 | 26.9                | ✓                  | 26.9                 | present      |
| Contact Form 7      | 6.1.2             | ✓                   | 6.1.2              | ✓                    | present      |
| WP Rocket           | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| ElasticPress        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js             | 3.51.0            | 3.51.0              | 3.51.0             | 3.51.0               | present      |
| web-vitals          | 4                 | ✓                   | 4                  | ✓                    | present      |
| vanilla-lazyload    | ✓                 |                     | ✓                  |                      | present      |
| detectIncognito     | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts        | ✓                 |                     | ✓                  |                      | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg               | ✓                 |                     | ✓                  |                      | present      |
| Marfeel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Wysistat            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense      | ✓                 |                     | ✓                  |                      | present      |
| Viously             | ✓                 |                     | ✓                  |                      | present      |
| Sparteo             | ✓                 |                     | ✓                  |                      | present      |
| Actirise            |                   | 4.4.2               |                    | 4.4.2                | unverified   |
| Facebook Pixel      |                   | ✓                   |                    | ✓                    | unverified   |
| Google Tag Manager  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| ID5                 |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| Rw Partners Manager |                   | ✓                   |                    | ✓                    | unverified   |
| Teads               |                   | ✓                   |                    | ✓                    | out of scope |
| Yoast SEO Premium   |                   | 26.9                |                    | 26.9                 | unverified   |

### https://sbs.com.au/

News and media, holdout.

| Technology                        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                           | 15.5.31           | 15.5.31             | 15.5.31            | 15.5.31              | present      |
| Next.js App Router                | ✓                 |                     | ✓                  |                      | present      |
| React                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                           | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Day.js                            | ✓                 |                     | ✓                  |                      | present      |
| hls.js                            | 1.5.14            |                     | 1.5.14             |                      | present      |
| Radix UI                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MUI                               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Emotion                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                           | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chartbeat                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| New Relic                         | 1.281.0           | ✓                   | 1.281.0            | ✓                    | present      |
| Adobe Launch                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag              | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Facebook Pixel                    | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Ad Lightning                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Client Data Layer           |                   | 2.0.2               |                    | 2.0.2                | unverified   |
| Adobe Experience Platform Web SDK |                   | ✓                   |                    | ✓                    | unverified   |
| Google Fonts                      |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph                        |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                    |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                               |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                         |                   | ✓                   |                    |                      | absent       |
| Video.js                          |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals                        |                   | ✓                   |                    | ✓                    | unverified   |

### https://time.com/

News and media, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                   | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router        | ✓                 |                     | ✓                  |                      | present      |
| React                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                    | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js                   | 3.45.1            | 3.45.1              | 3.44.0             | 3.44.0               | present      |
| Day.js                    | ✓                 |                     | ✓                  |                      | present      |
| Zod                       | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lucide                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Fastly                    | ✓                 |                     | ✓                  | ✓                    | present      |
| jsDelivr                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cxense                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog                   | 7.7.0             | ✓                   | 7.7.0              | ✓                    | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.22.0           | 11.22.0             | 11.22.0            | 11.22.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp                  | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough              | ✓                 |                     | ✓                  |                      | present      |
| Lotame                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID           | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Epsilon                   | ✓                 |                     | ✓                  |                      | present      |
| Novatiq                   | ✓                 |                     | ✓                  |                      | present      |
| RTB House                 | ✓                 |                     | ✓                  |                      | present      |
| PubMatic                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenX                     | ✓                 |                     | ✓                  |                      | present      |
| Piano                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube                   | ✓                 |                     | ✓                  |                      | present      |
| reCAPTCHA                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ketch                     | 2.12              | ✓                   | 2.12               | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Contentstack              |                   | ✓                   |                    | ✓                    | unverified   |
| CUE                       |                   | ✓                   |                    | ✓                    | unverified   |
| Facebook Pixel            |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange            |                   | ✓                   |                    | ✓                    | out of scope |
| LiveRamp ATS              |                   | ✓                   |                    | ✓                    | unverified   |
| Media.net                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                       |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                   |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola                   |                   | ✓                   |                    | ✓                    | absent       |
| TripleLift                |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals                |                   | ✓                   |                    | ✓                    | unverified   |
| Varnish                   |                   |                     |                    | ✓                    | out of scope |

### https://nishinippon.co.jp/

News and media, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                   | 15.5.28           | 15.5.28             | 15.5.28            | 15.5.28              | present      |
| Next.js App Router        | ✓                 |                     | ✓                  |                      | present      |
| WordPress                 | ✓                 |                     | ✓                  |                      | present      |
| React                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                   | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Apollo Client             | 3.11.10           |                     | 3.11.10            |                      | present      |
| Swiper                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                  | 3.4.17            | ✓                   | 3.4.17             | ✓                    | present      |
| styled-components         | 5.3.11            | 5.3.11              | 5.3.11             | 5.3.11               | present      |
| Vite                      | ✓                 |                     | ✓                  |                      | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront         | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                     | 1.30.7            |                     | 1.30.7             |                      | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity         | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.21.0           | 11.21.0             | 11.21.0            | 11.21.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel            | 2.9.451           | 2.9.451             | 2.9.451            | ✓                    | present      |
| TikTok Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Taboola                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SmartNews Ads             | ✓                 |                     | ✓                  |                      | present      |
| RTB House                 | ✓                 |                     | ✓                  |                      | present      |
| OpenX                     | ✓                 |                     | ✓                  | ✓                    | present      |
| Cookiebot                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon S3                 |                   | ✓                   |                    | ✓                    | unverified   |
| AMP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Apollo                    |                   | 3.11.10             |                    | 3.11.10              | unverified   |
| Cookie Control            |                   | ✓                   |                    | ✓                    | present      |
| Firebase                  |                   | ✓                   |                    | ✓                    | present      |
| GraphQL                   |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| TypeScript                |                   | ✓                   |                    | ✓                    | unverified   |

### https://irishtimes.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Arc XP               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                | 19.2.3            | 19.2.3              | 19.2.3             | 19.2.3               | present      |
| core-js              | 3.36.1            | 3.36.1              | 3.36.1             | 3.36.1               | present      |
| hls.js               | 0.14.17           |                     | 0.14.17            |                      | present      |
| styled-components    | 5.3.11            | 5.3.11              | 5.3.11             | 5.3.11               | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| OpenResty            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chartbeat            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nativo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sophi                | ✓                 |                     |                    |                      | present      |
| Queryly              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust             | ✓                 | 202601.1.0          | ✓                  |                      | present      |
| Cart Functionality   |                   | ✓                   |                    | ✓                    | out of scope |
| Facebook Pixel       |                   | ✓                   |                    | ✓                    | present      |
| Kaltura              |                   | ✓                   |                    | ✓                    | absent       |
| Nginx                |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals           |                   | ✓                   |                    | ✓                    | unverified   |
| Xtremepush           |                   | ✓                   |                    | ✓                    | unverified   |
| Criteo               |                   |                     | ✓                  | ✓                    | present      |
| ID5                  |                   |                     | ✓                  | ✓                    | present      |
| RTB House            |                   |                     | ✓                  |                      | present      |
| PubMatic             |                   |                     | ✓                  | ✓                    | present      |
| OpenX                |                   |                     | ✓                  | ✓                    | present      |

### https://macworld.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 |                     | ✓                  |                      | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.6.5             | 3.6.5               | 3.6.5              | 3.6.5                | present      |
| Twemoji              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Emotion              | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 |                     | ✓                  | ✓                    | present      |
| Adobe Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Nginx                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ip-api               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.82-beta       | ✓                   | 0.8.78             | ✓                    | present      |
| Parse.ly             | 2.3.0             | 2.3.0               | 2.3.0              | 2.3.0                | present      |
| IO Technologies      | ✓                 |                     | ✓                  |                      | present      |
| Convert              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adnami               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GeoEdge              | ✓                 |                     | ✓                  |                      | present      |
| Nativo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| KickFire             | ✓                 |                     | ✓                  |                      | present      |
| YouTube              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Hello Bar            |                   | ✓                   |                    | ✓                    | present      |
| Idg B2b Base Theme   |                   | ✓                   |                    | ✓                    | unverified   |
| JW Player            |                   | ✓                   |                    | ✓                    | unverified   |
| Linkedin Insight Tag |                   | ✓                   |                    | ✓                    | absent       |
| Macworld Child Theme |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Railway              |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola              |                   | ✓                   |                    | ✓                    | present      |
| Yoast SEO Premium    |                   | 22.8                |                    | 22.8                 | unverified   |
| web-vitals           |                   |                     | ✓                  | ✓                    | present      |
| unpkg                |                   |                     | ✓                  |                      | present      |
| Audigent             |                   |                     | ✓                  |                      | present      |
| FingerprintJS        |                   |                     |                    | ✓                    | unverified   |

### https://purepeople.com/

News and media, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                     | ✓                 | ✓                   | ✓                  |                      | present      |
| core-js                   | 3.45.1            | 3.45.1              | 3.45.1             | 3.45.1               | present      |
| Emotion                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts              | ✓                 |                     | ✓                  |                      | present      |
| Vite                      | ✓                 |                     | ✓                  |                      | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.36.0           | 11.36.0             | 11.36.0            | 11.36.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science       | ✓                 |                     | ✓                  |                      | present      |
| LiveRamp                  | ✓                 |                     | ✓                  |                      | present      |
| Lotame                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pubstack                  | ✓                 |                     | ✓                  |                      | present      |
| ID5                       | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| Epsilon                   | ✓                 |                     | ✓                  |                      | present      |
| Teads                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| First-ID                  |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| mediarithmics             |                   | ✓                   |                    |                      | unverified   |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals                |                   | ✓                   |                    | ✓                    | unverified   |

### https://thehackernews.com/

News and media, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare Rocket Loader | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://livescience.com/

News and media, test set.

| Technology                       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                           | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Lit                              | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Alpine.js                        | 3.14.1            | 3.14.1              | 3.14.1             | 3.14.1               | present      |
| core-js                          | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| Day.js                           | ✓                 |                     | ✓                  |                      | present      |
| Zod                              | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                         | ✓                 |                     | ✓                  |                      | present      |
| Tailwind                         | 4.3.0             | 4.3.0               | 4.3.0              | 4.3.0                | present      |
| Heroicons                        | ✓                 |                     | ✓                  |                      | unverified   |
| Google Fonts                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                          | ✓                 |                     | ✓                  |                      | present      |
| Rspack                           | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                       | ✓                 |                     | ✓                  |                      | present      |
| Fastly                           | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr                         | ✓                 | ✓                   | ✓                  |                      | present      |
| Chargebee                        | ✓                 | 2                   | ✓                  | 2                    | present      |
| Google Analytics                 | ✓                 | GA4                 | ✓                  | ✓                    | present      |
| Contentsquare                    | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Comscore                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DotMetrics                       | ✓                 |                     | ✓                  |                      | present      |
| Sentry                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js                        | 11.34.0           | 11.34.0             | 11.34.0            | 11.34.0              | present      |
| Amazon Ads                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                   | 2.9.451           | 2.9.451             | 2.9.451            | ✓                    | present      |
| Criteo                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising            | ✓                 |                     | ✓                  |                      | absent       |
| Permutive                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp                         | ✓                 |                     | ✓                  |                      | present      |
| 33Across                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                              | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| LiveIntent                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| European Unified ID              | ✓                 |                     | ✓                  |                      | present      |
| Bombora                          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Captify                          | ✓                 |                     | ✓                  |                      | present      |
| OpenX                            | ✓                 |                     | ✓                  |                      | out of scope |
| Google Reader Revenue Manager    | ✓                 |                     | ✓                  |                      | present      |
| Firework                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sourcepoint                      | ✓                 |                     | ✓                  |                      | present      |
| Viafoura                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pushly                           | ✓                 | 3.8.1               | ✓                  | 3.8.1                | present      |
| AdRoll                           |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Publisher Services        |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services              |                   | ✓                   |                    | ✓                    | unverified   |
| Font Awesome                     |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange                   |                   | ✓                   |                    | ✓                    | out of scope |
| Ipsos DotMetrics                 |                   | ✓                   |                    | ✓                    | unverified   |
| LiveRamp ATS                     |                   | ✓                   |                    | ✓                    | unverified   |
| Loadable-Components              |                   | ✓                   |                    | ✓                    | unverified   |
| meta-capi-param-builder-clientjs |                   | ✓                   |                    |                      | unverified   |
| Open Graph                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                   |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                              |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                          |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift                       |                   | ✓                   |                    | ✓                    | out of scope |

### https://morgenpost.de/

News and media, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Zod                 | ✓                 |                     | ✓                  |                      | present      |
| Tailwind            | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snowplow            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tealium             | ✓                 |                     | ✓                  |                      | present      |
| Piano               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Consentmanager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cxense              |                   | ✓                   |                    | ✓                    | present      |
| Facebook Pixel      |                   | ✓                   |                    | ✓                    | unverified   |
| Kaltura             |                   | ✓                   |                    | ✓                    | absent       |
| Onsen UI            |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                 |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |
| Storyblok           |                   | ✓                   |                    | ✓                    | present      |

### https://20min.ch/

News and media, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js               | ✓                 |                     | ✓                  |                      | present      |
| Swiper               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components    | 6.5.3             | 6.5.3               | 6.5.3              | 6.5.3                | present      |
| Webpack              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront    | ✓                 | ✓                   | ✓                  |                      | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Echobox              | ✓                 |                     | ✓                  |                      | present      |
| Kilkaya              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| VWO                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog              | 7.16.0            | ✓                   | 7.16.0             | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense       | ✓                 | ✓                   |                    |                      | unverified   |
| Brandmetrics         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdSense for Search   | ✓                 |                     | ✓                  |                      | present      |
| OneTrust             | ✓                 | 202610.1.0          | ✓                  | 202610.1.0           | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       |                   | ✓                   |                    | ✓                    | unverified   |
| Google Analytics     |                   | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    |                      | out of scope |
| MUI                  |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Video.js             |                   | ✓                   |                    | ✓                    | unverified   |
| Google Publisher Tag |                   |                     | ✓                  |                      | present      |
| Prebid.js            |                   |                     | 11.40.0            |                      | present      |
| Criteo               |                   |                     | ✓                  |                      | present      |
| Permutive            |                   |                     | ✓                  |                      | present      |
| Confiant             |                   |                     | ✓                  |                      | present      |
| Xandr                |                   |                     | ✓                  |                      | present      |
| RTB House            |                   |                     | ✓                  |                      | present      |
| Adagio               |                   |                     | ✓                  |                      | present      |
| Index Exchange       |                   |                     |                    | ✓                    | out of scope |
| PubMatic             |                   |                     |                    | ✓                    | out of scope |
| Magnite              |                   |                     |                    | ✓                    | out of scope |
| Teads                |                   |                     |                    | ✓                    | out of scope |
| TripleLift           |                   |                     |                    | ✓                    | out of scope |

### https://foreignaffairs.com/

News and media, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Drupal                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                   | 4.0.0             | 4.0.0               | 4.0.0              | 4.0.0                | present      |
| js-cookie                | ✓                 |                     | ✓                  |                      | present      |
| Webpack                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                   | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag     | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Microsoft Advertising    | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| YouTube                  | ✓                 |                     | ✓                  |                      | present      |
| hCaptcha                 | ✓                 |                     | ✓                  | ✓                    | present      |
| CookieYes                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sailthru                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel           |                   | ✓                   |                    | ✓                    | unverified   |
| Font Awesome             |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                |                   | ✓                   |                    | ✓                    | present      |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |

### https://abplive.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Swiper               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                | 1.28.0            | 1.28.0              | 1.28.0             | 1.28.0               | present      |
| Firebase             | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Quantcast            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai mPulse        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang            | 1.792.0           | 1.792.0             | 1.792.0            | 1.792.0              | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Confiant             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Skimlinks            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID      | ✓                 |                     | ✓                  |                      | present      |
| RTB House            | ✓                 |                     | ✓                  |                      | present      |
| AdPushup             | ✓                 |                     | ✓                  |                      | present      |
| OpenX                | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AccuWeather          |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon S3            |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Izooto               |                   | ✓                   |                    | ✓                    | present      |
| jQuery               |                   | 3.6.0               |                    | 3.6.0                | present      |
| jQuery CDN           |                   | ✓                   |                    | ✓                    | present      |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Prebid.js            |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic             |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA            |                   | ✓                   |                    |                      | absent       |
| Magnite              |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola              |                   | ✓                   |                    | ✓                    | absent       |
| Teads                |                   | ✓                   |                    | ✓                    | out of scope |

### https://kurier.at/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| LazySizes          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bitmovin           |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality |                   | ✓                   |                    | ✓                    | out of scope |
| INFOnline          |                   | ✓                   |                    | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Piano              |                   |                     |                    |                      | present      |

### https://chip.de/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Vike                      | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Solid                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                    | ✓                 |                     | ✓                  |                      | unverified   |
| core-js                   | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| Zod                       | ✓                 |                     | ✓                  |                      | present      |
| Webpack                   | ✓                 |                     | ✓                  |                      | present      |
| Parcel                    | ✓                 |                     | ✓                  |                      | present      |
| Auth0                     | ✓                 |                     | ✓                  |                      | present      |
| Snowplow                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 |                     | ✓                  | ✓                    | present      |
| Tealium                   | ✓                 | 4.48.0              | ✓                  | 4.48.0               | present      |
| SuperNext                 | ✓                 |                     | ✓                  |                      | present      |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                       |                   | ✓                   |                    | ✓                    | out of scope |
| TypeScript                |                   | ✓                   |                    | ✓                    | out of scope |
| Varify                    |                   | ✓                   |                    | ✓                    | present      |
| Vite                      |                   | ✓                   |                    | ✓                    | unverified   |
| Hotjar                    |                   |                     | ✓                  |                      | present      |
| Prebid.js                 |                   |                     | 11.42.0            | 11.42.0              | present      |
| Amazon Ads                |                   |                     | ✓                  | ✓                    | present      |
| Criteo                    |                   |                     | ✓                  | ✓                    | present      |
| Permutive                 |                   |                     | ✓                  | ✓                    | present      |
| Confiant                  |                   |                     | ✓                  | ✓                    | present      |
| LiveRamp                  |                   |                     | ✓                  |                      | present      |
| Lotame                    |                   |                     | ✓                  | ✓                    | present      |
| Adnami                    |                   |                     | ✓                  | ✓                    | present      |
| ID5                       |                   |                     | ✓                  | 1.0.104              | present      |
| Epsilon                   |                   |                     | ✓                  |                      | present      |
| Xandr                     |                   |                     | ✓                  |                      | present      |
| Adex                      |                   |                     |                    | 2                    | present      |
| Amazon Publisher Services |                   |                     |                    | ✓                    | unverified   |
| Brand Metrics             |                   |                     |                    | ✓                    | unverified   |
| CleverPush                |                   |                     |                    | ✓                    | unverified   |
| Index Exchange            |                   |                     |                    | ✓                    | out of scope |
| PubMatic                  |                   |                     |                    | ✓                    | out of scope |
| Magnite                   |                   |                     |                    | ✓                    | out of scope |
| TripleLift                |                   |                     |                    | ✓                    | out of scope |
| Utiq                      |                   |                     |                    | ✓                    | unverified   |

### https://united-domains.de/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Emarsys            |                   | ✓                   |                    | ✓                    | unverified   |
| Google Tag Manager |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PayPal             |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| Sentry             |                   | 6.19.6              |                    |                      | present      |

### https://uni-hamburg.de/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery             | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| core-js            | 2.5.7             | 2.5.7               | 2.5.7              | 2.5.7                | present      |
| web-vitals         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| iframe-resizer     | ✓                 |                     | ✓                  |                      | present      |
| Slick              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server | 2.4.58            | 2.4.58              | 2.4.58             | 2.4.58               | present      |
| etracker           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Phusion Passenger  |                   | ✓                   |                    | ✓                    | present      |
| Plyr               |                   | ✓                   |                    | ✓                    | present      |
| Ruby               |                   | ✓                   |                    | ✓                    | out of scope |
| Ubuntu             |                   | ✓                   |                    | ✓                    | present      |

### https://kamigame.jp/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 |                     | ✓                  |                      | present      |
| Vue                      | ✓                 |                     | ✓                  |                      | unverified   |
| Lit                      | 1.4.1             | 1.4.1               | 1.4.1              | 1.4.1                | present      |
| core-js                  | 3.18.2            | 3.18.2              | 3.18.2             | 3.18.2               | present      |
| Swiper                   | 6.8.4             | ✓                   | 6.8.4              | ✓                    | present      |
| Amazon Web Services      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                   | ✓                 | 6.13.2              | ✓                  | 6.13.2               | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag     | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Criteo                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Magnite                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RTB House                | ✓                 |                     | ✓                  |                      | present      |
| fluct                    | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AMP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                      |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                |                   | ✓                   |                    |                      | absent       |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |
| Zucks                    |                   | ✓                   |                    | ✓                    | present      |

### https://value-domain.com/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                      | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| core-js                     | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Slick                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity           | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Ahrefs Web Analytics        | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel              | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads                  | ✓                 | 0.1.106             | ✓                  | 0.1.106              | present      |
| Yahoo! JAPAN Ads            | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                      |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals                  |                   | ✓                   |                    | ✓                    | unverified   |
| Google Translate            |                   |                     |                    |                      | present      |
| DocsBot                     |                   |                     |                    |                      | present      |
| GlobalSign Secure Site Seal |                   |                     |                    | ✓                    | unverified   |

### https://sponichi.co.jp/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                    | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate            | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| jQuery UI                 | 1.10.4            | 1.10.4              | 1.10.4             | 1.10.4               | present      |
| Swiper                    | 3.4.2             | ✓                   | 3.4.2              | ✓                    | present      |
| Flickity                  | 2.1.2             | ✓                   | 2.1.2              | ✓                    | present      |
| Google Fonts              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| cdnjs                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish                   | 7.6               | 7.6                 | 7.6                | 7.6                  | present      |
| Google Analytics          | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity         | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| Cxense                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Piano Analytics           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag      | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Prebid.js                 | 11.48.0           | 11.48.0             | 11.48.0            | 11.48.0              | present      |
| Amazon Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Magnite                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intimate Merger           | ✓                 |                     | ✓                  |                      | present      |
| RTB House                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Piano                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Publisher Services |                   | ✓                   |                    | ✓                    | unverified   |
| AMP                       |                   | ✓                   |                    | ✓                    | out of scope |
| core-js                   |                   | ✓                   |                    | ✓                    | present      |
| CUE                       |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange            |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery CDN                |                   | ✓                   |                    | ✓                    | present      |
| jquery-cookie             |                   | 1.4.1               |                    | 1.4.1                | unverified   |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| Packery                   |                   | 2.1.2               |                    | 2.1.2                | unverified   |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                  |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola                   |                   | ✓                   |                    | ✓                    | absent       |

### https://suumo.jp/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 |                     | ✓                  |                      | present      |
| jQuery               | 1.4.2             | 1.4.2               | 1.4.2              | 1.4.2                | present      |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Apache HTTP Server   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 |                     | ✓                  |                      | absent       |
| Adobe Analytics      | 2.5.0             | 2.5.0               | 2.5.0              | 2.5.0                | present      |
| VWO                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| TikTok Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| The Trade Desk       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360 | ✓                 |                     | ✓                  | ✓                    | present      |
| Spotify Pixel        | ✓                 |                     | ✓                  |                      | present      |
| Yahoo! JAPAN Ads     | ✓                 |                     | ✓                  |                      | present      |
| FreakOut             |                   | ✓                   |                    | ✓                    | present      |
| ID5                  |                   | ✓                   |                    | ✓                    | out of scope |
| Java                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow           |                   | ✓                   |                    | ✓                    | unverified   |
| web-vitals           |                   | ✓                   |                    | ✓                    | unverified   |
| Yahoo Ads            |                   | ✓                   |                    | ✓                    | absent       |

### https://pensador.com/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Lit                           | 3.3.3             | 2.8.0               | 3.3.3              | 2.8.0                | present      |
| jQuery                        | 1.12.4            | 1.12.4              | 1.12.4             | 1.12.4               | present      |
| core-js                       | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Awesomplete                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook SDK for JavaScript   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                  | ✓                 |                     | ✓                  |                      | present      |
| Webpack                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity             | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag          | ✓                 | 202612100101        | ✓                  | 202612100101         | present      |
| Amazon Ads                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Criteo                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                           | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| Yahoo ConnectID               | ✓                 |                     | ✓                  |                      | present      |
| Audigent                      | ✓                 |                     | ✓                  |                      | present      |
| Epsilon                       | ✓                 |                     | ✓                  |                      | present      |
| RTB House                     | ✓                 |                     | ✓                  |                      | present      |
| PubMatic                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| InsurAds                      | ✓                 |                     | ✓                  |                      | present      |
| OpenX                         | ✓                 |                     | ✓                  |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adform                        |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Publisher Services     |                   | ✓                   |                    | ✓                    | unverified   |
| Index Exchange                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                           |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                       |                   | ✓                   |                    | ✓                    | out of scope |
| Sovrn                         |                   | ✓                   |                    | ✓                    | out of scope |
| Substack                      |                   | ✓                   |                    | ✓                    | unverified   |
| Teads                         |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Web Services           |                   |                     |                    | ✓                    | unverified   |

### https://ulisboa.pt/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

### https://planalto.gov.br/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict    |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ---------- |
| Vercel Speed Insights |                   | ✓                   |                    |                      | unverified |

### https://amazon.com.br/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |

### https://itmexpo.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery         | 1.11.3            | 1.11.3              | 1.11.3             | 1.11.3               | present      |
| jQuery UI      | 1.12.0            | 1.12.0              | 1.12.0             | 1.12.0               | present      |
| Slick          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| VK Open API    | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx          | 1.30.9            | 1.30.9              | 1.30.9             | 1.30.9               | present      |
| Yandex Metrica | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| 1C-Bitrix      |                   | ✓                   |                    | ✓                    | present      |
| jQuery Migrate |                   | ✓                   |                    | ✓                    | unverified   |
| PHP            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA            |                   | ✓                   |                    | ✓                    | out of scope |
| VK Pixel       |                   | ✓                   |                    | ✓                    | present      |

### https://mos.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js           | 12.1.6            | 12.1.6              | 12.1.6             | 12.1.6               | present      |
| React             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact            | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js           | 3.26.1            | 3.26.1              | 3.26.1             | 3.26.1               | present      |
| Day.js            | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify         | 2.5.8             |                     | 2.5.8              |                      | present      |
| js-xss            | ✓                 |                     | ✓                  |                      | present      |
| IMask             | ✓                 |                     | ✓                  |                      | present      |
| Swiper            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components | 5.3.0             | 5.3.0               | 5.3.0              | 5.3.0                | present      |
| Webpack           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yandex Metrica    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Top.Mail.Ru       | ✓                 |                     | ✓                  |                      | present      |
| Sentry            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA               |                   | ✓                   |                    | ✓                    | out of scope |

### https://vedomosti.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Express                    | ✓                 |                     | ✓                  |                      | present      |
| Vue                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                     | ✓                 |                     | ✓                  |                      | unverified   |
| Day.js                     | ✓                 |                     | ✓                  |                      | present      |
| Zod                        | ✓                 |                     | ✓                  |                      | present      |
| IMask                      | ✓                 |                     | ✓                  |                      | present      |
| Vite                       | ✓                 |                     | ✓                  |                      | present      |
| Yandex Metrica             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveInternet               | ✓                 |                     | ✓                  |                      | present      |
| Top.Mail.Ru                | ✓                 |                     | ✓                  |                      | present      |
| Varioqub                   | ✓                 |                     | ✓                  |                      | present      |
| Sentry                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yandex Advertising Network | ✓                 |                     | ✓                  |                      | present      |
| ADFOX                      |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                        |                   | ✓                   |                    | ✓                    | out of scope |

### https://adtec.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React Router   | 7.18.0            | 7.18.0              | 7.18.0             | 7.18.0               | present      |
| React          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lucide         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts   | ✓                 |                     | ✓                  |                      | present      |
| Vite           | ✓                 |                     | ✓                  |                      | present      |
| IIS            | 10.0              |                     | 10.0               |                      | present      |
| Yandex Metrica | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| shadcn/ui      |                   | ✓                   |                    | ✓                    | unverified   |

### https://wpscdn.cn/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

Couldn't be opened with cookies accepted: page.goto: Timeout 30000ms exceeded.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Vue                | ✓                 | ✓                   |                    |                      | unverified   |
| core-js            | 2.6.12            | 2.6.12              |                    |                      | present      |
| Webpack            | ✓                 |                     |                    |                      | present      |
| Google Analytics   | ✓                 | GA4                 |                    |                      | present      |
| Baidu Tongji       | ✓                 | ✓                   |                    |                      | present      |
| Google Tag Manager | ✓                 | ✓                   |                    |                      | absent       |
| Babel              |                   | ✓                   |                    |                      | out of scope |

### https://whatspos.com/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict    |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ---------- |
| React Router        | 6                 | 6                   | 6                  | 6                    | present    |
| React               | ✓                 | ✓                   | ✓                  | ✓                    | present    |
| core-js             | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present    |
| Webpack             | ✓                 |                     | ✓                  |                      | present    |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present    |
| Amazon S3           | ✓                 | ✓                   | ✓                  | ✓                    | present    |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present    |
| Ant Design          |                   | ✓                   |                    | ✓                    | unverified |

### https://shopee.tw/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React              | 19.2.1            |                     | 19.2.1             | 19.2.1               | present      |
| core-js            | 3.32.2            |                     | 3.29.0             | 3.29.0               | present      |
| PubSubJS           | ✓                 |                     | ✓                  |                      | present      |
| js-sha256          | ✓                 |                     | ✓                  |                      | present      |
| Radix UI           | ✓                 |                     | ✓                  |                      | present      |
| Rspack             | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel     | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| X Pixel            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cart Functionality |                   |                     |                    | ✓                    | out of scope |
| Open Graph         |                   |                     |                    | ✓                    | out of scope |
| Priority Hints     |                   |                     |                    | ✓                    | out of scope |
| Redux              |                   |                     |                    | ✓                    | unverified   |
| Sentry             |                   |                     |                    | ✓                    | present      |

### https://zstaticcdn.com/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.3.5            | 16.3.5              | 16.3.5             | 16.3.5               | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui          | ✓                 |                     | ✓                  |                      | present      |
| React Aria         | ✓                 |                     | ✓                  |                      | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lucide             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |

### https://biprecherche.com/

Small-business sites made with website builders, holdout.

| Technology                                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                                 | 7.1.5             | 7.1.5               | 7.1.5              | 7.1.5                | present      |
| Yoast SEO                                 | 29.1              | 29.1                | 29.1               | 29.1                 | present      |
| Contact Form 7                            | 6.2.6             | 6.2.6               | 6.2.6              | 6.2.6                | present      |
| WPML                                      | 5.4.2             | 5.4.2               | 5.4.2              | 5.4.2                | present      |
| jQuery                                    | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                            | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js                                   | 3.39.0            | 3.39.0              | 3.39.0             | 3.39.0               | present      |
| Modernizr                                 | 3.12.0            | ✓                   | 3.12.0             | ✓                    | present      |
| Twemoji                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GoDaddy                                   | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics                          | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Tag Manager                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising                     | ✓                 |                     | ✓                  |                      | absent       |
| Vimeo                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CookieYes                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Avada                                     |                   | ✓                   |                    | ✓                    | unverified   |
| Avada Child Theme                         |                   | ✓                   |                    | ✓                    | unverified   |
| Bootstrap                                 |                   | 3.3.5               |                    | 3.3.5                | absent       |
| Fusion Builder                            |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                                    |                   | ✓                   |                    | ✓                    | out of scope |
| LayerSlider                               |                   | 7.9.11              |                    | 7.9.11               | unverified   |
| MySQL                                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                            |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                                       |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit                                  |                   | 1.194.0             |                    | 1.194.0              | present      |
| Site Kit by Google                        |                   | 1.194.0             |                    | 1.194.0              | unverified   |
| Sitepress Multilingual CMS                |                   | ✓                   |                    | ✓                    | unverified   |
| WP Logo Showcase Responsive Slider Slider |                   | ✓                   |                    | ✓                    | unverified   |

### https://wiki.gg/

Small-business sites made with website builders, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AngularJS                |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Wix                      |                   |                     |                    |                      | present      |
| Cloudflare Web Analytics |                   |                     |                    |                      | present      |
| React                    |                   |                     |                    |                      | present      |
| Sentry                   |                   |                     |                    |                      | present      |
| Google AdSense           |                   |                     |                    |                      | present      |
| Google Analytics         |                   |                     |                    |                      | present      |
| GSAP                     |                   |                     |                    |                      | present      |
| Zod                      |                   |                     |                    |                      | present      |
| Webpack                  |                   |                     |                    |                      | present      |

### https://admaster.cc/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| Zod                     | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://ukrainealarm.com/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| js-xss                  | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://digimedia.com/

Small-business sites made with website builders, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace          | ✓                 | 7.1                 |                    | ✓                    | present      |
| React                | ✓                 |                     |                    |                      | present      |
| core-js              | 3.26.0            | 3.26.0              |                    |                      | present      |
| Modernizr            | 2.8.3             | 2.8.3               |                    |                      | present      |
| YUI                  | 3.17.2            | 3.17.2              |                    |                      | present      |
| Google Fonts         | ✓                 | ✓                   |                    |                      | present      |
| Webpack              | ✓                 |                     |                    |                      | present      |
| Rspack               | ✓                 |                     |                    |                      | present      |
| Cart Functionality   |                   | ✓                   |                    |                      | out of scope |
| Open Graph           |                   | ✓                   |                    |                      | out of scope |
| Priority Hints       |                   | ✓                   |                    |                      | out of scope |
| Squarespace Commerce |                   | 7.1                 |                    |                      | present      |
| web-vitals           |                   | ✓                   |                    |                      | unverified   |

### https://uadns.com/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| Lodash                  | 4.17.21           |                     | 4.17.21            |                      | present      |
| Nginx                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | ✓                 | 2.9.285             | ✓                  | 2.9.285              | present      |
| Google Ads              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ClickCease              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals              |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://psychprep.com/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |
| Zod                     |                   |                     | ✓                  |                      | present      |

### https://aylanetworks.com/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| js-xss                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| ZoomInfo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Kwanzoo                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix eCommerce           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://ussp.io/

Small-business sites made with website builders, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Tilda          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery         | 1.10.2            | 1.10.2              | 1.10.2             | 1.10.2               | present      |
| Google Fonts   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts    | ✓                 | 1.21.0              | ✓                  | 1.21.0               | present      |
| Yandex Metrica | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |

### https://dmac-solutions.net/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| RequireJS               | 2.3.6             | 2.3.6               | 2.3.6              | 2.3.6                | present      |
| Zod                     | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Surge                   |                   | ✓                   |                    | ✓                    | unverified   |
| Wix eCommerce           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://keystone.work/

Small-business sites made with website builders, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Apache HTTP Server | ✓                 | ✓                   | ✓                  | ✓                    | present |

### https://tradedoubler.com/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| core-js                 | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| RequireJS               | 2.3.6             | 2.3.6               | 2.3.6              | 2.3.6                | present      |
| Zod                     | ✓                 |                     |                    |                      | present      |
| js-xss                  | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Microsoft Advertising   | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| CookieHub               | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI                |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Surge                   |                   | ✓                   |                    | ✓                    | unverified   |
| Wix eCommerce           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://ohmy.bid/

Small-business sites made with website builders, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Tilda          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper         | 14.5.0            | 14.5.0              | 14.5.0             | 14.5.0               | present      |
| Google Fonts   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DDoS-Guard     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |
| scrollbooster  |                   | 3                   |                    | 3                    | unverified   |

### https://nic.ai/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| Zod                     | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI                |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix eCommerce           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |

### https://podscribe.com/

Small-business sites made with website builders, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace           | ✓                 | 7.1                 | ✓                  | 7.1                  | present      |
| React                 | ✓                 |                     | ✓                  |                      | present      |
| Preact                | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js               | 3.26.0            | 3.26.0              | 3.26.0             | 3.26.0               | present      |
| Modernizr             | 2.8.3             | 2.8.3               | 2.8.3              | 2.8.3                | present      |
| YUI                   | 3.17.2            | 3.17.2              | 3.17.2             | 3.17.2               | present      |
| Goober                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts           | ✓                 | 1.21.0              | ✓                  | 1.21.0               | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Rspack                | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| Termly                | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Intercom              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Podscribe             |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Squarespace Commerce  |                   | 7.1                 |                    | 7.1                  | present      |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://programmaticx.ai/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | unverified   |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |
| Zod                     |                   |                     | ✓                  |                      | unverified   |

### https://linkplay.com/

Small-business sites made with website builders, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace          | ✓                 | 7                   |                    | ✓                    | present      |
| React                | ✓                 |                     |                    |                      | present      |
| jQuery               | 3.6.0             | 3.6.0               |                    |                      | present      |
| core-js              | 3.26.0            | 3.26.0              |                    |                      | present      |
| Modernizr            | 2.8.3             | 2.8.3               |                    |                      | present      |
| YUI                  | 3.17.2            | 3.17.2              |                    |                      | present      |
| Adobe Fonts          | ✓                 | 1.21.0              |                    |                      | present      |
| Webpack              | ✓                 |                     |                    |                      | present      |
| Rspack               | ✓                 |                     |                    |                      | present      |
| Google Analytics     | ✓                 | GA4                 |                    |                      | present      |
| Google Tag Manager   | ✓                 | ✓                   |                    |                      | absent       |
| Freshworks CRM       |                   | ✓                   |                    |                      | present      |
| Open Graph           |                   | ✓                   |                    |                      | out of scope |
| Priority Hints       |                   | ✓                   |                    |                      | out of scope |
| Squarespace Commerce |                   | 7                   |                    |                      | present      |
| web-vitals           |                   | ✓                   |                    |                      | unverified   |

### https://youradchoices.ca/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace             |                   | ✓                   | ✓                  | 7                    | present      |
| React                   |                   |                     | ✓                  |                      | present      |
| jQuery                  |                   |                     | 2.2.0              | 2.2.0                | present      |
| core-js                 |                   |                     | 3.26.0             | 3.26.0               | present      |
| Modernizr               |                   |                     | 2.8.3              | 2.8.3                | present      |
| YUI                     |                   |                     | 3.17.2             | 3.17.2               | present      |
| Adobe Fonts             |                   |                     | ✓                  | 1.21.0               | present      |
| Webpack                 |                   |                     | ✓                  |                      | present      |
| Rspack                  |                   |                     | ✓                  |                      | present      |
| cdnjs                   |                   |                     | ✓                  | ✓                    | present      |
| Google Hosted Libraries |                   |                     | ✓                  | ✓                    | present      |
| Google Analytics        |                   |                     | ✓                  | GA4                  | present      |
| Sentry                  |                   |                     | ✓                  | ✓                    | present      |
| Google Tag Manager      |                   |                     | ✓                  | ✓                    | absent       |
| flag-icon-css           |                   |                     |                    | 2.6.0                | unverified   |
| Open Graph              |                   |                     |                    | ✓                    | out of scope |
| Priority Hints          |                   |                     |                    | ✓                    | out of scope |
| RSS                     |                   |                     |                    | ✓                    | out of scope |
| Squarespace Commerce    |                   |                     |                    | 7                    | present      |
| web-vitals              |                   |                     |                    | ✓                    | unverified   |

### https://mysterium.network/

Small-business sites made with website builders, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                    | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash                  | 4.18.1            |                     | 4.18.1             |                      | present      |
| Zod                     | ✓                 |                     | ✓                  |                      | present      |
| Vite                    | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                  | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Intercom                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI                |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage           |                   | ✓                   |                    | ✓                    | unverified   |
| Wix.com Website Builder |                   | ✓                   |                    | ✓                    | unverified   |
| Google Analytics        |                   |                     | ✓                  | ✓                    | present      |
| Google Tag Manager      |                   |                     | ✓                  | ✓                    | absent       |

### https://steaminventoryhelper.com/

Small-business sites made with website builders, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare Rocket Loader | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals               |                   | ✓                   |                    | ✓                    | unverified   |

### https://dsiglobal.com/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | ✓                 |                     | ✓                  |                      | present      |
| Preact                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                  | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| GSAP                    | 3.15.0            | 3.15.0              | 3.15.0             | 3.15.0               | present      |
| core-js                 | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Swiper                  | 14.2.0            | 14.2.0              | 14.2.0             | 14.2.0               | present      |
| Goober                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ZoomInfo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| StackAdapt              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Ads             | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Chat            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms           | ✓                 |                     | ✓                  |                      | present      |
| 6sense                  |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Lottie                  |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |

### https://saharaai.com/

Small-business sites made with website builders, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Framer                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| Framer 9801af1        |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Naver Analytics       |                   | ✓                   |                    | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://snapkit.com/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Docusaurus           | 3.9.2             | 3.9.2               | 3.9.2              | 3.9.2                | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js              | 3.25.5            | 3.25.5              | 3.25.5             | 3.25.5               | present      |
| Lodash               | 4.17.21           |                     | 4.17.21            |                      | present      |
| Apollo Client        | 3.13.8            |                     | 3.13.8             |                      | present      |
| Emotion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome         | 6.7.2             |                     | 6.7.2              |                      | present      |
| Google Fonts         | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia DocSearch    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apollo               |                   | 3.13.8              |                    | 3.13.8               | unverified   |
| Contentful           |                   | ✓                   |                    | ✓                    | present      |
| Google Cloud         |                   | ✓                   |                    | ✓                    | present      |
| GraphQL              |                   | ✓                   |                    | ✓                    | unverified   |
| Linkedin Insight Tag |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| TypeScript           |                   | ✓                   |                    | ✓                    | unverified   |

### https://perl.com/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Hugo               | 0.161.1           | 0.161.1             | 0.161.1            | 0.161.1              | present      |
| Bootstrap          | 3.2.0             | ✓                   | 3.2.0              | ✓                    | present      |
| Fastly             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx              | 1.30.7            | 1.30.7              | 1.30.7             | 1.30.7               | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish            |                   | ✓                   |                    | ✓                    | out of scope |

### https://netbird.io/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router   | ✓                 |                     | ✓                  |                      | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Linkedin Insight Tag |                   | ✓                   |                    |                      | present      |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Webpack              |                   |                     | ✓                  |                      | present      |
| Google Analytics     |                   |                     | ✓                  | ✓                    | present      |
| Microsoft Clarity    |                   |                     | 0.8.82-beta        |                      | present      |
| Matomo               |                   |                     | ✓                  | ✓                    | present      |
| HubSpot Analytics    |                   |                     | ✓                  | ✓                    | absent       |
| Vector               |                   |                     | ✓                  |                      | present      |
| Google Tag Manager   |                   |                     | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag |                   |                     | ✓                  | ✓                    | present      |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| Reddit Pixel         |                   |                     | ✓                  |                      | present      |
| Facebook Pixel       |                   |                     |                    | ✓                    | unverified   |
| Matomo Tag Manager   |                   |                     |                    | ✓                    | unverified   |

### https://dev.to/

Developer and documentation sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| focus-visible      | ✓                 |                     | ✓                  |                      | present      |
| Heroku             | ✓                 |                     | ✓                  |                      | present      |
| Fastly             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Honeybadger        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| YouTube            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ahoy               |                   | ✓                   |                    | ✓                    | unverified   |
| InstantClick       |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Ruby               |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish            |                   | ✓                   |                    | ✓                    | out of scope |

### https://adobe.io/

Developer and documentation sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Adobe Experience Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DOMPurify                | 3.4.11            |                     | 3.4.11             | 3.4.11               | present      |
| Marked                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts              | ✓                 |                     | ✓                  |                      | present      |
| Fastly                   | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                    | ✓                 |                     | ✓                  | ✓                    | present      |
| Algolia                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| algoliasearch            |                   | 5.47.0              |                    | 5.47.0               | unverified   |
| instantsearch.js         |                   | 4.86.1              |                    | 4.86.1               | unverified   |
| Java                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |

### https://ipinfo.io/

Developer and documentation sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 15.5.29           | 15.5.29             | 15.5.29            | 15.5.29              | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                   | 3.3.2             | 2.7.4               |                    |                      | present      |
| core-js               | 3.0.1             | 3.0.1               |                    |                      | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            |                     | 3.4.19             |                      | present      |
| Goober                | ✓                 |                     |                    |                      | present      |
| Lucide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Iconify               | ✓                 |                     | ✓                  |                      | unverified   |
| Adobe Fonts           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Google Cloud          | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | ✓                   |                    |                      | present      |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.78            |                     |                    |                      | present      |
| Snowplow              | 3.24.3            |                     |                    |                      | present      |
| HubSpot Analytics     | ✓                 | ✓                   |                    |                      | present      |
| Amplitude             | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   |                    |                      | present      |
| Facebook Pixel        | 2.9.451           | ✓                   |                    |                      | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   |                    |                      | present      |
| Microsoft Advertising | ✓                 | ✓                   |                    |                      | present      |
| Google Ads            | ✓                 |                     |                    |                      | present      |
| Reddit Pixel          | ✓                 |                     |                    |                      | present      |
| X Pixel               | ✓                 | ✓                   |                    |                      | present      |
| G2                    | ✓                 |                     |                    |                      | present      |
| Capterra              | ✓                 |                     |                    |                      | present      |
| OpenAI Ads            | ✓                 | 0.1.106             | ✓                  | 0.1.106              | present      |
| Quora Pixel           | ✓                 | ✓                   |                    |                      | present      |
| HubSpot Ads           | ✓                 |                     |                    |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     |                    |                      | present      |
| HubSpot Forms         | ✓                 |                     |                    |                      | present      |
| HTTP/3                |                   | ✓                   |                    |                      | out of scope |
| IPinfo                |                   | ✓                   |                    | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |

### https://gitbook.io/

Developer and documentation sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Framer                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amplitude             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Leadfeeder            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Facebook Pixel        |                   | ✓                   |                    | ✓                    | unverified   |
| Framer da8df37        |                   | ✓                   |                    | ✓                    | unverified   |
| GitBook               |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://videojs.com/

Developer and documentation sites, holdout.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro             | 7.4.0             | 7.4.0               | 7.4.0              | 7.4.0                | present      |
| React             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind          | 4.3.3             | ✓                   | 4.3.3              | ✓                    | present      |
| Vite              | ✓                 |                     | ✓                  |                      | present      |
| Rolldown          | ✓                 |                     | ✓                  |                      | present      |
| Netlify           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PostHog           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia           | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch | ✓                 |                     | ✓                  |                      | present      |
| Mux               | ✓                 |                     | ✓                  |                      | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints    |                   | ✓                   |                    | ✓                    | out of scope |
| RSS               |                   | ✓                   |                    | ✓                    | out of scope |

### https://virtualmin.com/

Developer and documentation sites, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| core-js             | 3.18.3            | 3.18.3              | 3.18.3             | 3.18.3               | present      |
| Bootstrap           | 4.6.2             |                     | 4.6.2              |                      | present      |
| Google Fonts        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Matomo              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Hugo                |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |

### https://epicgames.dev/

Developer and documentation sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Motion             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI           | ✓                 |                     | ✓                  |                      | present      |
| Panda CSS          | ✓                 |                     | ✓                  |                      | present      |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare         | ✓                 |                     | ✓                  |                      | present      |
| Sentry             | ✓                 |                     | ✓                  |                      | present      |
| hCaptcha           | ✓                 | 1                   | ✓                  | 1                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://sphinx-doc.org/

Developer and documentation sites, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Sphinx              | ✓                 |                     | ✓                  |                      | present      |
| Lit                 | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Read the Docs       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | present      |
| Font Awesome        |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| Pygments            |                   | ✓                   |                    | ✓                    | unverified   |

### https://unixtools.org/

Developer and documentation sites, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |

### https://mux.com/

Developer and documentation sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.3.8            | 16.3.8              | 16.3.8             | 16.3.8               | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| Sanity                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prism                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| KaTeX                 | ✓                 |                     | ✓                  |                      | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Analytics      | ✓                 |                     | ✓                  | ✓                    | present      |
| Heap                  | ✓                 | 4.23.12             | ✓                  | 4.23.12              | present      |
| FullStory             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Contentsquare         | ✓                 |                     | ✓                  | 15.293.1             | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 | 0.1.3               | ✓                  | 0.1.3                | present      |
| Statuspage            | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Algolia               | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch     | ✓                 |                     | ✓                  |                      | present      |
| Mux                   | ✓                 |                     | ✓                  |                      | present      |
| CookieYes             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals            |                   | ✓                   |                    | ✓                    | unverified   |

### https://spotify.dev/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 15.5.25           | 15.5.25             | 15.5.25            | 15.5.25              | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components  | 5.3.11            | 5.3.11              | 5.3.11             | 5.3.11               | present      |
| Webpack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud       | ✓                 |                     | ✓                  |                      | present      |
| Envoy              | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry             | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust           | ✓                 | 202601.2.0          | ✓                  | 202601.2.0           | present      |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3             |                   |                     |                    | ✓                    | out of scope |

### https://alchemy.com/

Developer and documentation sites, test set.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                    | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router         | ✓                 |                     | ✓                  |                      | present      |
| React                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cmdk                       | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Phosphor Icons             | ✓                 |                     | ✓                  |                      | present      |
| Turbopack                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                 | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Heap                       | ✓                 | 4.21.0              | ✓                  | 4.21.0               | present      |
| Contentsquare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Clay                       | ✓                 |                     | ✓                  |                      | present      |
| Pocus                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights      | ✓                 | 0.1.3               | ✓                  | 0.1.3                | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                 | ✓                 |                     | ✓                  |                      | present      |
| X Pixel                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services        |                   | ✓                   |                    | ✓                    | present      |
| Auryc                      |                   | 4.7.17              |                    | 4.7.17               | unverified   |
| JavaScript Infovis Toolkit |                   | ✓                   |                    | ✓                    | present      |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals                 |                   | ✓                   |                    | ✓                    | unverified   |

### https://docs.rs/

Developer and documentation sites, holdout.

| Technology   | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict    |
| ------------ | ----------------- | ------------------- | ------------------ | -------------------- | ---------- |
| Font Awesome | 7.3.1             | 9                   | 7.3.1              | 9                    | present    |
| Nginx        | 1.14.0            | 1.14.0              | 1.14.0             | 1.14.0               | present    |
| Fastly       |                   | ✓                   |                    | ✓                    | present    |
| Pure CSS     |                   | ✓                   |                    | ✓                    | unverified |
| Ubuntu       |                   | ✓                   |                    | ✓                    | present    |

### https://bitcoin.org/

Developer and documentation sites, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Lit                      | 3.1.2             | 2.1.2               | 3.1.2              | 2.1.2                | present      |
| jQuery                   | 1.11.2            | 1.11.2              | 1.11.2             | 1.11.2               | present      |
| Cloudflare Rocket Loader | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome             | ✓                 | 4.4.0               | ✓                  | 4.4.0                | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Lottie                   |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |

### https://postgresql.org/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Bootstrap          | 4.4.1             |                     | 4.4.1              |                      | present      |
| Font Awesome       | 5.0.6             | ✓                   | 5.0.6              | ✓                    | present      |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish            | 9.0               | 9.0                 | 9.0                | 9.0                  | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |

### https://google.dev/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Lit                  | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Google Code Prettify | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Material Icons       | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Django               |                   | ✓                   |                    | ✓                    | unverified   |
| Google Cloud         |                   | ✓                   |                    | ✓                    | present      |
| Sign in with Google  |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| Python               |                   | ✓                   |                    | ✓                    | out of scope |

### https://opencode.ai/

Developer and documentation sites, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |
| PWA            |                   | ✓                   |                    | ✓                    | out of scope |

### https://mailgun.net/

Developer and documentation sites, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO                 | 29.0              | 29.0                | 29.0               | 29.0                 | present      |
| WP Rocket                 | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| WPML                      | 4.9.7             | 4.9.7               | 4.9.7              | 4.9.7                | present      |
| vanilla-lazyload          | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WP Engine                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Bot Management |                   | ✓                   |                    | ✓                    | unverified   |
| Google Ads                |                   | ✓                   |                    | ✓                    | absent       |
| Google Analytics          |                   | GA4                 |                    | GA4                  | absent       |
| Google Tag Manager        |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| Linkedin Insight Tag      |                   | ✓                   |                    | ✓                    | absent       |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| Simpletexting Theme Blank |                   | ✓                   |                    | ✓                    | unverified   |

### https://leetcode.com/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  | ✓                    | present |
| AngularJS            |                   | ✓                   |                    | ✓                    | present |
