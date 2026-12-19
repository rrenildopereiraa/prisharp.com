# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), judged against verdicts checked by hand in [`verdicts.json`](verdicts.json), by the rules in [`DEFINITIONS.md`](DEFINITIONS.md). Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted. How the sites were picked, and the hand audit, are in [`SITES.md`](SITES.md).

Run on 2026-12-19, Prisharp 1.5.0 against Wappalyzer 6.12.12. Each site was opened twice, once refusing its cookie banner and once accepting it.

- **Cookies refused:** 191 of 192 sites opened. A banner's button was seen on 36 of them, and the "refuse" button clicked on 21. The search for a banner was given up on after 15 seconds on 3.
- **Cookies accepted:** 192 of 192 sites opened. A banner's button was seen on 35 of them, and the "accept" button clicked on 33. The search for a banner was given up on after 15 seconds on 3.

## Test set and holdout

### Test set: 116 sites

| Run                          | Precision | Recall | Right | Wrong | Missed | Versions right     | Versions unchecked | Unverified |
| ---------------------------- | --------- | ------ | ----- | ----- | ------ | ------------------ | ------------------ | ---------- |
| Prisharp, cookies refused    | 98.3%     | 91.2%  | 1749  | 31    | 169    | 96.3% (335 of 348) | 27                 | 22         |
| Wappalyzer, cookies refused  | 86.5%     | 75.6%  | 1450  | 227   | 468    | 93.2% (234 of 251) | 93                 | 63         |
| Prisharp, cookies accepted   | 98.1%     | 91.8%  | 1830  | 36    | 163    | 97.7% (347 of 355) | 27                 | 23         |
| Wappalyzer, cookies accepted | 86.6%     | 74.3%  | 1480  | 229   | 513    | 94.9% (240 of 253) | 96                 | 63         |

### Holdout: 76 sites

| Run                          | Precision | Recall | Right | Wrong | Missed | Versions right      | Versions unchecked | Unverified |
| ---------------------------- | --------- | ------ | ----- | ----- | ------ | ------------------- | ------------------ | ---------- |
| Prisharp, cookies refused    | 98.0%     | 93.4%  | 1190  | 24    | 84     | 97.1% (264 of 272)  | 0                  | 16         |
| Wappalyzer, cookies refused  | 88.1%     | 75.0%  | 955   | 129   | 319    | 96.2% (176 of 183)  | 69                 | 57         |
| Prisharp, cookies accepted   | 98.0%     | 93.4%  | 1266  | 26    | 90     | 100.0% (293 of 293) | 0                  | 16         |
| Wappalyzer, cookies accepted | 88.7%     | 74.0%  | 1004  | 128   | 352    | 96.9% (190 of 196)  | 71                 | 58         |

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
| Well-known sites, picked by hand                           | test    | 40    | 99.4%              | 98.1%           | 88.4%                | 76.2%             | 13         |
| Small WordPress sites                                      | test    | 11    | 99.3%              | 84.2%           | 89.8%                | 74.5%             | 10         |
| Small WordPress sites                                      | holdout | 11    | 98.2%              | 90.3%           | 87.9%                | 86.5%             | 11         |
| Shopify and WooCommerce stores                             | test    | 11    | 95.1%              | 83.9%           | 83.3%                | 76.1%             | 21         |
| Shopify and WooCommerce stores                             | holdout | 11    | 97.9%              | 90.6%           | 88.3%                | 77.6%             | 14         |
| B2B software marketing sites                               | test    | 11    | 98.8%              | 92.2%           | 87.3%                | 74.7%             | 14         |
| B2B software marketing sites                               | holdout | 11    | 96.8%              | 91.7%           | 92.2%                | 77.3%             | 19         |
| News and media                                             | test    | 11    | 98.1%              | 88.8%           | 85.9%                | 72.2%             | 14         |
| News and media                                             | holdout | 11    | 99.1%              | 96.3%           | 85.0%                | 67.8%             | 11         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | test    | 10    | 99.0%              | 91.6%           | 89.1%                | 76.6%             | 8          |
| Sites in German, Japanese, Portuguese, Russian and Chinese | holdout | 10    | 99.0%              | 93.5%           | 85.2%                | 70.1%             | 8          |
| Small-business sites made with website builders            | test    | 11    | 95.0%              | 88.8%           | 71.6%                | 77.6%             | 2          |
| Small-business sites made with website builders            | holdout | 11    | 96.9%              | 98.4%           | 87.3%                | 80.5%             | 9          |
| Developer and documentation sites                          | test    | 11    | 98.9%              | 84.8%           | 94.4%                | 81.0%             | 3          |
| Developer and documentation sites                          | holdout | 11    | 98.4%              | 96.1%           | 89.8%                | 61.2%             | 1          |

### Cookies accepted

| Group                                                      | Set     | Sites | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall | Unverified |
| ---------------------------------------------------------- | ------- | ----- | ------------------ | --------------- | -------------------- | ----------------- | ---------- |
| Well-known sites, picked by hand                           | test    | 40    | 99.2%              | 98.0%           | 89.0%                | 76.0%             | 13         |
| Small WordPress sites                                      | test    | 11    | 98.7%              | 86.1%           | 89.9%                | 72.3%             | 10         |
| Small WordPress sites                                      | holdout | 11    | 98.2%              | 90.3%           | 89.0%                | 86.6%             | 11         |
| Shopify and WooCommerce stores                             | test    | 11    | 94.7%              | 84.6%           | 82.8%                | 76.0%             | 22         |
| Shopify and WooCommerce stores                             | holdout | 11    | 97.2%              | 91.1%           | 87.8%                | 74.8%             | 14         |
| B2B software marketing sites                               | test    | 11    | 98.8%              | 92.7%           | 86.5%                | 74.8%             | 14         |
| B2B software marketing sites                               | holdout | 11    | 97.1%              | 92.1%           | 92.7%                | 75.4%             | 19         |
| News and media                                             | test    | 11    | 98.2%              | 89.5%           | 86.3%                | 70.3%             | 14         |
| News and media                                             | holdout | 11    | 99.2%              | 96.4%           | 85.0%                | 68.0%             | 12         |
| Sites in German, Japanese, Portuguese, Russian and Chinese | test    | 10    | 99.1%              | 92.6%           | 89.7%                | 71.9%             | 8          |
| Sites in German, Japanese, Portuguese, Russian and Chinese | holdout | 10    | 99.1%              | 94.1%           | 85.3%                | 68.1%             | 8          |
| Small-business sites made with website builders            | test    | 11    | 94.3%              | 89.2%           | 71.2%                | 75.7%             | 2          |
| Small-business sites made with website builders            | holdout | 11    | 97.3%              | 95.3%           | 91.8%                | 82.0%             | 9          |
| Developer and documentation sites                          | test    | 11    | 98.0%              | 87.6%           | 94.4%                | 74.3%             | 3          |
| Developer and documentation sites                          | holdout | 11    | 98.4%              | 96.1%           | 88.5%                | 59.7%             | 1          |

## By category, cookies refused

| Category           | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall |
| ------------------ | ------------------ | --------------- | -------------------- | ----------------- |
| A/B testing        | 100.0%             | 96.8%           | 100.0%               | 83.9%             |
| Accessibility      | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Ads & tags         | 93.7%              | 97.3%           | 78.3%                | 68.0%             |
| Analytics          | 96.1%              | 98.2%           | 89.6%                | 81.4%             |
| App framework      | 100.0%             | 100.0%          | 100.0%               | 69.0%             |
| Authentication     | 100.0%             | 100.0%          | 93.3%                | 93.3%             |
| Backend            | 100.0%             | 62.5%           | 66.7%                | 75.0%             |
| Bot protection     | 100.0%             | 96.9%           | 65.2%                | 93.8%             |
| Build tool         | 100.0%             | 97.7%           | 96.7%                | 22.7%             |
| CDN                | 100.0%             | 97.1%           | 94.0%                | 89.5%             |
| CMS                | 100.0%             | 97.1%           | 93.2%                | 80.9%             |
| Code editor        | –                  | 0.0%            | 0.0%                 | 0.0%              |
| Comments           | 100.0%             | 100.0%          | –                    | 0.0%              |
| Component library  | 100.0%             | 100.0%          | 96.6%                | 58.3%             |
| Cookie consent     | 100.0%             | 94.0%           | 100.0%               | 77.1%             |
| CSS framework      | 100.0%             | 100.0%          | 74.0%                | 86.4%             |
| CSS-in-JS          | 100.0%             | 96.9%           | 100.0%               | 78.1%             |
| Customer support   | 100.0%             | 87.5%           | 100.0%               | 87.5%             |
| E-commerce         | 100.0%             | 90.3%           | 93.8%                | 96.8%             |
| Email & push       | 100.0%             | 84.6%           | 100.0%               | 100.0%            |
| Font service       | 98.5%              | 97.1%           | 92.7%                | 73.9%             |
| Forms & scheduling | 100.0%             | 100.0%          | 100.0%               | 23.5%             |
| Hiring             | 100.0%             | 100.0%          | –                    | 0.0%              |
| Hosting platform   | 100.0%             | 90.0%           | 78.6%                | 94.4%             |
| Icon set           | 100.0%             | 85.7%           | 87.2%                | 81.0%             |
| JS library         | 100.0%             | 95.6%           | 97.4%                | 69.2%             |
| Maps               | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Monitoring         | 100.0%             | 95.2%           | 100.0%               | 79.5%             |
| Other              | –                  | 0.0%            | 60.2%                | 99.1%             |
| Payments           | 100.0%             | 97.8%           | 87.0%                | 87.0%             |
| Paywall            | 100.0%             | 85.7%           | 100.0%               | 28.6%             |
| Product tours      | 100.0%             | 100.0%          | –                    | 0.0%              |
| Reviews            | 100.0%             | 86.4%           | 100.0%               | 90.9%             |
| Search engine      | 100.0%             | 84.6%           | 86.7%                | 50.0%             |
| Server framework   | 100.0%             | 100.0%          | 100.0%               | 75.0%             |
| Site generator     | 100.0%             | 100.0%          | 100.0%               | 70.0%             |
| Translation        | 100.0%             | 100.0%          | 100.0%               | 66.7%             |
| UI framework       | 100.0%             | 94.9%           | 100.0%               | 82.5%             |
| UI widget          | 100.0%             | 93.9%           | 100.0%               | 79.8%             |
| Video player       | 100.0%             | 90.6%           | 80.0%                | 75.0%             |
| Web server         | 100.0%             | 100.0%          | 91.8%                | 91.8%             |
| Website builder    | 100.0%             | 92.0%           | 100.0%               | 96.0%             |
| WordPress plugin   | 100.0%             | 81.5%           | 100.0%               | 84.6%             |

## Prisharp, cookies refused: false positives

- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, comfrt.com, wellbeinn.com, eufylife.com, ridgewaysprayers.co.uk, smartadserver.com, suumo.jp, psychprep.com)
- Google Fonts (wired.com)
- Google Tag Manager (udoym.edu.do, halledelamachine.fr, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, andhrajyothy.com, military.com, thehackernews.com, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, youradchoices.ca, saharaai.com, perl.com, dev.to, gitbook.io)
- HubSpot Analytics (livechatenterprise.com, foursquare.com)
- LinkedIn Insight Tag (eufylife.com, infura.io)
- Microsoft Advertising (sangoma.net, wyze.com, vapestore.co.uk, eufylife.com, plesk.com, livescience.com, foreignaffairs.com, biprecherche.com, tradedoubler.com)
- TikTok Pixel (eufylife.com, infura.io)
- X Pixel (eufylife.com, infura.io)

## Prisharp, cookies refused: false negatives

- 6sense (dsiglobal.com)
- AccuWeather (abplive.com)
- Actirise (mariefrance.fr)
- AddShoppers (eufylife.com)
- Adobe Experience Platform Identity Service (f5.com, esri.com, cbsnews.com)
- AdRoll CMP System (plesk.com)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- Affirm (eufylife.com)
- AgeChecked (vapestore.co.uk)
- Ahoy (dev.to)
- Akamai Bot Manager (nike.com, eepurl.com, xero.com)
- Algolia (paycomonline.net, cloudinary.com)
- Amazon S3 (webflow.com)
- Amazon Web Services (stripe.com, bbc.com, webflow.com, onesignal.com, algolianet.com, arcpublishing.com, browserstack.com, abplive.com, sphinx-doc.org, alchemy.com)
- AngularJS (lovable.dev, fireplacejunction.com, wiki.gg, leetcode.com)
- Apollo Client (snapkit.com)
- Appstle Loyalty (vapestore.co.uk)
- Astra (medgenome.com)
- Auryc (alchemy.com)
- Axeptio (guedelon.fr)
- BeTheme (udoym.edu.do)
- Black Crow (comfrt.com)
- Blocksy (niotekint.com, plesk.com)
- Blogger (thehackernews.com)
- BlokID (comfrt.com)
- Borlabs Cookie (wasistwas.de)
- Breeze (inmaricopa.com)
- Bricks (dirxion.com)
- BugSnag (eepurl.com)
- Buttonizer (marinerschurch.org)
- Campaign Manager 360 (irishtimes.com)
- Ceros (f5.com)
- Channel.io (crashgate.jp, hinatalife.com)
- Cloudflare (zoominfo.com)
- Cloudflare Rocket Loader (onesignal.com, thehackernews.com, steaminventoryhelper.com, bitcoin.org)
- Cloudflare Web Analytics (inmaricopa.com, wiki.gg)
- Contact Form 7 (agrarmonitor.de, pratico-pratiques.com, personalelectrictransport.co.uk)
- Contentful (snapkit.com)
- Cookie Control (vapestore.co.uk, pushd.com, nishinippon.co.jp)
- core-js (guedelon.fr, sponichi.co.jp)
- Coveo (f5.com)
- D.Engage (saya.pk)
- DocsBot (value-domain.com)
- Elementor Pro (inmaricopa.com)
- ElementsKit (inmaricopa.com)
- Emarsys (eufylife.com, united-domains.de)
- Everflow (eufylife.com)
- Extend (august.com)
- F5 Distributed Cloud Services (f5.com)
- Fastly (esri.com, docs.rs)
- Fathom (esri.com)
- Firebase (nishinippon.co.jp)
- Font Awesome (hostingrip.com, fecanbaloncesto.com, sphinx-doc.org)
- Formidable Form (inmaricopa.com)
- Formidable Forms (inmaricopa.com)
- Foursixty (ivycityco.com)
- FreakOut (suumo.jp)
- GitBook (gitbook.io)
- Google Ads (ridgewaysprayers.co.uk)
- Google AdSense (cbsnews.com, wiki.gg)
- Google Analytics (wiki.gg)
- Google Cloud (snapkit.com, google.dev)
- Google Fonts (guedelon.fr, inmaricopa.com)
- Google Hosted Libraries (inmaricopa.com)
- Google Tag Manager (guedelon.fr, netbird.io)
- Google Translate (value-domain.com)
- GrowthBook (cbsnews.com)
- GSAP (guedelon.fr, wiki.gg)
- Gutenberg (niotekint.com)
- Hello Bar (macworld.com)
- Hello Elementor (ucu.ac.ug, fecanbaloncesto.com, inmaricopa.com)
- Highlight.js (onesignal.com)
- Iconify (vite.dev)
- Impact (pushd.com, eufylife.com)
- Infolinks (cbsnews.com)
- INFOnline (kurier.at)
- Instant.page (esri.com)
- InstantClick (dev.to)
- Intercom (cbsnews.com)
- intl-tel-input (inmaricopa.com)
- ipdata (onesignal.com)
- ipify (algolianet.com)
- IPinfo (ipinfo.io)
- Izooto (abplive.com)
- JetTabs (plesk.com)
- Joinchat (persistentcasting.com)
- Jotai (elle.com)
- jQuery (vapestore.co.uk, hinatalife.com, abplive.com, tradedoubler.com)
- jQuery Migrate (halledelamachine.fr)
- JW Player (macworld.com)
- LazySizes (cbsnews.com)
- LeanData (foursquare.com)
- libphonenumber (vee-collective.com)
- Linkedin Insight Tag (sangoma.net, netbird.io)
- LiveAgent (ladesk.com)
- Loggly (newatlas.com)
- Lottie (onesignal.com, bitcoin.org)
- Lucide (vite.dev)
- MailChimp (feliciadarling.com)
- Masonry (udoym.edu.do, agrarmonitor.de, saya.pk, hinatalife.com, persistentcasting.com)
- Microsoft Advertising (poshhaus.com)
- MonsterInsights (ucu.ac.ug)
- NitroPack (plesk.com)
- NoFraud (ivycityco.com)
- Ometria (vapestore.co.uk)
- OverlayScrollbars (poshhaus.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- Oxygen (sistemas24h.com)
- PHP (guedelon.fr, tourdesuisse.ch)
- Phusion Passenger (pushd.com, uni-hamburg.de)
- Piano (elle.com, kurier.at)
- Pinterest Tag (poshhaus.com)
- Plesk (guedelon.fr, tourdesuisse.ch, plesk.com)
- Plyr (uni-hamburg.de)
- Podscribe (paycomonline.net)
- Post Views Counter (inmaricopa.com)
- Prebid.js (military.com, abplive.com)
- prettyPhoto (ridgewaysprayers.co.uk)
- Pushly (elle.com, countryliving.com)
- Pygments (sphinx-doc.org)
- Rapid Search (diecutsmart.com)
- React (guedelon.fr, wiki.gg)
- reCAPTCHA (foreignaffairs.com)
- Recart (comfrt.com)
- Redux (shopee.tw)
- Riskified (august.com, therabody.eu)
- Rive (redis.io)
- Salesforce (trimble.com)
- Sandpack (react.dev)
- Schema App (xero.com)
- scrollreveal (foursquare.com)
- Seal Subscriptions (vapestore.co.uk)
- SeedGrow (diecutsmart.com)
- Seel (eufylife.com)
- Sensors Data (eufylife.com)
- Sentry (united-domains.de, shopee.tw, wiki.gg)
- SeQura (wellbeinn.com)
- SharpSpring (marinerschurch.org)
- Shoplift (wellbeinn.com, august.com)
- Signals (cloudinary.com)
- Simple Icons (vite.dev)
- Site Kit (medgenome.com, lecrazyhorseparis.com, biprecherche.com)
- Skrollr (personalelectrictransport.co.uk)
- Slider Revolution (guedelon.fr)
- Smart Ad Server (nintendo-town.fr)
- Stackable (niotekint.com)
- styled-components (guedelon.fr)
- Substack (pensador.com)
- Swell (smashingmagazine.com)
- Taboola (macworld.com)
- Tagalys (vapestore.co.uk)
- Talkable (august.com)
- Tangiblee (vee-collective.com)
- Tapcart (ivycityco.com)
- Tatari (pushd.com)
- The Events Calendar (inmaricopa.com)
- The Trade Desk (zoominfo.com)
- Trustpilot (vapestore.co.uk, ivycityco.com)
- Twenty Twenty-One (halledelamachine.fr)
- U-KOMI (hinatalife.com)
- Ubuntu (uni-hamburg.de, docs.rs)
- UpSellit (august.com)
- Varify (vee-collective.com, chip.de)
- VideoAmp (paycomonline.net)
- Vue (saultstemarie.com)
- VueUse (vite.dev)
- Wair (comfrt.com)
- Webpack (guedelon.fr, inmaricopa.com, wiki.gg)
- Webpushr (ucu.ac.ug)
- WhatsApp Business Chat (diecutsmart.com, ladesk.com)
- Wix (wiki.gg)
- WooCommerce (personalelectrictransport.co.uk)
- WordPress (guedelon.fr)
- WP Engine (marinerschurch.org, dirxion.com, medgenome.com, saultstemarie.com, mailgun.net)
- WPML (guedelon.fr)
- Xtremepush (irishtimes.com)
- YouTube (guedelon.fr)
- Zod (wiki.gg)
- Zucks (kamigame.jp)

## Wappalyzer, cookies refused: false positives

- 1C-Bitrix (itmexpo.ru)
- Adform (pensador.com)
- AdRoll (bbc.com)
- AdRoll CMP System (esri.com, cloudinary.com, algolianet.com)
- Afterpay (kyliecosmetics.com, wellbeinn.com, august.com)
- Ahrefs Web Analytics (v0.app, redis.io, plesk.com, browserstack.com)
- Akamai (paycomonline.net, f5.com)
- Akamai Connected Cloud (paycomonline.net, f5.com)
- Algolia (linear.app, notion.com)
- Amazon Ads (eufylife.com, amazon.com.br)
- Amazon ALB (theverge.com, irishtimes.com)
- Amazon Pay (august.com)
- Amazon S3 (stripe.com, github.com, kyliecosmetics.com, v0.app, sangoma.net, agrarmonitor.de, comfrt.com, pushd.com, august.com, hinatalife.com, algolianet.com, tradedoubler.com, netbird.io)
- Amazon Web Services (github.com, kyliecosmetics.com, theverge.com, v0.app, sangoma.net, agrarmonitor.de, comfrt.com, vapestore.co.uk, crashgate.jp, august.com, therabody.eu, hinatalife.com, livechatenterprise.com, elle.com, inmaricopa.com, countryliving.com, irishtimes.com, tradedoubler.com, netbird.io, mux.com)
- Amazon Webstore (nike.com, pushd.com, therabody.eu, eufylife.com, eepurl.com)
- Apple Pay (poshhaus.com)
- AppNexus (eufylife.com)
- ArcSpan (military.com)
- Azure Edge Network (ivycityco.com)
- Base UI (tailwindcss.com)
- Bidmatic (pratico-pratiques.com, abplive.com)
- Bootstrap (posthog.com, clerk.com, bbc.com, ucu.ac.ug, wyze.com, elle.com, countryliving.com, kurier.at, pensador.com, biprecherche.com, admaster.cc, ukrainealarm.com, uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network)
- Brightcove (newatlas.com)
- Bunny CDN (hostingrip.com, august.com)
- Campaign Manager 360 (notion.com, clerk.com, theverge.com, bbc.com, techcrunch.com, bolt.new, webflow.com, openexo.com, marinerschurch.org, dirxion.com, medgenome.com, agrarmonitor.de, halledelamachine.fr, pratico-pratiques.com, saya.pk, comfrt.com, crashgate.jp, pushd.com, ivycityco.com, redis.io, onesignal.com, ladesk.com, aditude.io, trimble.com, algolianet.com, zoominfo.com, elle.com, jagran.com, newatlas.com, cbsnews.com, countryliving.com, andhrajyothy.com, sbs.com.au, nishinippon.co.jp, macworld.com, purepeople.com, livescience.com, foreignaffairs.com, abplive.com, kamigame.jp, value-domain.com, sponichi.co.jp, pensador.com, uadns.com, psychprep.com, tradedoubler.com, podscribe.com, dsiglobal.com, saharaai.com, mux.com, alchemy.com)
- cdnjs (nike.com)
- Cloudflare (nike.com, theverge.com, wired.com, 105.net, agrarmonitor.de, sponichi.co.jp, youradchoices.ca)
- Cloudflare Bot Management (marinerschurch.org, mailgun.net)
- Connexity (105.net)
- Contentstack (time.com)
- CUE (bbc.com)
- Dreamdata (f5.com, onesignal.com)
- ecbeing (crashgate.jp)
- Fastly (crashgate.jp)
- FiboSearch (sistemas24h.com, ridgewaysprayers.co.uk)
- Firebase (sportschau.de)
- FlyingPress (sistemas24h.com)
- Font Awesome (bbc.com, ivycityco.com, algolianet.com, livescience.com, foreignaffairs.com)
- Fourthwall (bbc.com)
- GitHub Pages (github.com)
- Google Ads (mailgun.net)
- Google Analytics (stripe.com, clerk.com, allbirds.com, bbc.com, halledelamachine.fr, nintendo-town.fr, comfrt.com, wellbeinn.com, eufylife.com, smartadserver.com, psychprep.com, mailgun.net)
- Google Fonts (vite.dev, agrarmonitor.de, lecrazyhorseparis.com, sbs.com.au)
- Google Pay (poshhaus.com, wellbeinn.com)
- Google Tag Manager (tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, nintendo-town.fr, wyze.com, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, f5.com, mosyle.com, ladesk.com, elle.com, cbsnews.com, countryliving.com, andhrajyothy.com, military.com, mariefrance.fr, sbs.com.au, purepeople.com, thehackernews.com, united-domains.de, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, youradchoices.ca, saharaai.com, perl.com, dev.to, gitbook.io, mailgun.net)
- GSAP (pratico-pratiques.com, plesk.com)
- hCaptcha (notion.com, supabase.com)
- HubSpot Analytics (livechatenterprise.com, foursquare.com, arcpublishing.com)
- ID5 (comfrt.com, eufylife.com)
- Integral Ad Science (bbc.com)
- jQuery (amazon.com.br)
- jQuery Migrate (cbsnews.com, itmexpo.ru)
- Kaltura (bbc.com, countryliving.com, irishtimes.com, morgenpost.de)
- Kochava (105.net)
- LazySizes (kyliecosmetics.com)
- Leafly (nextjs.org)
- Linkedin Insight Tag (linear.app, gymshark.com, blog.cloudflare.com, macworld.com, snapkit.com, mailgun.net)
- LinkedIn Insight Tag (eufylife.com)
- LiteSpeed (nintendo-town.fr, lecrazyhorseparis.com)
- Lodash (agrarmonitor.de)
- Microsoft Advertising (eufylife.com)
- Monaco Editor (supabase.com, clerk.com)
- Nativo (eepurl.com)
- Naver Analytics (posthog.com)
- Nginx (arcpublishing.com, irishtimes.com)
- Onsen UI (august.com, morgenpost.de, tradedoubler.com, nic.ai, mysterium.network)
- PayPal (sistemas24h.com, united-domains.de)
- Pinterest Tag (wellbeinn.com, ivycityco.com)
- Plyr (marinerschurch.org)
- Podsights (eepurl.com)
- Polylang (gamerheadlines.com)
- PyScript (webflow.com, paycomonline.net, f5.com, esri.com, algolianet.com)
- reCAPTCHA (bbc.com, wired.com, elle.com, jagran.com, newatlas.com, cbsnews.com, countryliving.com, andhrajyothy.com, sbs.com.au, nishinippon.co.jp, abplive.com, kamigame.jp, sponichi.co.jp, pensador.com)
- ResolvePay (eufylife.com)
- Sanity (linear.app, f5.com)
- Segment (bolt.new, zoominfo.com)
- ServiceNow (esri.com, cbsnews.com, suumo.jp)
- SHE Media (theverge.com)
- Shopify (bbc.com, marinerschurch.org)
- Sign in with Google (wired.com)
- SnatchBot (sangoma.net)
- Snowplow (jagran.com, cbsnews.com, andhrajyothy.com, military.com, nishinippon.co.jp, abplive.com, pensador.com)
- StackPath (ridgewaysprayers.co.uk)
- Store Vantage (admaster.cc, ukrainealarm.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, programmaticx.ai, mysterium.network)
- Storyblok (morgenpost.de)
- Supabase (supabase.com, bolt.new)
- Surge (anonymised.io, dmac-solutions.net, tradedoubler.com)
- SWC (wired.com)
- Taboola (bbc.com, eufylife.com, cbsnews.com, time.com, abplive.com, sponichi.co.jp)
- TikTok Pixel (saya.pk, wellbeinn.com, hinatalife.com, eufylife.com, infura.io)
- Underscore.js (ivycityco.com)
- Vite (chip.de)
- WhatsApp Business Chat (wellbeinn.com, persistentcasting.com)
- Wix eCommerce (uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, nic.ai, mysterium.network)
- Wootric (pushd.com)
- WP-PageNavi (105.net)
- X Pixel (eufylife.com)
- Yahoo Ads (suumo.jp)

## Wappalyzer, cookies refused: false negatives

- AdForge (military.com)
- Adnami (macworld.com)
- Adobe Analytics (f5.com)
- Adobe Fonts (pushd.com, adobe.io)
- Adobe Target (xero.com)
- AdPushup (abplive.com)
- AdRecover (abplive.com)
- Ads Ninja (military.com)
- AdSense for Search (20min.ch)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- AEM Operational Telemetry (esri.com)
- AgeChecked (vapestore.co.uk)
- Ahrefs Web Analytics (ghost.org, value-domain.com)
- Airbrake (pushd.com)
- Algolia (docs.astro.build, vite.dev, vuejs.org, paycomonline.net, videojs.com, mux.com)
- Algolia DocSearch (docs.astro.build, vite.dev, vuejs.org, videojs.com, mux.com)
- Algolia Insights (gymshark.com, kyliecosmetics.com, comfrt.com, paycomonline.net, algolianet.com)
- Amazon CloudFront (105.net)
- Amazon S3 (xero.com)
- Amazon Web Services (xero.com)
- Amplitude (notion.com, allbirds.com, ipinfo.io)
- Animate.css (agrarmonitor.de, persistentcasting.com)
- Apollo Client (snapkit.com)
- AppLovin (comfrt.com, pushd.com)
- Appstle Loyalty (vapestore.co.uk)
- Audigent (theverge.com, abplive.com, pensador.com)
- Auth0 (chip.de)
- Axeptio (guedelon.fr)
- Base UI (linear.app, notion.com, supabase.com, resend.com, bolt.new, v0.app, sangoma.net)
- Bizible (f5.com, onesignal.com)
- Blockthrough (theverge.com, elle.com, countryliving.com, military.com, time.com)
- Bombora (theverge.com, eepurl.com, livescience.com)
- Bootstrap (medgenome.com, personalelectrictransport.co.uk, perl.com, virtualmin.com, postgresql.org)
- Brandmetrics (techcrunch.com, elle.com, countryliving.com, livescience.com, 20min.ch)
- Breeze (inmaricopa.com)
- BrightEdge (eepurl.com)
- Bunny CDN (personalelectrictransport.co.uk)
- Calendly (sangoma.net)
- Campaign Manager 360 (nike.com, suumo.jp)
- Capterra (ladesk.com, ipinfo.io)
- Captify (livescience.com)
- Clay (webflow.com, trimble.com, alchemy.com)
- Clearbit (webflow.com)
- Cloudflare (hinatalife.com, livescience.com)
- Cloudflare Web Analytics (sistemas24h.com, inmaricopa.com, wiki.gg)
- cmdk (supabase.com, resend.com, v0.app, alchemy.com)
- Common Room (webflow.com)
- Comscore (cbsnews.com)
- Connexity (eufylife.com)
- Contentful (github.com, gymshark.com, eepurl.com, trimble.com, zoominfo.com)
- Contentsquare (xero.com)
- CookieHub (tradedoubler.com)
- Coral (theverge.com)
- core-js (guedelon.fr, onesignal.com, ipinfo.io)
- Day.js (figma.com, posthog.com, theguardian.com, wyze.com, diecutsmart.com, hinatalife.com, eufylife.com, redis.io, f5.com, xero.com, trimble.com, sbs.com.au, time.com, livescience.com, 20min.ch, mos.ru, netbird.io)
- detectIncognito (github.com, diecutsmart.com, ivycityco.com, mariefrance.fr)
- DocsBot (value-domain.com)
- DOMPurify (v0.app, medgenome.com, agrarmonitor.de, f5.com, algolianet.com, zoominfo.com, mos.ru, adobe.io)
- DotMetrics (wired.com, livescience.com)
- DoubleVerify (theverge.com, bbc.com, time.com, livescience.com)
- Dreamdata (zoominfo.com)
- Dub (clerk.com, ghost.org, framer.com)
- Dynatrace (esri.com)
- Echobox (20min.ch)
- ElasticPress (mariefrance.fr)
- Elementor Pro (inmaricopa.com)
- Elevar (vee-collective.com, ivycityco.com)
- Epsilon (theverge.com, time.com, purepeople.com, abplive.com, pensador.com)
- Equativ (nintendo-town.fr)
- European Unified ID (livescience.com)
- Facebook Pixel (onesignal.com, ipinfo.io)
- Fastly (theverge.com, bbc.com, livescience.com)
- Flatpickr (ucu.ac.ug, plesk.com, inmaricopa.com)
- fluct (kamigame.jp)
- focus-visible (ikea.com, dev.to)
- Font Awesome (ridgewaysprayers.co.uk, snapkit.com)
- Formidable Forms (inmaricopa.com)
- Fred (developer.mozilla.org)
- Fumadocs (nextjs.org)
- G2 (paycomonline.net, onesignal.com, algolianet.com, ipinfo.io)
- GeoEdge (macworld.com)
- GLightbox (diecutsmart.com)
- GoDaddy (biprecherche.com)
- Goober (wellbeinn.com, pushd.com, vee-collective.com, ipinfo.io)
- Google Ads (notion.com, clerk.com, kyliecosmetics.com, nike.com, theverge.com, bbc.com, techcrunch.com, wired.com, bolt.new, webflow.com, openexo.com, dirxion.com, medgenome.com, agrarmonitor.de, comfrt.com, poshhaus.com, diecutsmart.com, crashgate.jp, wellbeinn.com, therabody.eu, ivycityco.com, eufylife.com, redis.io, paycomonline.net, plesk.com, f5.com, eepurl.com, onesignal.com, ladesk.com, aditude.io, trimble.com, algolianet.com, jagran.com, macworld.com, foreignaffairs.com, aylanetworks.com, tradedoubler.com, dsiglobal.com, ipinfo.io, mux.com, alchemy.com)
- Google AdSense (bbc.com, redis.io, military.com, mariefrance.fr, wiki.gg)
- Google Analytics (vee-collective.com, sistemas24h.com, personalelectrictransport.co.uk, biprecherche.com, wiki.gg, ipinfo.io)
- Google API Client (wired.com)
- Google Cloud (ipinfo.io, spotify.dev)
- Google Fonts (vuejs.org, guedelon.fr, sangoma.net, saya.pk, wellbeinn.com, pushd.com, vee-collective.com, sistemas24h.com, inmaricopa.com, jagran.com, mariefrance.fr, purepeople.com, pensador.com, adtec.ru, snapkit.com)
- Google Hosted Libraries (ivycityco.com, inmaricopa.com)
- Google Interactive Media Ads (andhrajyothy.com)
- Google Publisher Tag (inmaricopa.com, time.com, chip.de)
- Google Reader Revenue Manager (wired.com, andhrajyothy.com, military.com, livescience.com, pensador.com)
- Google Tag Manager (guedelon.fr, personalelectrictransport.co.uk, ipinfo.io)
- Google Translate (value-domain.com)
- Greenhouse (august.com)
- GSAP (guedelon.fr, wiki.gg)
- GTranslate (ucu.ac.ug)
- hCaptcha (foreignaffairs.com)
- Heroku (dev.to)
- hls.js (arcpublishing.com, military.com, sbs.com.au, irishtimes.com)
- Hotjar (plesk.com, infura.io)
- HubSpot Ads (openexo.com, dirxion.com, infura.io, aditude.io, podscribe.com, dsiglobal.com, ipinfo.io, gitbook.io)
- HubSpot Analytics (ipinfo.io)
- HubSpot Cookie Banner (bolt.new, openexo.com, dirxion.com, aditude.io, podscribe.com, saharaai.com, ipinfo.io, gitbook.io)
- HubSpot Forms (techcrunch.com, sangoma.net, openexo.com, medgenome.com, infura.io, foursquare.com, arcpublishing.com, podscribe.com, dsiglobal.com, saharaai.com, ipinfo.io)
- Iconify (vite.dev)
- iframe-resizer (techcrunch.com, uni-hamburg.de)
- IIS (adtec.ru)
- IMask (eufylife.com, inmaricopa.com, mos.ru)
- INFOnline (kurier.at)
- InMobi Choice (anonymised.io)
- Instagram Embed (sangoma.net)
- InsurAds (pensador.com)
- Integral Ad Science (purepeople.com)
- Intelligems (wyze.com, wellbeinn.com)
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
- jsDelivr (trimble.com, time.com)
- JSON3 (figma.com, wired.com, eufylife.com)
- jsrsasign (allbirds.com)
- KaTeX (v0.app, mux.com)
- KickFire (macworld.com)
- Leadfeeder (onesignal.com)
- LinkedIn Insight Tag (plesk.com, ipinfo.io)
- Lit (ipinfo.io)
- LiteSpeed (hostingrip.com)
- LiveRamp (theverge.com, elle.com, countryliving.com, time.com, purepeople.com, livescience.com)
- loadCSS (plesk.com)
- LogRocket (pushd.com)
- Lotame (elle.com, jagran.com, cbsnews.com, countryliving.com, andhrajyothy.com, time.com, purepeople.com, livescience.com, abplive.com, pensador.com)
- Lucide (vite.dev)
- Marketo (onesignal.com)
- Marketo Forms (webflow.com)
- Material Icons (value-domain.com, google.dev)
- Matomo (agrarmonitor.de)
- Maze (onesignal.com)
- Metadata.io (notion.com)
- Micromodal.js (vapestore.co.uk, crashgate.jp, hinatalife.com)
- Microsoft Advertising (supabase.com, gymshark.com, poshhaus.com, onesignal.com, ipinfo.io)
- Microsoft Clarity (eufylife.com, plesk.com, onesignal.com, ipinfo.io)
- Modernizr (saultstemarie.com)
- Monotype Fonts (esri.com)
- Mousetrap (sangoma.net, fecanbaloncesto.com, eufylife.com, personalelectrictransport.co.uk)
- Mux (videojs.com, mux.com)
- Navattic (eepurl.com, onesignal.com, zoominfo.com)
- Next.js App Router (vercel.com, figma.com, supabase.com, clerk.com, resend.com, nextjs.org, tailwindcss.com, overreacted.io, v0.app, redis.io, f5.com, trimble.com, sbs.com.au, time.com, nishinippon.co.jp, zstaticcdn.com, netbird.io, ipinfo.io, epicgames.dev, mux.com, alchemy.com)
- Nginx (105.net, mos.ru)
- Nielsen (105.net)
- Novatiq (cbsnews.com, time.com)
- Okendo (ivycityco.com)
- OneTrust (allbirds.com, cbsnews.com)
- OpenAI Ads (onesignal.com)
- OpenX (jagran.com, andhrajyothy.com, abplive.com)
- Optable (theverge.com, elle.com, countryliving.com)
- OverlayScrollbars (poshhaus.com)
- Owl Carousel (august.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- Panda CSS (epicgames.dev)
- Parcel (chip.de)
- PayPal (ivycityco.com)
- Phosphor Icons (alchemy.com)
- PhotoSwipe (theverge.com, wellbeinn.com, ridgewaysprayers.co.uk)
- PHP (guedelon.fr)
- Piano (elle.com, kurier.at)
- Podscribe (paycomonline.net, eepurl.com)
- Popper (eepurl.com)
- Post Views Counter (inmaricopa.com)
- Preact (wellbeinn.com)
- Pubstack (nintendo-town.fr, purepeople.com)
- Quora Pixel (infura.io, onesignal.com, ipinfo.io)
- Radix UI (resend.com, react.dev, blog.cloudflare.com, zoominfo.com, time.com, livescience.com, shopee.tw, epicgames.dev)
- React (allbirds.com, wired.com, blog.cloudflare.com, smashingmagazine.com, guedelon.fr, marinerschurch.org, medgenome.com, wyze.com, hinatalife.com, esri.com, foursquare.com, andhrajyothy.com, purepeople.com, wiki.gg, digimedia.com, podscribe.com, linkplay.com, youradchoices.ca, dsiglobal.com)
- React Aria (supabase.com, zstaticcdn.com)
- reCAPTCHA (persistentcasting.com)
- Reddit Pixel (ipinfo.io)
- Rive (redis.io)
- Rokt (eufylife.com)
- Rollbar (wyze.com, esri.com)
- Rolldown (docs.astro.build, ikea.com, anonymised.io, videojs.com)
- Rspack (clerk.com, elle.com, countryliving.com, livescience.com, shopee.tw, digimedia.com, podscribe.com, linkplay.com, youradchoices.ca)
- RTB House (jagran.com, newatlas.com, cbsnews.com, andhrajyothy.com, time.com, nishinippon.co.jp, abplive.com, kamigame.jp, pensador.com)
- Ruby on Rails (declic.ro)
- RxJS (figma.com, wyze.com, redis.io, f5.com, algolianet.com, zoominfo.com, elle.com, countryliving.com, gitbook.io, mux.com)
- Salesforce Personalization (trimble.com)
- Sandpack (react.dev)
- Sentry (hinatalife.com, foreignaffairs.com, wiki.gg, epicgames.dev, spotify.dev)
- shadcn/ui (nextjs.org, f5.com, zstaticcdn.com)
- Shop Pay (saya.pk, vapestore.co.uk, poshhaus.com, diecutsmart.com, crashgate.jp)
- ShopMy (kyliecosmetics.com, therabody.eu, vee-collective.com, ivycityco.com)
- Simple Icons (vite.dev)
- Slick (udoym.edu.do, pratico-pratiques.com, pushd.com, therabody.eu, foursquare.com, uni-hamburg.de, itmexpo.ru)
- Slider Revolution (guedelon.fr)
- SmartNews Ads (nishinippon.co.jp)
- Smash Balloon (tourdesuisse.ch)
- Snap Pixel (kyliecosmetics.com, nike.com, wired.com, marinerschurch.org, pushd.com)
- Snowplow (ladesk.com, morgenpost.de, ipinfo.io)
- Solid (allbirds.com, august.com)
- Sophi (wired.com, irishtimes.com)
- Sourcepoint (bbc.com, theguardian.com, livescience.com)
- Sparteo (mariefrance.fr)
- Sphinx (sphinx-doc.org)
- Splide (hinatalife.com, ladesk.com)
- Spotify Pixel (eepurl.com, suumo.jp)
- sprintf.js (persistentcasting.com)
- Statuspage (mux.com)
- Stimulus (livechatenterprise.com)
- styled-components (guedelon.fr, mos.ru)
- SuperNext (chip.de)
- Swiper (mos.ru)
- Tagalys (vapestore.co.uk)
- Tailwind (sistemas24h.com, ipinfo.io)
- TanStack Start (stripe.com)
- Tealium (cbsnews.com, morgenpost.de, chip.de)
- Termly (podscribe.com)
- Top.Mail.Ru (mos.ru)
- Trackonomics (wired.com)
- Trustpilot (personalelectrictransport.co.uk)
- Turbopack (time.com)
- tvScientific (comfrt.com)
- Typesense (personalelectrictransport.co.uk)
- Underscore.js (agrarmonitor.de)
- unpkg (redis.io, mariefrance.fr)
- Usercentrics (supabase.com)
- vanilla-lazyload (nintendo-town.fr, lecrazyhorseparis.com, mariefrance.fr, mailgun.net)
- Vercel (resend.com)
- Vercel Speed Insights (notion.com, clerk.com, v0.app, redis.io, mux.com, alchemy.com)
- Viafoura (livescience.com)
- VideoAmp (paycomonline.net)
- Vidyard (paycomonline.net)
- Vimeo (figma.com)
- Viously (mariefrance.fr)
- Visually (ivycityco.com)
- Vite (docs.astro.build, allbirds.com, ikea.com, blog.cloudflare.com, openexo.com, anonymised.io, nishinippon.co.jp, purepeople.com, adtec.ru, admaster.cc, ukrainealarm.com, psychprep.com, tradedoubler.com, nic.ai, mysterium.network, videojs.com)
- VK Open API (itmexpo.ru)
- VueUse (vite.dev)
- Waypoints (udoym.edu.do, declic.ro, persistentcasting.com, military.com)
- Webpack (figma.com, supabase.com, react.dev, allbirds.com, gymshark.com, kyliecosmetics.com, nike.com, theverge.com, theguardian.com, techcrunch.com, wired.com, overreacted.io, bolt.new, guedelon.fr, 105.net, tourdesuisse.ch, pratico-pratiques.com, fecanbaloncesto.com, wyze.com, comfrt.com, crashgate.jp, wellbeinn.com, pushd.com, august.com, therabody.eu, hinatalife.com, vee-collective.com, ivycityco.com, eufylife.com, persistentcasting.com, livechatenterprise.com, f5.com, eepurl.com, infura.io, xero.com, aditude.io, algolianet.com, arcpublishing.com, sportschau.de, inmaricopa.com, jagran.com, newatlas.com, cbsnews.com, andhrajyothy.com, mariefrance.fr, sbs.com.au, time.com, nishinippon.co.jp, irishtimes.com, macworld.com, purepeople.com, livescience.com, morgenpost.de, 20min.ch, foreignaffairs.com, kurier.at, chip.de, united-domains.de, mos.ru, wpscdn.cn, whatspos.com, wiki.gg, digimedia.com, podscribe.com, linkplay.com, youradchoices.ca, ipinfo.io, spotify.dev)
- Wix (wiki.gg)
- WordPress (guedelon.fr, openexo.com, crashgate.jp, livechatenterprise.com, nishinippon.co.jp, united-domains.de, kamigame.jp, suumo.jp)
- WPML (guedelon.fr)
- Wysistat (mariefrance.fr)
- X Pixel (ipinfo.io)
- Yahoo Ads (wired.com, eepurl.com)
- Yahoo ConnectID (jagran.com, cbsnews.com, andhrajyothy.com, time.com, abplive.com, pensador.com)
- Yahoo! JAPAN Ads (crashgate.jp, trimble.com, value-domain.com, suumo.jp)
- Yoast SEO (thesnowcloud.com)
- YouTube (guedelon.fr, time.com, foreignaffairs.com)
- Zephr (theverge.com)
- Zod (linear.app, github.com, clerk.com, resend.com, allbirds.com, theguardian.com, blog.cloudflare.com, bolt.new, v0.app, vee-collective.com, ivycityco.com, eufylife.com, f5.com, trimble.com, arcpublishing.com, sportschau.de, military.com, time.com, livescience.com, morgenpost.de, chip.de, wiki.gg, ukrainealarm.com, psychprep.com, nic.ai, mysterium.network)
- ZoomInfo (medgenome.com, paycomonline.net, esri.com, algolianet.com)

## Prisharp, cookies accepted: false positives

- Google Analytics (clerk.com, allbirds.com, bbc.com, halledelamachine.fr, comfrt.com, wellbeinn.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, smartadserver.com, suumo.jp, psychprep.com)
- Google Fonts (wired.com)
- Google Tag Manager (ikea.com, tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, f5.com, mosyle.com, ladesk.com, elle.com, countryliving.com, andhrajyothy.com, military.com, thehackernews.com, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, youradchoices.ca, mysterium.network, saharaai.com, perl.com, dev.to, gitbook.io)
- HubSpot Analytics (livechatenterprise.com, foursquare.com, netbird.io)
- LinkedIn Insight Tag (eufylife.com, infura.io)
- Microsoft Advertising (sangoma.net, wyze.com, vapestore.co.uk, eufylife.com, plesk.com, livescience.com, foreignaffairs.com, biprecherche.com, tradedoubler.com)
- TikTok Pixel (eufylife.com, infura.io)
- X Pixel (eufylife.com, infura.io)

## Prisharp, cookies accepted: false negatives

- 6sense (dsiglobal.com)
- AccuWeather (abplive.com)
- Actirise (mariefrance.fr)
- Adalyser (xero.com)
- Adex (chip.de)
- ADFOX (vedomosti.ru)
- Adobe Experience Platform Identity Service (f5.com, esri.com, cbsnews.com)
- AdRoll CMP System (plesk.com)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- Affirm (eufylife.com)
- AgeChecked (vapestore.co.uk)
- Ahoy (dev.to)
- Akamai Bot Manager (nike.com, eepurl.com, xero.com)
- Algolia (paycomonline.net, cloudinary.com)
- Amazon S3 (webflow.com)
- Amazon Web Services (stripe.com, nike.com, bbc.com, webflow.com, onesignal.com, algolianet.com, arcpublishing.com, browserstack.com, abplive.com, sphinx-doc.org, alchemy.com)
- AngularJS (lovable.dev, fireplacejunction.com, wiki.gg, nic.ai, leetcode.com)
- Apollo Client (snapkit.com)
- Appstle Loyalty (vapestore.co.uk)
- Astra (medgenome.com)
- Auryc (alchemy.com)
- Axeptio (guedelon.fr)
- BeTheme (udoym.edu.do)
- Black Crow (comfrt.com)
- Blocksy (niotekint.com)
- Blogger (thehackernews.com)
- BlokID (comfrt.com)
- Borlabs Cookie (wasistwas.de)
- Breeze (inmaricopa.com)
- Bricks (dirxion.com)
- BugSnag (eepurl.com)
- Buttonizer (marinerschurch.org)
- Ceros (f5.com)
- Channel.io (crashgate.jp, hinatalife.com)
- Cloudflare Rocket Loader (onesignal.com, thehackernews.com, steaminventoryhelper.com, bitcoin.org)
- Cloudflare Web Analytics (inmaricopa.com, wiki.gg)
- Contact Form 7 (agrarmonitor.de, pratico-pratiques.com, personalelectrictransport.co.uk)
- Contentful (snapkit.com)
- ConvertFlow (xero.com)
- Cookie Control (vapestore.co.uk, pushd.com, nishinippon.co.jp)
- core-js (guedelon.fr, sponichi.co.jp)
- Coveo (f5.com)
- D.Engage (saya.pk)
- DocsBot (value-domain.com)
- Dreamdata (zoominfo.com)
- Elementor Pro (inmaricopa.com)
- ElementsKit (inmaricopa.com)
- Emarsys (eufylife.com, united-domains.de)
- Everflow (eufylife.com)
- Extend (august.com)
- F5 Distributed Cloud Services (f5.com)
- Fastly (docs.rs)
- Fathom (esri.com)
- Firebase (nishinippon.co.jp)
- Font Awesome (fecanbaloncesto.com, sphinx-doc.org)
- Formidable Form (inmaricopa.com)
- Formidable Forms (inmaricopa.com)
- Foursixty (ivycityco.com)
- GitBook (gitbook.io)
- Google Ads (keystone.work)
- Google AdSense (cbsnews.com, wiki.gg)
- Google Analytics (wiki.gg)
- Google Cloud (snapkit.com, google.dev)
- Google Fonts (guedelon.fr, inmaricopa.com)
- Google Hosted Libraries (inmaricopa.com)
- Google Tag Manager (guedelon.fr)
- Google Translate (value-domain.com)
- GrowthBook (cbsnews.com)
- GSAP (guedelon.fr, wiki.gg)
- Gutenberg (niotekint.com)
- Hello Bar (macworld.com)
- Hello Elementor (ucu.ac.ug, fecanbaloncesto.com, inmaricopa.com)
- Highlight.js (onesignal.com)
- Iconify (vite.dev)
- Impact (pushd.com, eufylife.com)
- Infolinks (cbsnews.com)
- INFOnline (kurier.at)
- Instant.page (esri.com)
- InstantClick (dev.to)
- Intercom (cbsnews.com)
- intl-tel-input (inmaricopa.com)
- ipdata (onesignal.com)
- ipify (algolianet.com, zoominfo.com)
- IPinfo (ipinfo.io)
- Izooto (abplive.com)
- JetTabs (plesk.com)
- Joinchat (persistentcasting.com)
- Jotai (elle.com)
- jQuery (vapestore.co.uk, hinatalife.com, ivycityco.com, abplive.com, tradedoubler.com)
- jQuery Migrate (halledelamachine.fr)
- JW Player (macworld.com)
- LazySizes (cbsnews.com)
- LeanData (foursquare.com)
- libphonenumber (vee-collective.com)
- LiveAgent (ladesk.com)
- Loggly (newatlas.com)
- Lottie (onesignal.com, bitcoin.org)
- Lucide (vite.dev)
- MailChimp (feliciadarling.com)
- Masonry (udoym.edu.do, agrarmonitor.de, saya.pk, hinatalife.com, persistentcasting.com, keystone.work)
- Microsoft Advertising (poshhaus.com)
- MonsterInsights (ucu.ac.ug)
- NitroPack (plesk.com)
- NoFraud (ivycityco.com)
- Ometria (vapestore.co.uk)
- Outbrain (zoominfo.com)
- OverlayScrollbars (poshhaus.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- Oxygen (sistemas24h.com)
- Packery (keystone.work)
- PHP (guedelon.fr, tourdesuisse.ch)
- Phusion Passenger (pushd.com, uni-hamburg.de)
- Piano (elle.com, kurier.at)
- Pinterest Tag (poshhaus.com)
- Plesk (guedelon.fr, tourdesuisse.ch, plesk.com)
- Plyr (uni-hamburg.de)
- Podscribe (paycomonline.net)
- Post Views Counter (inmaricopa.com)
- Prebid.js (military.com, abplive.com)
- prettyPhoto (ridgewaysprayers.co.uk)
- Pushly (elle.com, countryliving.com)
- Pygments (sphinx-doc.org)
- Rapid Search (diecutsmart.com)
- React (guedelon.fr, wiki.gg)
- reCAPTCHA (foreignaffairs.com)
- Recart (comfrt.com)
- Redux (shopee.tw)
- Riskified (august.com, therabody.eu)
- Rive (redis.io)
- Salesforce (trimble.com)
- Sandpack (react.dev)
- Schema App (xero.com)
- scrollreveal (foursquare.com)
- Seal Subscriptions (vapestore.co.uk)
- SeedGrow (diecutsmart.com)
- Sensors Data (eufylife.com)
- Sentry (shopee.tw, wiki.gg)
- SeQura (wellbeinn.com)
- SharpSpring (marinerschurch.org)
- Shoplift (wellbeinn.com, august.com)
- Signals (cloudinary.com)
- Simple Icons (vite.dev)
- Site Kit (medgenome.com, lecrazyhorseparis.com, biprecherche.com, keystone.work)
- Skrollr (personalelectrictransport.co.uk)
- Slider Revolution (guedelon.fr)
- Smart Ad Server (nintendo-town.fr)
- Stackable (niotekint.com)
- styled-components (guedelon.fr)
- Substack (pensador.com)
- Swell (smashingmagazine.com)
- Taboola (macworld.com)
- Tagalys (vapestore.co.uk)
- Talkable (august.com)
- Tangiblee (vee-collective.com)
- Tapcart (ivycityco.com)
- Tatari (pushd.com)
- The Events Calendar (inmaricopa.com)
- Trustpilot (vapestore.co.uk, ivycityco.com)
- Twenty Twenty-One (halledelamachine.fr)
- U-KOMI (hinatalife.com)
- Ubuntu (uni-hamburg.de, docs.rs)
- UpSellit (august.com)
- Varify (vee-collective.com, chip.de)
- VideoAmp (paycomonline.net)
- Vue (saultstemarie.com)
- VueUse (vite.dev)
- Wair (comfrt.com)
- Webpack (guedelon.fr, inmaricopa.com, wiki.gg)
- Webpushr (ucu.ac.ug)
- WhatsApp Business Chat (diecutsmart.com, ladesk.com)
- Wix (wiki.gg)
- WooCommerce (personalelectrictransport.co.uk)
- WordPress (guedelon.fr)
- WP Engine (marinerschurch.org, dirxion.com, medgenome.com, saultstemarie.com, mailgun.net)
- WPML (guedelon.fr)
- Xtremepush (irishtimes.com)
- YouTube (guedelon.fr)
- Zod (wiki.gg)
- Zucks (kamigame.jp)

## Wappalyzer, cookies accepted: false positives

- 1C-Bitrix (itmexpo.ru)
- Adform (pensador.com)
- AdRoll (bbc.com)
- AdRoll CMP System (esri.com, cloudinary.com, algolianet.com)
- Afterpay (kyliecosmetics.com, wellbeinn.com, august.com)
- Ahrefs Web Analytics (v0.app, redis.io, plesk.com, browserstack.com)
- Akamai (paycomonline.net, f5.com)
- Akamai Connected Cloud (paycomonline.net, f5.com)
- Algolia (notion.com, trimble.com)
- Amazon Ads (eufylife.com, amazon.com.br)
- Amazon ALB (theverge.com, irishtimes.com)
- Amazon Pay (august.com)
- Amazon S3 (stripe.com, github.com, kyliecosmetics.com, v0.app, sangoma.net, agrarmonitor.de, comfrt.com, august.com, hinatalife.com, algolianet.com, tradedoubler.com, netbird.io)
- Amazon Web Services (github.com, kyliecosmetics.com, theverge.com, v0.app, sangoma.net, agrarmonitor.de, wyze.com, comfrt.com, vapestore.co.uk, crashgate.jp, august.com, therabody.eu, hinatalife.com, ivycityco.com, livechatenterprise.com, eepurl.com, elle.com, inmaricopa.com, countryliving.com, irishtimes.com, tradedoubler.com, netbird.io, mux.com)
- Amazon Webstore (gymshark.com, nike.com, pushd.com, therabody.eu, eufylife.com, eepurl.com, xero.com)
- Apple Pay (poshhaus.com)
- AppNexus (eufylife.com)
- ArcSpan (military.com)
- Azure Edge Network (ivycityco.com)
- Bidmatic (pratico-pratiques.com, abplive.com)
- Bootstrap (posthog.com, clerk.com, bbc.com, ucu.ac.ug, wyze.com, elle.com, countryliving.com, kurier.at, pensador.com, biprecherche.com, admaster.cc, ukrainealarm.com, uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, programmaticx.ai, mysterium.network)
- Brightcove (newatlas.com)
- Bunny CDN (hostingrip.com, august.com)
- Campaign Manager 360 (notion.com, clerk.com, gymshark.com, theverge.com, bbc.com, techcrunch.com, bolt.new, webflow.com, openexo.com, marinerschurch.org, dirxion.com, medgenome.com, agrarmonitor.de, halledelamachine.fr, pratico-pratiques.com, saya.pk, comfrt.com, crashgate.jp, pushd.com, ivycityco.com, redis.io, ladesk.com, aditude.io, trimble.com, algolianet.com, zoominfo.com, elle.com, jagran.com, newatlas.com, cbsnews.com, countryliving.com, andhrajyothy.com, sbs.com.au, time.com, nishinippon.co.jp, macworld.com, purepeople.com, livescience.com, foreignaffairs.com, abplive.com, kamigame.jp, value-domain.com, sponichi.co.jp, pensador.com, uadns.com, psychprep.com, tradedoubler.com, podscribe.com, dsiglobal.com, saharaai.com, gitbook.io, mux.com, alchemy.com)
- cdnjs (nike.com)
- Cloudflare (nike.com, theverge.com, wired.com, 105.net, agrarmonitor.de, sponichi.co.jp, youradchoices.ca)
- Cloudflare Bot Management (marinerschurch.org, mailgun.net)
- Contentstack (time.com)
- Dreamdata (f5.com, onesignal.com)
- ecbeing (crashgate.jp)
- Fastly (crashgate.jp)
- FiboSearch (sistemas24h.com, ridgewaysprayers.co.uk)
- Firebase (sportschau.de)
- FlyingPress (sistemas24h.com)
- Font Awesome (bbc.com, ivycityco.com, algolianet.com, livescience.com, foreignaffairs.com)
- Fourthwall (bbc.com)
- GitHub Pages (github.com)
- Google Ads (mailgun.net)
- Google Analytics (stripe.com, clerk.com, allbirds.com, bbc.com, halledelamachine.fr, nintendo-town.fr, comfrt.com, wellbeinn.com, eufylife.com, smartadserver.com, psychprep.com, mailgun.net)
- Google Fonts (vite.dev, agrarmonitor.de, lecrazyhorseparis.com, sbs.com.au)
- Google Pay (poshhaus.com, wellbeinn.com)
- Google Tag Manager (ikea.com, tourdesuisse.ch, udoym.edu.do, halledelamachine.fr, nintendo-town.fr, wyze.com, poshhaus.com, diecutsmart.com, wellbeinn.com, pushd.com, august.com, eufylife.com, ridgewaysprayers.co.uk, wasistwas.de, f5.com, mosyle.com, ladesk.com, elle.com, cbsnews.com, countryliving.com, andhrajyothy.com, military.com, mariefrance.fr, sbs.com.au, purepeople.com, thehackernews.com, chip.de, united-domains.de, wpscdn.cn, ukrainealarm.com, psychprep.com, dmac-solutions.net, linkplay.com, youradchoices.ca, mysterium.network, saharaai.com, perl.com, dev.to, gitbook.io, mailgun.net)
- GSAP (pratico-pratiques.com, plesk.com)
- hCaptcha (notion.com, supabase.com)
- HubSpot Analytics (livechatenterprise.com, foursquare.com, arcpublishing.com)
- ID5 (comfrt.com, eufylife.com)
- Integral Ad Science (bbc.com)
- jQuery (amazon.com.br)
- jQuery Migrate (cbsnews.com, itmexpo.ru)
- Kaltura (irishtimes.com, morgenpost.de)
- LazySizes (kyliecosmetics.com)
- Leafly (nextjs.org)
- Linkedin Insight Tag (gymshark.com, blog.cloudflare.com, macworld.com, snapkit.com, mailgun.net)
- LinkedIn Insight Tag (eufylife.com)
- LiteSpeed (nintendo-town.fr, lecrazyhorseparis.com)
- Lodash (agrarmonitor.de)
- Microsoft Advertising (eufylife.com)
- Monaco Editor (supabase.com, clerk.com)
- Nativo (eepurl.com)
- Naver Analytics (posthog.com)
- Nginx (arcpublishing.com, irishtimes.com)
- Onsen UI (august.com, morgenpost.de, tradedoubler.com, mysterium.network)
- PayPal (sistemas24h.com, united-domains.de)
- Pinterest Tag (wellbeinn.com, vee-collective.com, ivycityco.com)
- Plyr (marinerschurch.org)
- Podsights (eepurl.com)
- Polylang (gamerheadlines.com)
- PyScript (webflow.com, paycomonline.net, f5.com, esri.com, algolianet.com, zoominfo.com)
- reCAPTCHA (bbc.com, wired.com, elle.com, jagran.com, newatlas.com, cbsnews.com, countryliving.com, andhrajyothy.com, sbs.com.au, nishinippon.co.jp, abplive.com, kamigame.jp, sponichi.co.jp, pensador.com)
- Sanity (f5.com)
- Segment (bolt.new, zoominfo.com)
- ServiceNow (esri.com, cbsnews.com, suumo.jp)
- SHE Media (theverge.com)
- Shopify (bbc.com, marinerschurch.org, zoominfo.com)
- Sign in with Google (wired.com)
- SnatchBot (sangoma.net)
- Snowplow (cbsnews.com, andhrajyothy.com, military.com, time.com, nishinippon.co.jp, abplive.com, pensador.com)
- StackPath (ridgewaysprayers.co.uk)
- Store Vantage (admaster.cc, ukrainealarm.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, programmaticx.ai, mysterium.network)
- Storyblok (morgenpost.de)
- Supabase (supabase.com, bolt.new)
- Surge (anonymised.io, dmac-solutions.net, tradedoubler.com)
- SWC (wired.com)
- Taboola (bbc.com, eufylife.com, cbsnews.com, time.com, abplive.com, sponichi.co.jp)
- TikTok Pixel (saya.pk, wellbeinn.com, hinatalife.com, eufylife.com, infura.io)
- Underscore.js (ivycityco.com)
- Vite (chip.de)
- web-vitals (mos.ru)
- WhatsApp Business Chat (wellbeinn.com, persistentcasting.com)
- Wix eCommerce (uadns.com, psychprep.com, aylanetworks.com, dmac-solutions.net, tradedoubler.com, mysterium.network)
- Wootric (pushd.com)
- WP-PageNavi (105.net)
- X Pixel (eufylife.com)

## Wappalyzer, cookies accepted: false negatives

- Adagio (20min.ch)
- AdForge (military.com)
- Adnami (macworld.com, chip.de)
- Adobe Analytics (f5.com)
- Adobe Fonts (pushd.com, adobe.io)
- Adobe Target (xero.com)
- AdPushup (abplive.com)
- AdRecover (abplive.com)
- Ads Ninja (military.com)
- AdSense for Search (20min.ch)
- Adtraction (vapestore.co.uk)
- Advanced Ads (inmaricopa.com)
- AEM Operational Telemetry (esri.com)
- AgeChecked (vapestore.co.uk)
- Ahrefs Web Analytics (ghost.org, value-domain.com)
- Airbrake (pushd.com)
- Algolia (docs.astro.build, vite.dev, vuejs.org, paycomonline.net, videojs.com, mux.com)
- Algolia DocSearch (docs.astro.build, vite.dev, vuejs.org, videojs.com, mux.com)
- Algolia Insights (gymshark.com, kyliecosmetics.com, comfrt.com, paycomonline.net, trimble.com, algolianet.com)
- Amazon CloudFront (105.net)
- Amazon Web Services (105.net)
- Amplitude (notion.com, allbirds.com, ipinfo.io)
- Animate.css (agrarmonitor.de, persistentcasting.com)
- Apollo Client (snapkit.com)
- AppLovin (gymshark.com, comfrt.com, pushd.com)
- Appstle Loyalty (vapestore.co.uk)
- Audigent (theverge.com, macworld.com, abplive.com, pensador.com)
- Auth0 (chip.de)
- Axeptio (guedelon.fr)
- Base UI (linear.app, notion.com, supabase.com, resend.com, bolt.new, v0.app, sangoma.net, videojs.com)
- Bizible (f5.com, onesignal.com, zoominfo.com)
- Blockthrough (theverge.com, elle.com, countryliving.com, military.com, time.com)
- Bombora (theverge.com, eepurl.com, livescience.com)
- Bootstrap (medgenome.com, personalelectrictransport.co.uk, perl.com, virtualmin.com, postgresql.org)
- Brandmetrics (techcrunch.com, elle.com, countryliving.com, livescience.com, 20min.ch)
- Breeze (inmaricopa.com)
- BrightEdge (eepurl.com)
- Bunny CDN (personalelectrictransport.co.uk)
- Calendly (sangoma.net)
- CaliberMind (cloudinary.com)
- Campaign Manager 360 (nike.com, eepurl.com, xero.com, suumo.jp)
- Capterra (ladesk.com, ipinfo.io)
- Captify (livescience.com)
- Chatwoot (personalelectrictransport.co.uk)
- Clay (webflow.com, trimble.com, alchemy.com)
- Clearbit (webflow.com)
- Clickagy (zoominfo.com)
- Cloudflare (linear.app, allbirds.com, hinatalife.com, epicgames.dev)
- Cloudflare Web Analytics (sistemas24h.com, inmaricopa.com, wiki.gg)
- cmdk (supabase.com, resend.com, v0.app, alchemy.com)
- Common Room (webflow.com)
- Comscore (cbsnews.com)
- Connexity (eufylife.com)
- Contentful (github.com, gymshark.com, trimble.com)
- CookieHub (tradedoubler.com)
- Coral (theverge.com)
- core-js (guedelon.fr, onesignal.com, ipinfo.io)
- Criteo (irishtimes.com)
- Day.js (figma.com, posthog.com, theguardian.com, wyze.com, diecutsmart.com, hinatalife.com, eufylife.com, redis.io, f5.com, xero.com, trimble.com, sbs.com.au, time.com, livescience.com, 20min.ch, mos.ru, vedomosti.ru, netbird.io)
- detectIncognito (github.com, diecutsmart.com, ivycityco.com, mariefrance.fr)
- DocsBot (value-domain.com)
- DOMPurify (v0.app, medgenome.com, agrarmonitor.de, f5.com, algolianet.com, zoominfo.com, mos.ru, adobe.io)
- DotMetrics (wired.com, livescience.com)
- DoubleVerify (theverge.com, bbc.com, time.com, livescience.com)
- Dub (clerk.com, ghost.org, framer.com)
- Dynatrace (esri.com)
- Echobox (20min.ch)
- ElasticPress (mariefrance.fr)
- Elementor Pro (inmaricopa.com)
- Elevar (vee-collective.com, ivycityco.com)
- Epsilon (theverge.com, time.com, purepeople.com, abplive.com, chip.de, pensador.com)
- Equativ (nintendo-town.fr)
- European Unified ID (livescience.com)
- Express (vedomosti.ru)
- Facebook Pixel (vee-collective.com, onesignal.com, irishtimes.com, ipinfo.io)
- Fastly (bbc.com, adobe.io)
- Flatpickr (ucu.ac.ug, plesk.com, inmaricopa.com)
- fluct (kamigame.jp)
- focus-visible (ikea.com, dev.to)
- Font Awesome (ridgewaysprayers.co.uk, keystone.work, snapkit.com)
- Formidable Forms (inmaricopa.com)
- Fred (developer.mozilla.org)
- Fumadocs (nextjs.org)
- G2 (paycomonline.net, onesignal.com, algolianet.com, ipinfo.io)
- GeoEdge (macworld.com)
- GLightbox (diecutsmart.com)
- GoDaddy (biprecherche.com, keystone.work)
- Goober (sangoma.net, wellbeinn.com, pushd.com, vee-collective.com, ipinfo.io)
- Google Ads (notion.com, clerk.com, gymshark.com, kyliecosmetics.com, nike.com, theverge.com, bbc.com, techcrunch.com, wired.com, bolt.new, framer.com, webflow.com, sangoma.net, openexo.com, dirxion.com, medgenome.com, agrarmonitor.de, comfrt.com, poshhaus.com, diecutsmart.com, crashgate.jp, wellbeinn.com, therabody.eu, vee-collective.com, ivycityco.com, eufylife.com, sistemas24h.com, wasistwas.de, redis.io, paycomonline.net, plesk.com, f5.com, eepurl.com, xero.com, onesignal.com, ladesk.com, cloudinary.com, aditude.io, trimble.com, algolianet.com, zoominfo.com, jagran.com, irishtimes.com, macworld.com, foreignaffairs.com, suumo.jp, aylanetworks.com, tradedoubler.com, dsiglobal.com, netbird.io, ipinfo.io, mux.com, alchemy.com)
- Google AdSense (bbc.com, redis.io, military.com, mariefrance.fr, wiki.gg)
- Google Analytics (sangoma.net, vee-collective.com, sistemas24h.com, personalelectrictransport.co.uk, irishtimes.com, wiki.gg, netbird.io, ipinfo.io)
- Google API Client (wired.com)
- Google Cloud (linear.app, ipinfo.io, spotify.dev)
- Google Fonts (vuejs.org, guedelon.fr, sangoma.net, saya.pk, wellbeinn.com, pushd.com, vee-collective.com, sistemas24h.com, wasistwas.de, inmaricopa.com, jagran.com, mariefrance.fr, purepeople.com, pensador.com, adtec.ru, snapkit.com)
- Google Hosted Libraries (xero.com, inmaricopa.com)
- Google Interactive Media Ads (andhrajyothy.com)
- Google Publisher Tag (inmaricopa.com, jagran.com, 20min.ch, chip.de)
- Google Reader Revenue Manager (wired.com, andhrajyothy.com, military.com, livescience.com, pensador.com)
- Google Tag Manager (guedelon.fr, ipinfo.io)
- Google Translate (value-domain.com)
- Greenhouse (august.com)
- GSAP (guedelon.fr, wiki.gg)
- GTranslate (ucu.ac.ug)
- hCaptcha (foreignaffairs.com)
- Heap (xero.com)
- Heroku (dev.to)
- hls.js (arcpublishing.com, military.com, sbs.com.au, irishtimes.com)
- Hotjar (sangoma.net, vee-collective.com, plesk.com, infura.io, chip.de, netbird.io)
- HubSpot Ads (openexo.com, dirxion.com, infura.io, aditude.io, podscribe.com, dsiglobal.com, ipinfo.io, gitbook.io)
- HubSpot Analytics (sangoma.net, ipinfo.io)
- HubSpot Cookie Banner (bolt.new, sangoma.net, openexo.com, dirxion.com, aditude.io, podscribe.com, saharaai.com, ipinfo.io, gitbook.io)
- HubSpot Forms (techcrunch.com, sangoma.net, openexo.com, medgenome.com, infura.io, foursquare.com, arcpublishing.com, podscribe.com, dsiglobal.com, saharaai.com, ipinfo.io)
- Iconify (vite.dev)
- iframe-resizer (techcrunch.com, uni-hamburg.de)
- IIS (adtec.ru)
- IMask (eufylife.com, inmaricopa.com, mos.ru, vedomosti.ru)
- INFOnline (kurier.at)
- InMobi Choice (anonymised.io)
- Instagram Embed (sangoma.net)
- InsurAds (irishtimes.com, pensador.com)
- Integral Ad Science (purepeople.com)
- Intelligems (wyze.com, wellbeinn.com)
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
- jsDelivr (trimble.com, jagran.com)
- JSON3 (figma.com, wired.com, eufylife.com)
- jsrsasign (allbirds.com)
- KaTeX (v0.app, mux.com)
- KickFire (macworld.com)
- Leadfeeder (onesignal.com)
- LinkedIn Insight Tag (plesk.com, irishtimes.com, ipinfo.io)
- Lit (ipinfo.io)
- LiteSpeed (hostingrip.com)
- LiveInternet (vedomosti.ru)
- LiveRamp (theverge.com, elle.com, countryliving.com, time.com, purepeople.com, livescience.com, chip.de)
- loadCSS (plesk.com)
- LogRocket (pushd.com)
- Lotame (elle.com, jagran.com, cbsnews.com, countryliving.com, andhrajyothy.com, time.com, purepeople.com, livescience.com, abplive.com, chip.de, pensador.com)
- Lucide (vite.dev)
- Lucky Orange (wasistwas.de)
- Marketo (onesignal.com, cloudinary.com)
- Marketo Forms (webflow.com)
- Material Icons (value-domain.com, keystone.work, google.dev)
- Matomo (agrarmonitor.de, netbird.io)
- Maze (onesignal.com)
- Metadata.io (notion.com)
- Micromodal.js (vapestore.co.uk, crashgate.jp, hinatalife.com)
- Microsoft Advertising (supabase.com, poshhaus.com, onesignal.com, ipinfo.io)
- Microsoft Clarity (eufylife.com, sistemas24h.com, personalelectrictransport.co.uk, plesk.com, xero.com, onesignal.com, netbird.io, ipinfo.io)
- Mixpanel (zoominfo.com)
- Modernizr (saultstemarie.com)
- Monotype Fonts (esri.com)
- Mousetrap (sangoma.net, fecanbaloncesto.com, eufylife.com, personalelectrictransport.co.uk)
- Mux (videojs.com, mux.com)
- Navattic (eepurl.com, onesignal.com, zoominfo.com)
- Next.js App Router (vercel.com, figma.com, supabase.com, clerk.com, resend.com, nextjs.org, tailwindcss.com, overreacted.io, v0.app, redis.io, f5.com, trimble.com, sbs.com.au, time.com, nishinippon.co.jp, zstaticcdn.com, netbird.io, ipinfo.io, epicgames.dev, mux.com, alchemy.com)
- Nginx (105.net)
- Nielsen (105.net)
- Novatiq (cbsnews.com, time.com)
- Okendo (ivycityco.com)
- OneTrust (allbirds.com, cbsnews.com)
- OpenAI Ads (sistemas24h.com, onesignal.com, cloudinary.com)
- OpenX (jagran.com, andhrajyothy.com, irishtimes.com, abplive.com)
- Optable (theverge.com, elle.com, countryliving.com)
- OverlayScrollbars (poshhaus.com)
- Owl Carousel (august.com)
- Ownbit Consent Manager (tourdesuisse.ch)
- Panda CSS (epicgames.dev)
- Parcel (chip.de)
- PayPal (ivycityco.com)
- Phosphor Icons (alchemy.com)
- PhotoSwipe (theverge.com, wellbeinn.com, ridgewaysprayers.co.uk)
- PHP (guedelon.fr)
- Piano (elle.com, kurier.at)
- Piwik PRO (wasistwas.de)
- Podscribe (paycomonline.net, eepurl.com)
- Popper (eepurl.com)
- Post Views Counter (inmaricopa.com)
- Preact (wellbeinn.com)
- Pubstack (nintendo-town.fr, purepeople.com)
- Quora Pixel (infura.io, onesignal.com, ipinfo.io)
- Radix UI (resend.com, react.dev, zoominfo.com, time.com, livescience.com, shopee.tw, epicgames.dev)
- Rakuten Advertising (kyliecosmetics.com)
- React (wired.com, smashingmagazine.com, guedelon.fr, medgenome.com, wyze.com, hinatalife.com, esri.com, foursquare.com, wiki.gg, digimedia.com, podscribe.com, linkplay.com, youradchoices.ca, dsiglobal.com)
- React Aria (supabase.com, zstaticcdn.com)
- reCAPTCHA (persistentcasting.com)
- Reddit Pixel (xero.com, netbird.io, ipinfo.io)
- Rive (redis.io)
- Rokt (eufylife.com)
- Rollbar (wyze.com, esri.com)
- Rolldown (docs.astro.build, ikea.com, anonymised.io, videojs.com)
- Rspack (clerk.com, elle.com, countryliving.com, livescience.com, shopee.tw, digimedia.com, podscribe.com, linkplay.com, youradchoices.ca)
- RTB House (jagran.com, newatlas.com, cbsnews.com, andhrajyothy.com, time.com, nishinippon.co.jp, irishtimes.com, 20min.ch, abplive.com, kamigame.jp, pensador.com)
- Ruby on Rails (declic.ro)
- RxJS (figma.com, wyze.com, redis.io, f5.com, algolianet.com, zoominfo.com, elle.com, countryliving.com, gitbook.io, mux.com)
- Salesforce Personalization (xero.com, trimble.com)
- Sandpack (react.dev)
- Sentry (hinatalife.com, foreignaffairs.com, wiki.gg, epicgames.dev, spotify.dev)
- shadcn/ui (nextjs.org, f5.com, zstaticcdn.com)
- Shop Pay (saya.pk, vapestore.co.uk, poshhaus.com, diecutsmart.com, crashgate.jp)
- ShopMy (kyliecosmetics.com, therabody.eu, vee-collective.com, ivycityco.com)
- Sign in with Google (eufylife.com)
- Simple Icons (vite.dev)
- Slick (udoym.edu.do, pratico-pratiques.com, pushd.com, therabody.eu, foursquare.com, uni-hamburg.de, itmexpo.ru)
- Slider Revolution (guedelon.fr)
- SmartNews Ads (nishinippon.co.jp)
- Smash Balloon (tourdesuisse.ch)
- Snap Pixel (kyliecosmetics.com, nike.com, wired.com, marinerschurch.org, pushd.com, zoominfo.com)
- Snowplow (ladesk.com, morgenpost.de, ipinfo.io)
- Solid (allbirds.com, august.com)
- Sophi (wired.com, irishtimes.com)
- Sourcepoint (bbc.com, theguardian.com, livescience.com)
- Sparteo (mariefrance.fr)
- Sphinx (sphinx-doc.org)
- Splide (hinatalife.com, ladesk.com)
- Spotify Pixel (eepurl.com, suumo.jp)
- sprintf.js (persistentcasting.com)
- Statuspage (mux.com)
- Stimulus (livechatenterprise.com)
- styled-components (guedelon.fr)
- SuperNext (chip.de)
- Swiper (keystone.work)
- Tagalys (vapestore.co.uk)
- Tailwind (sistemas24h.com, ipinfo.io)
- TanStack Start (stripe.com)
- Tealium (cbsnews.com, morgenpost.de, chip.de)
- Termly (podscribe.com)
- TikTok Pixel (irishtimes.com)
- Top.Mail.Ru (mos.ru, vedomosti.ru)
- Trackonomics (wired.com)
- Treasure Data (kyliecosmetics.com)
- Trustpilot (personalelectrictransport.co.uk)
- Turbopack (time.com)
- tvScientific (comfrt.com)
- Typesense (personalelectrictransport.co.uk)
- Underscore.js (agrarmonitor.de)
- Unify (xero.com)
- unpkg (redis.io, mariefrance.fr)
- Usercentrics (supabase.com)
- vanilla-lazyload (nintendo-town.fr, lecrazyhorseparis.com, mariefrance.fr, mailgun.net)
- Varioqub (vedomosti.ru)
- Vector (netbird.io)
- Vercel (clerk.com, resend.com)
- Vercel Speed Insights (notion.com, clerk.com, v0.app, redis.io, mux.com, alchemy.com)
- Viafoura (livescience.com)
- VideoAmp (paycomonline.net)
- Vidyard (paycomonline.net)
- Vimeo (figma.com)
- Viously (mariefrance.fr)
- Visually (ivycityco.com)
- Vite (docs.astro.build, allbirds.com, ikea.com, blog.cloudflare.com, openexo.com, anonymised.io, nishinippon.co.jp, purepeople.com, vedomosti.ru, adtec.ru, admaster.cc, psychprep.com, dmac-solutions.net, tradedoubler.com, mysterium.network, videojs.com)
- VK Open API (itmexpo.ru)
- VueUse (vite.dev)
- Waypoints (udoym.edu.do, declic.ro, persistentcasting.com, military.com)
- Webpack (figma.com, supabase.com, react.dev, allbirds.com, gymshark.com, kyliecosmetics.com, nike.com, theverge.com, theguardian.com, techcrunch.com, wired.com, overreacted.io, bolt.new, guedelon.fr, 105.net, tourdesuisse.ch, pratico-pratiques.com, fecanbaloncesto.com, wyze.com, comfrt.com, crashgate.jp, wellbeinn.com, pushd.com, august.com, therabody.eu, hinatalife.com, vee-collective.com, ivycityco.com, eufylife.com, persistentcasting.com, livechatenterprise.com, f5.com, eepurl.com, infura.io, xero.com, cloudinary.com, aditude.io, algolianet.com, arcpublishing.com, sportschau.de, inmaricopa.com, jagran.com, newatlas.com, cbsnews.com, andhrajyothy.com, mariefrance.fr, sbs.com.au, time.com, nishinippon.co.jp, irishtimes.com, macworld.com, purepeople.com, livescience.com, morgenpost.de, 20min.ch, foreignaffairs.com, kurier.at, chip.de, united-domains.de, mos.ru, vedomosti.ru, wpscdn.cn, whatspos.com, wiki.gg, digimedia.com, keystone.work, podscribe.com, linkplay.com, youradchoices.ca, netbird.io, ipinfo.io, spotify.dev)
- Wix (wiki.gg)
- WordPress (guedelon.fr, openexo.com, crashgate.jp, livechatenterprise.com, nishinippon.co.jp, united-domains.de, kamigame.jp, suumo.jp)
- WPML (guedelon.fr)
- Wysistat (mariefrance.fr)
- X Pixel (framer.com, irishtimes.com, ipinfo.io)
- Xandr (20min.ch, chip.de)
- Yahoo Ads (wired.com, eepurl.com)
- Yahoo ConnectID (jagran.com, cbsnews.com, andhrajyothy.com, time.com, abplive.com, pensador.com)
- Yahoo! JAPAN Ads (crashgate.jp, trimble.com, value-domain.com, suumo.jp)
- Yandex Advertising Network (vedomosti.ru)
- Yandex Metrica (vedomosti.ru)
- Yoast SEO (thesnowcloud.com, keystone.work)
- YouTube (guedelon.fr, time.com, foreignaffairs.com)
- Zephr (theverge.com)
- Zod (linear.app, github.com, clerk.com, resend.com, allbirds.com, theguardian.com, blog.cloudflare.com, bolt.new, v0.app, vee-collective.com, ivycityco.com, eufylife.com, f5.com, trimble.com, arcpublishing.com, sportschau.de, military.com, time.com, livescience.com, morgenpost.de, chip.de, vedomosti.ru, wiki.gg, admaster.cc, psychprep.com, dmac-solutions.net, tradedoubler.com, mysterium.network)
- ZoomInfo (medgenome.com, paycomonline.net, esri.com, algolianet.com)

## Unverified

- Adjust (theguardian.com)
- Adobe Audience Manager (cbsnews.com)
- Adobe Client Data Layer (esri.com, sbs.com.au)
- Adobe Fonts (cloudinary.com)
- Afterpay (gymshark.com)
- Akamai mPulse (eepurl.com)
- All in One SEO (105.net)
- Alpine.js (august.com)
- Amazon Web Services (pushd.com, ladesk.com)
- Angler AI (comfrt.com)
- Ant Design (whatspos.com)
- ArcGIS API for JavaScript (esri.com)
- Backbone.js (ivycityco.com)
- BigDataCloud IP Geolocation (pushd.com)
- Bitmovin (kurier.at)
- Blocksy Companion (niotekint.com)
- BSS Commerce (crashgate.jp)
- Calendly (poshhaus.com)
- CleverReach (tourdesuisse.ch)
- Conversant Consent Tool (abplive.com)
- Craft CMS (onesignal.com)
- Crocoblock JetElements (plesk.com)
- CUE (sponichi.co.jp, time.com)
- Cxense (morgenpost.de)
- daisyUI (trimble.com)
- Django (google.dev)
- Elementor Header & Footer Builder (ucu.ac.ug)
- Emotion (infura.io)
- FingerprintJS (macworld.com)
- Freshworks CRM (linkplay.com)
- Frontify (algolianet.com)
- Google for WooCommerce (ridgewaysprayers.co.uk)
- Google Tag Manager for WordPress (sistemas24h.com)
- Handlebars (saya.pk)
- Highlight.js (xero.com)
- HubSpot Cookie Banner (infura.io)
- HubSpot WordPress plugin (medgenome.com)
- Jahia DX (algolianet.com)
- JavaScript Infovis Toolkit (alchemy.com)
- jQuery CDN (abplive.com, sponichi.co.jp)
- Kadence WP Kadence (wasistwas.de)
- Keen-Slider (comfrt.com)
- Lever (cloudinary.com, smartadserver.com)
- LiteSpeed Cache (nintendo-town.fr, lecrazyhorseparis.com)
- Loadable-Components (livescience.com)
- Login with Amazon (military.com)
- Loop Returns (gymshark.com)
- Lottie (dsiglobal.com)
- MailChimp for WordPress (feliciadarling.com)
- Mapp (105.net)
- MUI (sbs.com.au, 20min.ch)
- Nagich (plesk.com)
- Naver Analytics (saharaai.com)
- Normalize.css (halledelamachine.fr)
- noUiSlider (sportschau.de)
- PayU Payment (agrarmonitor.de)
- Popup Maker (sangoma.net)
- Post Affiliate Pro (ladesk.com)
- Preact (docs.astro.build, theguardian.com, wired.com, wordpress.org, comfrt.com, august.com, vee-collective.com, ivycityco.com, esri.com, anonymised.io, onesignal.com, algolianet.com, elle.com, countryliving.com, time.com, macworld.com, livescience.com, kurier.at, chip.de, mos.ru, podscribe.com, dsiglobal.com, vedomosti.ru)
- Product Hunt (livechatenterprise.com)
- Pure CSS (docs.rs)
- React (august.com, sistemas24h.com, eepurl.com)
- React Native for Web (fecanbaloncesto.com)
- RequireJS (shopee.tw)
- Responsive Lightbox & Gallery (agrarmonitor.de)
- Salesforce Data 360 (trimble.com)
- SEOmatic (onesignal.com)
- shadcn/ui (adtec.ru)
- SharpSpring Ads (marinerschurch.org)
- Sign in with Google (google.dev)
- Smarter Click (eufylife.com)
- Social Snowball (algolianet.com)
- Squarespace Commerce (digimedia.com, podscribe.com, linkplay.com, youradchoices.ca)
- styled-components (crashgate.jp, hinatalife.com)
- Svelte (ivycityco.com)
- Swiper (lecrazyhorseparis.com, hinatalife.com, ivycityco.com, sportschau.de)
- Swym Wishlist Plus (ivycityco.com)
- The Events Calendar (saultstemarie.com)
- Translate WordPress (ucu.ac.ug)
- Trident AB (eufylife.com)
- unpkg (cloudinary.com)
- Video.js (marinerschurch.org, cloudinary.com, sbs.com.au)
- Vike (chip.de)
- VK Pixel (itmexpo.ru)
- Vue (kamigame.jp, wpscdn.cn)
- WebFactory Maintenance (hostingrip.com)
- wpBakery (nintendo-town.fr)
- Yii (onesignal.com)
- ZURB Foundation (agrarmonitor.de)

## By site

Each tool's findings with cookies refused, then accepted.

### https://vercel.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.6.0-canary.24  | ✓                   | 16.6.0-canary.24   | ✓                    | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| Payload            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sift               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |

### https://stripe.com/

Well-known sites, picked by hand, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| TanStack Start      | ✓                 |                     | ✓                  |                      | present      |
| React               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TanStack Router     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Three.js            | 178               | 178                 | 178                | 178                  | present      |
| core-js             | 3.6.5             | 3.6.5               | 3.6.5              | 3.6.5                | present      |
| Nginx               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | present      |
| Cart Functionality  |                   | ✓                   |                    | ✓                    | out of scope |
| Google Analytics    |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |

### https://linear.app/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 1.4.5             | 1.4.5               | 1.4.5              | 1.4.5                | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MobX                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Zod                  | ✓                 |                     | ✓                  |                      | present      |
| Base UI              | ✓                 |                     | ✓                  |                      | present      |
| styled-components    | 6.1.24            | 6.1.24              | 6.1.24             | 6.1.24               | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Cloud         | ✓                 | ✓                   | ✓                  |                      | present      |
| PostHog              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia              |                   | ✓                   |                    |                      | absent       |
| HTTP/3               |                   | ✓                   |                    |                      | out of scope |
| Linkedin Insight Tag |                   | ✓                   |                    |                      | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| Sanity               |                   | ✓                   |                    |                      | absent       |

### https://github.com/

Well-known sites, picked by hand, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React Router        | 8                 | 8                   | 8                  | 8                    | present      |
| Contentful          | ✓                 |                     | ✓                  |                      | present      |
| React               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                 | 1.4.1             | 1.4.1               | 1.4.1              | 1.4.1                | present      |
| Turbo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Three.js            | 148               | 148                 | 148                | 148                  | present      |
| GSAP                | 3.15.1            | ✓                   | 3.15.1             | ✓                    | present      |
| Zod                 | ✓                 |                     | ✓                  |                      | present      |
| detectIncognito     | ✓                 |                     | ✓                  |                      | present      |
| Tailwind            | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Amazon S3           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | absent       |
| GitHub Pages        |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                 |                   | ✓                   |                    | ✓                    | out of scope |
| FullStory           |                   |                     | ✓                  | ✓                    | present      |

### https://www.notion.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amplitude             | ✓                 |                     | ✓                  |                      | present      |
| Naver Analytics       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Statsig               | ✓                 | 3.33.3              | ✓                  | 3.33.3               | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Metadata.io           | ✓                 |                     | ✓                  |                      | present      |
| Transcend             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia               |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| hCaptcha              |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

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
| Emotion             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Netlify             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Statsig             | ✓                 | 3.29.1              | ✓                  | 3.29.1               | present      |
| Sentry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vimeo               | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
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
| cmdk                  | ✓                 |                     | ✓                  |                      | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria            | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | 4.2.4             | ✓                   | 4.2.4              | ✓                    | present      |
| Lucide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | present      |
| Usercentrics          | ✓                 |                     | ✓                  |                      | present      |
| hCaptcha              |                   | ✓                   |                    | ✓                    | absent       |
| Monaco Editor         |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PostgreSQL            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Supabase              |                   | ✓                   |                    | ✓                    | absent       |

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
| Bootstrap       |                   | ✓                   |                    | ✓                    | absent       |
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
| Vercel                | ✓                 | ✓                   | ✓                  |                      | present      |
| Clerk                 | 6.50.6            | ✓                   | 6.50.6             | ✓                    | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Dub                   | ✓                 |                     | ✓                  |                      | present      |
| Vercel Speed Insights | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap             |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Monaco Editor         |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |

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
| cmdk               | ✓                 |                     | ✓                  |                      | present      |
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
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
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

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 16.6.0-canary.24  | ✓                   | 16.6.0-canary.24   | ✓                    | present      |
| Next.js App Router | ✓                 |                     | ✓                  |                      | present      |
| Fumadocs           | ✓                 |                     | ✓                  |                      | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui          | ✓                 |                     | ✓                  |                      | present      |
| React Aria         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Leafly             |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |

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
| Headless UI        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia DocSearch  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI            |                   | ✓                   |                    |                      | absent       |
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
| Vite              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Netlify           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia           | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts      |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS               |                   | ✓                   |                    | ✓                    | out of scope |
| VueUse            |                   |                     |                    |                      | present      |
| Iconify           |                   |                     |                    |                      | present      |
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
| Varnish        |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://svelte.dev/

Well-known sites, picked by hand, test set.

| Technology       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| SvelteKit        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Svelte           | 5                 | ✓                   | 5                  | ✓                    | present      |
| Vite             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Priority Hints   |                   | ✓                   |                    | ✓                    | out of scope |
| PWA              |                   | ✓                   |                    | ✓                    | out of scope |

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
| React              | ✓                 |                     | ✓                  | ✓                    | present      |
| Vue                | 3.5.31            | ✓                   | 3.5.31             | ✓                    | present      |
| Solid              | ✓                 |                     | ✓                  |                      | present      |
| GSAP               | 3.14.2            | ✓                   | 3.14.2             | ✓                    | present      |
| core-js            | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| jsrsasign          | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  |                      | present      |
| PayPal             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Amplitude          | ✓                 |                     | ✓                  |                      | present      |
| Datadog            | 6.22.0            | ✓                   | 6.22.0             | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust           | ✓                 |                     | ✓                  |                      | present      |
| Attentive          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    |                      | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Motion             |                   |                     | ✓                  | ✓                    | present      |
| Google Fonts       |                   |                     | ✓                  | ✓                    | present      |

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
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay              | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Google Analytics      | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| mParticle             | ✓                 | 2.3                 | ✓                  | 2.3                  | present      |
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
| Linkedin Insight Tag  |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Ads            |                   |                     | ✓                  | ✓                    | present      |
| TikTok Pixel          |                   |                     | ✓                  | ✓                    | present      |
| Google Ads            |                   |                     | ✓                  |                      | present      |
| Pinterest Tag         |                   |                     | ✓                  | ✓                    | present      |
| Reddit Pixel          |                   |                     | ✓                  | ✓                    | present      |
| The Trade Desk        |                   |                     | ✓                  | ✓                    | present      |
| AppLovin              |                   |                     | ✓                  |                      | present      |
| Amazon Webstore       |                   |                     |                    | ✓                    | absent       |
| Campaign Manager 360  |                   |                     |                    | ✓                    | absent       |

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
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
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
| Treasure Data         | ✓                 | 4.1.0               | ✓                  |                      | present      |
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
| Rakuten Advertising   | ✓                 | ✓                   | ✓                  |                      | present      |
| Firework              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Forter                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yotpo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bazaarvoice           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Foursixty             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Attentive             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay              |                   | ✓                   |                    | ✓                    | absent       |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| LazySizes             |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://www.nike.com/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 15.5.11           | 15.5.11             | 15.5.11            | 15.5.11              | present      |
| React                 | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| core-js               | 3.47.0            | 3.47.0              | 3.47.0             | 3.47.0               | present      |
| Lodash                | 4.17.21           | 4.17.21             | 4.17.21            | 4.17.21              | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Emotion               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Akamai                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| New Relic             | 1.325.1           | ✓                   | 1.325.1            | ✓                    | present      |
| Akamai mPulse         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang             | 1.792.20          | ✓                   | 1.792.20           | ✓                    | present      |
| Zipkin                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Pinterest Tag         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| The Trade Desk        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  | ✓                 |                     | ✓                  |                      | present      |
| Video.js              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Kasada                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai Bot Manager    |                   | ✓                   |                    | ✓                    | present      |
| Amazon Webstore       |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| cdnjs                 |                   | ✓                   |                    | ✓                    | absent       |
| Cloudflare            |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Web Services   |                   |                     |                    | ✓                    | present      |

### https://www.ikea.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Svelte             | 5                 | ✓                   | 5                  | ✓                    | present      |
| js-xss             | ✓                 |                     | ✓                  |                      | present      |
| focus-visible      | ✓                 |                     | ✓                  |                      | present      |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Rolldown           | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | 9.12.0              | ✓                  | 9.12.0               | present      |
| OneTrust           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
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
| Varnish    |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://www.theverge.com/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.3.0            | 16.3.0              | 16.3.0             | 16.3.0               | present      |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress Multisite  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MobX                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js              | 3.36.1            | 3.36.1              | 2.5.7              | 2.5.7                | present      |
| PhotoSwipe           | ✓                 |                     | ✓                  |                      | present      |
| Headless UI          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Fastly               | ✓                 |                     | ✓                  | ✓                    | present      |
| cdnjs                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js            | 11.37.0           | 11.37.0             | 11.37.0            | 11.37.0              | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify         | ✓                 |                     | ✓                  |                      | present      |
| LiveRamp             | ✓                 |                     | ✓                  |                      | present      |
| Magnite              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Blockthrough         | ✓                 |                     | ✓                  |                      | present      |
| 33Across             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Concert              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable              | ✓                 |                     | ✓                  |                      | present      |
| Audigent             | ✓                 |                     | ✓                  |                      | present      |
| Bombora              | ✓                 |                     | ✓                  |                      | present      |
| Epsilon              | ✓                 |                     | ✓                  |                      | present      |
| Zephr                | 1.9.1             |                     | 1.9.1              |                      | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Coral                | ✓                 |                     | ✓                  |                      | present      |
| Sailthru             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon ALB           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| AppNexus             |                   | ✓                   |                    | ✓                    | out of scope |
| Cloudflare           |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| OpenX                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| SHE Media            |                   | ✓                   |                    | ✓                    | absent       |
| Tapad                |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift           |                   | ✓                   |                    | ✓                    | out of scope |
| Vox Media            |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3               |                   |                     |                    | ✓                    | out of scope |
| Varnish              |                   |                     |                    | 1.1                  | out of scope |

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
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify         | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense       | ✓                 |                     | ✓                  |                      | present      |
| Piano                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sourcepoint          | ✓                 |                     | ✓                  |                      | present      |
| AdRoll               |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | present      |
| Bootstrap            |                   | ✓                   |                    | ✓                    | absent       |
| CUE                  |                   | ✓                   |                    |                      | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome         |                   | ✓                   |                    | ✓                    | absent       |
| Fourthwall           |                   | ✓                   |                    | ✓                    | absent       |
| Integral Ad Science  |                   | ✓                   |                    | ✓                    | absent       |
| Kaltura              |                   | ✓                   |                    |                      | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA            |                   | ✓                   |                    | ✓                    | absent       |
| Shopify              |                   | ✓                   |                    | ✓                    | absent       |
| Taboola              |                   | ✓                   |                    | ✓                    | absent       |

### https://www.theguardian.com/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Svelte             | 5                 | ✓                   | 5                  | ✓                    | present      |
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

### https://techcrunch.com/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | 7.1.5             | 7.1.5               | 7.1.5              | 7.1.5                | present      |
| Yoast SEO            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.38.0            | 3.38.0              | 3.38.0             | 3.38.0               | present      |
| web-vitals           | 4                 | 4                   | 4                  | 4                    | present      |
| Twemoji              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| iframe-resizer       | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress VIP        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| HubSpot Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense       | ✓                 | ✓                   |                    |                      | present      |
| Admiral              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics         | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms        | ✓                 |                     | ✓                  |                      | present      |
| Sailthru             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads           |                   | ✓                   |                    | ✓                    | out of scope |
| Bidmatic             |                   | 1.3.4               |                    | 1.3.4                | out of scope |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |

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
| Parse.ly                      | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Comscore                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Treasure Data                 | ✓                 | 2.2.0               | ✓                  | 2.2.0                | present      |
| DotMetrics                    | ✓                 |                     | ✓                  |                      | present      |
| Boomerang                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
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
| Cloudflare                    |                   | ✓                   |                    | ✓                    | absent       |
| Sign in with Google           |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                        |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| OpenX                         |                   | ✓                   |                    |                      | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                      |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                     |                   | ✓                   |                    | ✓                    | absent       |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                       |                   | ✓                   |                    | ✓                    | out of scope |
| SWC                           |                   | ✓                   |                    | ✓                    | absent       |
| TripleLift                    |                   | ✓                   |                    | ✓                    | out of scope |

### https://wordpress.org/news/

Well-known sites, picked by hand, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | 7.3               | 7.3                 | 7.3                | 7.3                  | present      |
| Jetpack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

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

### https://blog.cloudflare.com/

Well-known sites, picked by hand, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| EmDash                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                    | ✓                 |                     | ✓                  | ✓                    | present      |
| Zod                      | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                 | ✓                 |                     | ✓                  | ✓                    | present      |
| Tailwind                 | 4.3.3             | ✓                   | 4.3.3              | ✓                    | present      |
| Vite                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Linkedin Insight Tag     |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| Cloudflare Zaraz         |                   |                     | ✓                  | ✓                    | present      |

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
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Swell              |                   | ✓                   |                    | ✓                    | present      |

### https://lovable.dev/

Well-known sites, picked by hand, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AngularJS            |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |

### https://bolt.new/

Well-known sites, picked by hand, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React Router          | 7.18.7            | 7.18.7              | 7.18.7             | 7.18.7               | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| UnoCSS                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Mixpanel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LaunchDarkly          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PostgreSQL            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| Segment               |                   | ✓                   |                    | ✓                    | absent       |
| Supabase              |                   | ✓                   |                    | ✓                    | absent       |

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
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| shadcn/ui             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pusher                | 7.0.3             | ✓                   | 7.0.3              | ✓                    | present      |
| Vercel Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 |                     | ✓                  |                      | present      |
| Ahrefs Web Analytics  |                   | ✓                   |                    | ✓                    | absent       |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |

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
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Dub                  | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| X Pixel              |                   |                     | ✓                  |                      | present      |
| HTTP/3               |                   |                     |                    | ✓                    | out of scope |

### https://webflow.com/

Well-known sites, picked by hand, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow                 | ✓                 | 1.6.0               | ✓                  | 1.6.0                | present      |
| jQuery                  | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| Three.js                | 128               | 128                 | 128                | 128                  | present      |
| GSAP                    | 3.15.0            | 3.15.0              | 3.15.0             | 3.15.0               | present      |
| core-js                 | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Swiper                  | 11.2.10           | ✓                   | 11.2.10            | ✓                    | present      |
| Jetboost                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Marketo                 | ✓                 | 165                 | ✓                  | 165                  | present      |
| Clearbit                | ✓                 |                     | ✓                  |                      | present      |
| Clay                    | ✓                 |                     | ✓                  |                      | present      |
| Common Room             | ✓                 |                     | ✓                  |                      | present      |
| Intellimize             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PartnerStack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Transcend               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Qualified               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo Forms           | ✓                 |                     | ✓                  |                      | present      |
| Amazon S3               |                   | ✓                   |                    | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                |                   | ✓                   |                    | ✓                    | absent       |
| Python                  |                   | ✓                   |                    | ✓                    | out of scope |

### https://guedelon.fr/

Small WordPress sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present |
| Plesk              |                   | ✓                   |                    | ✓                    | present |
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

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate          | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| Swiper                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lightbox                | 2.11.3            | ✓                   | 2.11.3             | ✓                    | present      |
| AddToAny                | ✓                 | 1.1                 | ✓                  | 1.1                  | present      |
| Tailwind                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services     | ✓                 | ✓                   | ✓                  |                      | present      |
| Amazon CloudFront       | ✓                 |                     | ✓                  |                      | present      |
| cdnjs                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                   | ✓                 |                     | ✓                  |                      | present      |
| SAP Customer Data Cloud | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nielsen                 | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MediaElement.js         | ✓                 | 5.1.0               | ✓                  | 5.1.0                | present      |
| Didomi                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| All in One SEO          |                   | ✓                   |                    | ✓                    | unverified   |
| Cloudflare              |                   | ✓                   |                    | ✓                    | absent       |
| Connexity               |                   | ✓                   |                    |                      | absent       |
| Kochava                 |                   | ✓                   |                    |                      | absent       |
| Mapp                    |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                     |                   | ✓                   |                    | ✓                    | out of scope |
| WP-PageNavi             |                   | ✓                   |                    | ✓                    | absent       |

### https://ucu.ac.ug/

Small WordPress sites, holdout.

| Technology                        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                         | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Elementor                         | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| All in One SEO                    | 5.0.7             | ✓                   | 5.0.7              | ✓                    | present      |
| React                             | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                            | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate                    | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                           | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Flatpickr                         | ✓                 |                     | ✓                  |                      | present      |
| SweetAlert2                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery UI                         | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                            | 8.4.5             | ✓                   | 8.4.5              | ✓                    | present      |
| Tiny Slider                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome                      | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Google Fonts                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                  | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Matomo                            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GTranslate                        | ✓                 |                     | ✓                  |                      | present      |
| Bootstrap                         |                   | ✓                   |                    | ✓                    | absent       |
| Elementor Header & Footer Builder |                   | ✓                   |                    | ✓                    | unverified   |
| Hello Elementor                   |                   | 3.5.2               |                    | 3.5.2                | present      |
| HTTP/3                            |                   | ✓                   |                    | ✓                    | out of scope |
| MonsterInsights                   |                   | 11.3.1              |                    | 11.3.1               | present      |
| MySQL                             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                        |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                               |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                               |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                               |                   | ✓                   |                    | ✓                    | out of scope |
| Translate WordPress               |                   | 7.0.2               |                    | 7.0.2                | unverified   |
| Webpushr                          |                   | ✓                   |                    | ✓                    | present      |

### https://tourdesuisse.ch/

Small WordPress sites, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPML                     | 5.4.2             | 5.4.2               | 5.4.2              | 5.4.2                | present      |
| Smash Balloon            | ✓                 |                     | ✓                  |                      | present      |
| Alpine.js                | 3.15.11           | 3.15.11             | 3.15.11            | 3.15.11              | present      |
| jQuery                   | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate           | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Swiper                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TikTok Pixel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CleverReach              |                   | ✓                   |                    | ✓                    | unverified   |
| Google Tag Manager       |                   | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | 8.3.38              |                    | 8.3.38               | present      |
| Plesk                    |                   | ✓                   |                    | ✓                    | present      |
| Ownbit Consent Manager   |                   |                     |                    |                      | present      |
| core-js                  |                   |                     | 3.32.2             | 3.32.2               | present      |
| Hammer.js                |                   |                     | 2.0.7              | 2.0.7                | present      |
| Facebook Pixel           |                   |                     | 2.9.451            | ✓                    | present      |

### https://udoym.edu.do/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | 5.7               | 5.7                 | 5.7                | 5.7                  | present      |
| Contact Form 7           | 5.3.2             | 5.3.2               | 5.3.2              | 5.3.2                | present      |
| Slider Revolution        | ✓                 | 6.3.3               | ✓                  | 6.3.3                | present      |
| Smash Balloon            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                   | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| jQuery Migrate           | 3.3.2             | 3.3.2               | 3.3.2              | 3.3.2                | present      |
| GSAP                     | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Waypoints                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                | 1.12.1            | 1.12.1              | 1.12.1             | 1.12.1               | present      |
| Slick                    | ✓                 |                     | ✓                  |                      | present      |
| Isotope                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| reCAPTCHA                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| BeTheme                  |                   | 21.9                |                    | 21.9                 | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Masonry                  |                   | ✓                   |                    | ✓                    | present      |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | 8.4.27              |                    | 8.4.27               | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://hostingrip.com/

Small WordPress sites, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| Bunny Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiteSpeed              | ✓                 |                     | ✓                  |                      | present      |
| Bunny CDN              |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome           |                   | ✓                   |                    |                      | present      |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                    |                   | ✓                   |                    | ✓                    | out of scope |
| WebFactory Maintenance |                   | ✓                   |                    | ✓                    | unverified   |

### https://sangoma.net/

Small WordPress sites, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress             | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO             | 28.8              | ✓                   | 28.8               | ✓                    | present      |
| React                 | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate        | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js               | 3.11.0            | 3.11.0              | 3.11.0             | 3.11.0               | present      |
| Moment.js             | 2.31.0            | 2.31.0              | 2.31.0             | 2.31.0               | present      |
| Mousetrap             | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI             | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Instagram Embed       | ✓                 |                     | ✓                  |                      | present      |
| Base UI               | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts          | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Kinsta                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Bitmovin              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Usercentrics          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chatwoot              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| Calendly              | ✓                 |                     | ✓                  |                      | present      |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Linkedin Insight Tag  |                   | ✓                   |                    |                      | present      |
| MySQL                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                   |                   | ✓                   |                    | ✓                    | out of scope |
| Popup Maker           |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| SnatchBot             |                   | ✓                   |                    | ✓                    | absent       |
| Goober                |                   |                     | ✓                  |                      | present      |
| Google Analytics      |                   |                     | ✓                  |                      | present      |
| Hotjar                |                   |                     | ✓                  |                      | present      |
| HubSpot Analytics     |                   |                     | ✓                  |                      | present      |
| LinkedIn Insight Tag  |                   |                     | ✓                  | ✓                    | present      |
| Google Ads            |                   |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner |                   |                     | ✓                  |                      | present      |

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
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |

### https://marinerschurch.org/

Small WordPress sites, holdout.

| Technology                | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO                 | 29.1              | ✓                   | 29.1               | ✓                    | present      |
| WP Rocket                 | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| Smash Balloon             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                     | ✓                 |                     | ✓                  | ✓                    | present      |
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
| Cloudflare Bot Management |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360      |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Plyr                      |                   | ✓                   |                    | ✓                    | absent       |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                       |                   | ✓                   |                    | ✓                    | out of scope |
| SharpSpring               |                   | 2.4.0               |                    | 2.4.0                | present      |
| SharpSpring Ads           |                   | ✓                   |                    | ✓                    | unverified   |
| Shopify                   |                   | ✓                   |                    | ✓                    | absent       |
| Video.js                  |                   | ✓                   |                    | ✓                    | unverified   |
| WP Engine                 |                   | ✓                   |                    | ✓                    | present      |

### https://gamerheadlines.com/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Rank Math                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Polylang                 |                   | ✓                   |                    | ✓                    | absent       |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://dirxion.com/

Small WordPress sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rank Math             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GSAP                  | 3.13.0            | 3.13.0              | 3.13.0             | 3.13.0               | present      |
| core-js               | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Twemoji               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Splide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| Bricks                |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                   |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| WP Engine             |                   | ✓                   |                    | ✓                    | present      |

### https://medgenome.com/

Small WordPress sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor                | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Yoast SEO                | 29.1              | ✓                   | 29.1               | ✓                    | present      |
| Contact Form 7           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                    | ✓                 |                     | ✓                  |                      | present      |
| jQuery                   | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate           | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js                  | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| DOMPurify                | 3.5.1             |                     | 3.5.1              |                      | present      |
| jQuery UI                | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                   | 8.4.5             | ✓                   | 8.4.5              | ✓                    | present      |
| Bootstrap                | 4.0.0             |                     | 4.0.0              |                      | present      |
| Goober                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity        | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| HubSpot Analytics        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ZoomInfo                 | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| reCAPTCHA                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Chat             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms            | ✓                 |                     | ✓                  |                      | present      |
| Astra                    |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| HubSpot WordPress plugin |                   | 11.3.85             |                    | 11.3.85              | unverified   |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit                 |                   | 1.194.0             |                    | 1.194.0              | present      |
| WP Engine                |                   | ✓                   |                    | ✓                    | present      |
| Twemoji                  |                   |                     | ✓                  | ✓                    | present      |

### https://declic.ro/

Small WordPress sites, test set.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails  | ✓                 |                     | ✓                  |                      | present      |
| WordPress      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Contact Form 7 | 6.2.6             | 6.2.6               | 6.2.6              | 6.2.6                | present      |
| jQuery         | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js        | 3.48.0            | 3.48.0              | 3.48.0             | 3.48.0               | present      |
| Waypoints      | ✓                 |                     | ✓                  |                      | present      |
| Slick          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap      | 4.1.3             | 4.1.3               | 4.1.3              | 4.1.3                | present      |
| Font Awesome   | 5.14.0            | 5.14.0              | 5.14.0             | 5.14.0               | present      |
| Cloudflare     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MySQL          |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| PHP            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |
| RSS            |                   | ✓                   |                    | ✓                    | out of scope |

### https://thesnowcloud.com/

Small WordPress sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO          | 9.2.1             |                     | 9.2.1              |                      | present      |
| jQuery             | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate     | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js            | 3.48.0            | 3.48.0              | 3.48.0             | 3.48.0               | present      |
| Font Awesome       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://agrarmonitor.de/

Small WordPress sites, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                     | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Yoast SEO                     | 28.0              | ✓                   | 28.0               | ✓                    | present      |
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
| Cloudflare                    |                   | ✓                   |                    | ✓                    | absent       |
| Contact Form 7                |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360          |                   | ✓                   |                    | ✓                    | absent       |
| Google Fonts                  |                   | ✓                   |                    | ✓                    | absent       |
| Lodash                        |                   | 1.13.8              |                    | 1.13.8               | absent       |
| Masonry                       |                   | ✓                   |                    | ✓                    | present      |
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

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WPML                 | 4.6.4             | 4.6.4               | 4.6.4              | 4.6.4                | present      |
| jQuery               | 3.6.4             | 3.6.4               | 3.6.4              | 3.6.4                | present      |
| Flickity             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Masonry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Matomo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| jQuery Migrate       |                   | ✓                   |                    | ✓                    | present      |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Normalize.css        |                   | ✓                   |                    | ✓                    | unverified   |
| PHP                  |                   | 8.5                 |                    | 8.5                  | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| Twenty Twenty-One    |                   | ✓                   |                    | ✓                    | present      |

### https://pratico-pratiques.com/

Small WordPress sites, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO            | 28.7              | ✓                   | 28.7               | ✓                    | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.39.0            | 3.39.0              | 3.39.0             | 3.39.0               | present      |
| ScrollMagic          | 2.0.8             | 2.0.8               | 2.0.8              | 2.0.8                | present      |
| Slick                | ✓                 |                     | ✓                  |                      | present      |
| Bootstrap            | 4.6.0             | 4.6.0               | 4.6.0              | 4.6.0                | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js            | 10.18.0           | 10.18.0             | 10.18.0            | 10.18.0              | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Admiral              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brevo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads           |                   | ✓                   |                    | ✓                    | out of scope |
| Bidmatic             |                   | 1.3.4               |                    | 1.3.4                | absent       |
| Contact Form 7       |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| GSAP                 |                   | ✓                   |                    | ✓                    | absent       |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |

### https://nintendo-town.fr/

Small WordPress sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js            | 3.19.1            | 3.19.1              | 3.19.1             | 3.19.1               | present      |
| vanilla-lazyload   | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pubstack           | ✓                 |                     | ✓                  |                      | present      |
| Equativ            | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics   |                   | GA4                 |                    | GA4                  | absent       |
| Google Tag Manager |                   | ✓                   |                    | ✓                    | absent       |
| ID5                |                   | ✓                   |                    | ✓                    | out of scope |
| LiteSpeed          |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed Cache    |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite            |                   | ✓                   |                    | ✓                    | out of scope |
| Smart Ad Server    |                   | ✓                   |                    | ✓                    | present      |
| Teads              |                   | ✓                   |                    | ✓                    | out of scope |
| wpBakery           |                   | ✓                   |                    | ✓                    | unverified   |

### https://saultstemarie.com/

Small WordPress sites, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO           | 29.1              | ✓                   | 29.1               | ✓                    | present      |
| Slider Revolution   | ✓                 | 6.8.2               | ✓                  | 6.8.2                | present      |
| jQuery              | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate      | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| GSAP                | 3.14.2            | 3.14.2              | 3.14.2             | 3.14.2               | present      |
| core-js             | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Modernizr           | 3.12.0            |                     | 3.12.0             |                      | present      |
| Twemoji             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics    | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel      | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pinterest Tag       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vimeo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| UserWay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |
| The Events Calendar |                   | ✓                   |                    | ✓                    | unverified   |
| Vue                 |                   | 2.7.9               |                    | 2.7.9                | present      |
| WP Engine           |                   | ✓                   |                    | ✓                    | present      |

### https://fecanbaloncesto.com/

Small WordPress sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor            | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Yoast SEO            | 29.1              | ✓                   | 29.1               | ✓                    | present      |
| WP Rocket            | 3.24.4            | 3.24.4              | 3.24.4             | 3.24.4               | present      |
| React                | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| Backbone.js          | 1.6.1             | 1.6.1               | 1.6.1              | 1.6.1                | present      |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js              | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Underscore.js        | 1.13.8            | 1.13.8              | 1.13.8             | 1.13.8               | present      |
| Mousetrap            | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI            | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Slick                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper               | 8.4.5             | ✓                   | 8.4.5              | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Apache HTTP Server   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CookieYes            | ✓                 | 3.6.0               | ✓                  | 3.6.0                | present      |
| Font Awesome         |                   | ✓                   |                    | ✓                    | present      |
| Hello Elementor      |                   | 3.5.2               |                    | 3.5.2                | present      |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| React Native for Web |                   | ✓                   |                    | ✓                    | unverified   |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |

### https://feliciadarling.com/

Small WordPress sites, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate          | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MailChimp               |                   | ✓                   |                    | ✓                    | present      |
| MailChimp for WordPress |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                   |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                     |                   | 8.3.38              |                    | 8.3.38               | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |

### https://lecrazyhorseparis.com/

Small WordPress sites, test set.

| Technology       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| vanilla-lazyload | ✓                 |                     | ✓                  |                      | present      |
| Nginx            | 1.22.1            | 1.22.1              | 1.22.1             | 1.22.1               | present      |
| Google Fonts     |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed        |                   | ✓                   |                    | ✓                    | absent       |
| LiteSpeed Cache  |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph       |                   | ✓                   |                    | ✓                    | out of scope |
| PHP              |                   | ✓                   |                    | ✓                    | out of scope |
| RSS              |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit         |                   | 1.194.0             |                    | 1.194.0              | present      |
| Swiper           |                   | ✓                   |                    | ✓                    | unverified   |

### https://saya.pk/

Shopify and WooCommerce stores, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                  | 3.6.0             | 1.12.0              | 3.6.0              | 1.12.0               | present      |
| core-js                 | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Day.js                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                  | 11.1.1            | ✓                   | 11.1.1             | ✓                    | present      |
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
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| D.Engage                |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| Handlebars              |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Masonry                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| TikTok Pixel            |                   | ✓                   |                    | ✓                    | absent       |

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
| Shop Pay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| Intelligems           | ✓                 |                     | ✓                  |                      | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rollbar               | 2.26.4            |                     | 2.26.4             |                      | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Osano                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bazaarvoice           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Weglot                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap             |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Google Tag Manager    |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Web Services   |                   |                     |                    | ✓                    | absent       |

### https://comfrt.com/

Shopify and WooCommerce stores, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Lit                  | 2.8.0             | 2.8.0               | 2.8.0              | 2.8.0                | present      |
| core-js              | 3.50.0            | 3.50.0              | 3.50.0             | 3.50.0               | present      |
| Tailwind             | 3.2.4             | ✓                   | 3.2.4              | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Snowplow             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FullStory            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Northbeam            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| mParticle            | ✓                 | 2.8                 | ✓                  | 2.8                  | present      |
| AppsFlyer            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia Insights     | ✓                 |                     | ✓                  |                      | present      |
| Datadog              | 7.19.0            | ✓                   | 7.19.0             | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TikTok Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rokt                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| tvScientific         | ✓                 |                     | ✓                  |                      | present      |
| AppLovin             | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RTB House            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Osano                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3            |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Angler AI            |                   | ✓                   |                    | ✓                    | unverified   |
| AppNexus             |                   | ✓                   |                    | ✓                    | out of scope |
| Black Crow           |                   | ✓                   |                    | ✓                    | present      |
| BlokID               |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| ID5                  |                   | ✓                   |                    | ✓                    | absent       |
| Keen-Slider          |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Recart               |                   | ✓                   |                    | ✓                    | present      |
| Wair                 |                   | ✓                   |                    | ✓                    | present      |

### https://vapestore.co.uk/

Shopify and WooCommerce stores, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Micromodal.js         | ✓                 |                     | ✓                  |                      | present      |
| Swiper                | 11.1.4            | ✓                   | 11.1.4             | ✓                    | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay              | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Cookiebot             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Cookie Control        |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Mastercard            |                   | ✓                   |                    | ✓                    | out of scope |
| Ometria               |                   | ✓                   |                    | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Seal Subscriptions    |                   | ✓                   |                    | ✓                    | present      |
| Trustpilot            |                   | ✓                   |                    | ✓                    | present      |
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
| Apple Pay             |                   | ✓                   |                    | ✓                    | absent       |
| Calendly              |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Google Pay            |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Mastercard            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag         |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Visa                  |                   | ✓                   |                    | ✓                    | out of scope |
| Microsoft Advertising |                   |                     |                    |                      | present      |
| OverlayScrollbars     |                   |                     |                    |                      | present      |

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
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| Rapid Search           |                   | ✓                   |                    | ✓                    | present      |
| SeedGrow               |                   | ✓                   |                    | ✓                    | present      |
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
| Swiper                  | 11.2.10           | ✓                   | 11.2.10            | ✓                    | present      |
| styled-components       | 5.3.9             | 5.3.9               | 5.3.9              | 5.3.9                | unverified   |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Microsoft Advertising   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads              | ✓                 |                     | ✓                  |                      | present      |
| Yahoo! JAPAN Ads        | ✓                 |                     | ✓                  |                      | present      |
| Judge.me                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Channel.io              |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| ecbeing                 |                   | ✓                   |                    | ✓                    | absent       |
| Fastly                  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| BSS Commerce            |                   |                     |                    | ✓                    | unverified   |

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
| Google Fonts           | ✓                 |                     | ✓                  |                      | present      |
| Webpack                | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | absent       |
| Microsoft Clarity      | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| VWO                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intelligems            | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Taboola                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Klaviyo Reviews        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay               |                   | ✓                   |                    | ✓                    | absent       |
| American Express       |                   | ✓                   |                    | ✓                    | out of scope |
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| Google Pay             |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| Mastercard             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag          |                   | ✓                   |                    | ✓                    | absent       |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| SeQura                 |                   | ✓                   |                    | ✓                    | present      |
| Shoplift               |                   | ✓                   |                    | ✓                    | present      |
| TikTok Pixel           |                   | ✓                   |                    | ✓                    | absent       |
| Visa                   |                   | ✓                   |                    | ✓                    | out of scope |
| WhatsApp Business Chat |                   | ✓                   |                    | ✓                    | absent       |

### https://pushd.com/

Shopify and WooCommerce stores, holdout.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Ruby on Rails               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shopify                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                      | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| GSAP                        | 3.13.0            | 3.13.0              | 3.13.0             | 3.13.0               | present      |
| core-js                     | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| web-vitals                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                       | ✓                 |                     | ✓                  |                      | present      |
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
| Pingdom RUM                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Amazon Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel              | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Pinterest Tag               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snap Pixel                  | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AppLovin                    | ✓                 |                     | ✓                  |                      | present      |
| Nextdoor Ads                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cookiebot                   | ✓                 | 1                   | ✓                  | 1                    | present      |
| Klaviyo                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3                   |                   | ✓                   |                    |                      | absent       |
| Amazon Webstore             |                   | ✓                   |                    | ✓                    | absent       |
| BigDataCloud IP Geolocation |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality          |                   | ✓                   |                    | ✓                    | out of scope |
| Cookie Control              |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360        |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                      |                   | ✓                   |                    | ✓                    | out of scope |
| Impact                      |                   | ✓                   |                    | ✓                    | present      |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| Phusion Passenger           |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                         |                   | ✓                   |                    | ✓                    | out of scope |
| Ruby                        |                   | ✓                   |                    | ✓                    | out of scope |
| Tatari                      |                   | ✓                   |                    | ✓                    | present      |
| Wootric                     |                   | ✓                   |                    | ✓                    | absent       |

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
| Swiper              | 11.2.10           | ✓                   | 11.2.10            | ✓                    | present      |
| Owl Carousel        | ✓                 |                     | ✓                  |                      | present      |
| Tailwind            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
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
| Microsoft Clarity   | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| VWO                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Statsig             | ✓                 | 3.14.1              | ✓                  | 3.14.1               | present      |
| Sentry              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel      | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Ketch               | 2.12              | ✓                   | 2.12               | ✓                    | present      |
| Greenhouse          | ✓                 |                     | ✓                  |                      | present      |
| Bazaarvoice         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Afterpay            |                   | ✓                   |                    | ✓                    | absent       |
| Alpine.js           |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Pay          |                   | ✓                   |                    | ✓                    | absent       |
| Amazon S3           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | absent       |
| Bunny CDN           |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality  |                   | ✓                   |                    | ✓                    | out of scope |
| Extend              |                   | 1                   |                    | 1                    | present      |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI            |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| React               |                   | ✓                   |                    | ✓                    | unverified   |
| Riskified           |                   | ✓                   |                    | ✓                    | present      |
| Shoplift            |                   | ✓                   |                    | ✓                    | present      |
| Talkable            |                   | 5.3.1               |                    | 5.3.1                | present      |
| UpSellit            |                   | ✓                   |                    | ✓                    | present      |

### https://therabody.eu/

Shopify and WooCommerce stores, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery               | 3.6.4             | 3.6.4               | 3.6.4              | 3.6.4                | present      |
| core-js              | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Slick                | ✓                 |                     | ✓                  |                      | present      |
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
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yotpo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| UserWay              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Webstore      |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality   |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Riskified            |                   | ✓                   |                    | ✓                    | present      |

### https://hinatalife.com/

Shopify and WooCommerce stores, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                   | ✓                 |                     | ✓                  |                      | present      |
| core-js                 | 3.10.1            | 3.10.1              | 3.37.0             | 3.37.0               | present      |
| Day.js                  | ✓                 |                     | ✓                  |                      | present      |
| Micromodal.js           | ✓                 |                     | ✓                  |                      | present      |
| Swiper                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Splide                  | ✓                 |                     | ✓                  |                      | present      |
| styled-components       | 5.3.9             | 5.3.9               | 5.3.9              | 5.3.9                | unverified   |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare              | ✓                 |                     | ✓                  |                      | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity       | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Sentry                  | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Plyr                    | 3.6.7             | ✓                   | 3.6.7              | ✓                    | present      |
| Amazon S3               |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Channel.io              |                   | ✓                   |                    | ✓                    | present      |
| jQuery                  |                   | 3.1.0               |                    | 3.1.0                | present      |
| Masonry                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| TikTok Pixel            |                   | ✓                   |                    | ✓                    | absent       |
| U-KOMI                  |                   | ✓                   |                    | ✓                    | present      |

### https://vee-collective.com/

Shopify and WooCommerce stores, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Shopify            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vue                | 3.2.37            | ✓                   | 3.2.37             | ✓                    | present      |
| Preact             | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js            | 3.37.0            | 3.37.0              | 3.37.0             | 3.37.0               | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| js-xss             | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | 11.2.10           | ✓                   | 11.2.10            | ✓                    | present      |
| Tailwind           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober             | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts       | ✓                 |                     | ✓                  |                      | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PayPal             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Venmo              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Shop Pay           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apple Pay          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elevar             | ✓                 |                     | ✓                  |                      | present      |
| ShopMy             | ✓                 |                     | ✓                  |                      | present      |
| Gorgias            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| libphonenumber     |                   | ✓                   |                    | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Tangiblee          |                   | ✓                   |                    | ✓                    | present      |
| Varify             |                   | ✓                   |                    | ✓                    | present      |
| Hotjar             |                   |                     | ✓                  |                      | present      |
| Facebook Pixel     |                   |                     | 2.9.451            |                      | present      |
| Google Ads         |                   |                     | ✓                  |                      | present      |
| Pinterest Tag      |                   |                     |                    | ✓                    | absent       |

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
| Google Hosted Libraries | ✓                 |                     | ✓                  | ✓                    | present      |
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
| Forter                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Klaviyo Reviews         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Okendo                  | ✓                 |                     | ✓                  |                      | present      |
| Klaviyo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| accessiBe               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Azure Edge Network      |                   | ✓                   |                    | ✓                    | absent       |
| Backbone.js             |                   | ✓                   |                    | ✓                    | unverified   |
| Cart Functionality      |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome            |                   | ✓                   |                    | ✓                    | absent       |
| Foursixty               |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| NoFraud                 |                   | ✓                   |                    | ✓                    | present      |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Pinterest Tag           |                   | ✓                   |                    | ✓                    | absent       |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| Svelte                  |                   | ✓                   |                    | ✓                    | unverified   |
| Swym Wishlist Plus      |                   | ✓                   |                    | ✓                    | unverified   |
| Tapcart                 |                   | ✓                   |                    | ✓                    | present      |
| Trustpilot              |                   | ✓                   |                    | ✓                    | present      |
| Underscore.js           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services     |                   |                     |                    | ✓                    | absent       |
| jQuery                  |                   |                     |                    | 1.9.1                | present      |

### https://eufylife.com/

Shopify and WooCommerce stores, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 14.2.35           | 14.2.35             | 14.2.35            | 14.2.35              | present      |
| Shopify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GSAP                  | 3.13.0            | ✓                   | 3.13.0             | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Lodash                | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Day.js                | ✓                 |                     | ✓                  |                      | present      |
| Zod                   | ✓                 |                     | ✓                  |                      | present      |
| JSON3                 | ✓                 |                     | ✓                  |                      | present      |
| IMask                 | ✓                 |                     | ✓                  |                      | present      |
| Mousetrap             | ✓                 |                     | ✓                  |                      | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            | ✓                   | 3.4.19             | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Netlify               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google   | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | absent       |
| Microsoft Clarity     | 0.8.78            |                     | 0.8.82-beta        |                      | present      |
| Hotjar                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| mParticle             | ✓                 | 2.8                 | ✓                  | 2.8                  | present      |
| VWO                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Statsig               | ✓                 | 3.14.1              | ✓                  | 3.14.1               | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Criteo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rokt                  | ✓                 |                     | ✓                  |                      | present      |
| RTB House             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Connexity             | ✓                 |                     | ✓                  |                      | present      |
| Firework              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Judge.me              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AddShoppers           |                   | ✓                   |                    |                      | present      |
| Affirm                |                   | ✓                   |                    | ✓                    | present      |
| Amazon Ads            |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Webstore       |                   | ✓                   |                    | ✓                    | absent       |
| AppNexus              |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality    |                   | ✓                   |                    | ✓                    | out of scope |
| Emarsys               |                   | ✓                   |                    | ✓                    | present      |
| Everflow              |                   | ✓                   |                    | ✓                    | present      |
| ID5                   |                   | ✓                   |                    | ✓                    | absent       |
| Impact                |                   | ✓                   |                    | ✓                    | present      |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |
| ResolvePay            |                   | ✓                   |                    |                      | absent       |
| Seel                  |                   | ✓                   |                    |                      | present      |
| Sensors Data          |                   | ✓                   |                    | ✓                    | present      |
| Smarter Click         |                   | ✓                   |                    | ✓                    | unverified   |
| Taboola               |                   | ✓                   |                    | ✓                    | absent       |
| Trident AB            |                   | ✓                   |                    | ✓                    | unverified   |

### https://sistemas24h.com/

Shopify and WooCommerce stores, holdout.

| Technology                       | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WooCommerce                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                            | ✓                 |                     | ✓                  |                      | unverified   |
| jQuery                           | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| core-js                          | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| js-cookie                        | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                        | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| PhotoSwipe                       | 4.1.3             | ✓                   | 4.1.3              | ✓                    | present      |
| Flickity                         | 2.2.1             | ✓                   | 2.2.1              | ✓                    | present      |
| Tailwind                         | 4.3.3             |                     | 4.3.3              |                      | present      |
| Font Awesome                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                     | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare Web Analytics         | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                   | 2.0               | ✓                   | 2.9.451            | ✓                    | present      |
| Complianz                        | 7.5.9             | 7.5.9               | 7.5.9              | 7.5.9                | present      |
| DHL                              |                   | ✓                   |                    | ✓                    | out of scope |
| FiboSearch                       |                   | ✓                   |                    | ✓                    | absent       |
| FlyingPress                      |                   | ✓                   |                    | ✓                    | absent       |
| GLS                              |                   | ✓                   |                    | ✓                    | out of scope |
| Google Tag Manager for WordPress |                   | ✓                   |                    | ✓                    | unverified   |
| HTTP/3                           |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                       |                   | ✓                   |                    | ✓                    | out of scope |
| Oxygen                           |                   | ✓                   |                    | ✓                    | present      |
| PayPal                           |                   | ✓                   |                    | ✓                    | absent       |
| PHP                              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                   |                   | ✓                   |                    | ✓                    | out of scope |
| Tipsa                            |                   | ✓                   |                    | ✓                    | out of scope |
| Microsoft Clarity                |                   |                     | 0.8.82-beta        |                      | present      |
| Google Ads                       |                   |                     | ✓                  |                      | present      |
| OpenAI Ads                       |                   |                     | ✓                  |                      | present      |

### https://ridgewaysprayers.co.uk/

Shopify and WooCommerce stores, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WooCommerce            | ✓                 | 11.3.2              | ✓                  | 11.3.2               | present      |
| Divi                   | ✓                 | 4.27.9              | ✓                  | 4.27.9               | present      |
| jQuery                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate         | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                | 3.36.1            | 3.36.1              | 3.36.1             | 3.36.1               | present      |
| Slick                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PhotoSwipe             | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome           | 6.5.2             |                     | 6.5.2              |                      | present      |
| Google Fonts           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Apache HTTP Server     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 |                     | ✓                  |                      | absent       |
| CookieYes              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cart Functionality     |                   | ✓                   |                    | ✓                    | out of scope |
| FiboSearch             |                   | ✓                   |                    | ✓                    | absent       |
| Google Ads             |                   | ✓                   | ✓                  | ✓                    | present      |
| Google for WooCommerce |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                  |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                    |                   | 8.3.38              |                    | 8.3.38               | out of scope |
| prettyPhoto            |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                    |                   | ✓                   |                    | ✓                    | out of scope |
| StackPath              |                   | ✓                   |                    | ✓                    | absent       |
| Google Tag Manager     |                   |                     | ✓                  | ✓                    | absent       |

### https://niotekint.com/

Shopify and WooCommerce stores, holdout.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress         | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| WooCommerce       | ✓                 | 11.4.1              | ✓                  | 11.4.1               | present      |
| Rank Math         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery            | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate    | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| js-cookie         | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Hostinger         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Matomo            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brevo             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Blocksy           |                   | 2.1.66              |                    | 2.1.66               | present      |
| Blocksy Companion |                   | 2.1.66              |                    | 2.1.66               | unverified   |
| Gutenberg         |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3            |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| PHP               |                   | 8.2.37              |                    | 8.2.37               | out of scope |
| Priority Hints    |                   | ✓                   |                    | ✓                    | out of scope |
| RSS               |                   | ✓                   |                    | ✓                    | out of scope |
| Stackable         |                   | 3.20.5              |                    | 3.20.5               | present      |

### https://personalelectrictransport.co.uk/

Shopify and WooCommerce stores, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rank Math                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                    | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| jQuery                   | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate           | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| js-cookie                | ✓                 |                     | ✓                  |                      | present      |
| Mousetrap                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                | 1.12.1            | 1.12.1              | 1.12.1             | 1.12.1               | present      |
| Bootstrap                | 3.2.0             |                     | 3.2.0              |                      | present      |
| UIkit                    | 3.2.3             | ✓                   | 3.2.3              | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bunny CDN                | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics         | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager       | ✓                 |                     | ✓                  | ✓                    | present      |
| Typesense                | ✓                 |                     | ✓                  |                      | present      |
| Trustpilot               | ✓                 |                     | ✓                  |                      | present      |
| Cart Functionality       |                   | ✓                   |                    | ✓                    | out of scope |
| Contact Form 7           |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| Skrollr                  |                   | 0.6.26              |                    | 0.6.26               | present      |
| WooCommerce              |                   | ✓                   |                    | ✓                    | present      |
| core-js                  |                   |                     | 3.32.2             | 3.32.2               | present      |
| Microsoft Clarity        |                   |                     | 0.8.78             |                      | present      |
| Facebook Pixel           |                   |                     | 2.9.451            | ✓                    | present      |
| Chatwoot                 |                   |                     | ✓                  |                      | present      |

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
| Underscore.js            | 1.13.3            | 1.13.3              | 1.13.3             | 1.13.3               | present      |
| js-cookie                | ✓                 |                     | ✓                  |                      | present      |
| Waypoints                | ✓                 |                     | ✓                  |                      | present      |
| sprintf.js               | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                | 1.13.1            | 1.13.1              | 1.13.1             | 1.13.1               | present      |
| Swiper                   | 5.3.6             | ✓                   | 5.3.6              | ✓                    | present      |
| FancyBox                 | 3.5.2             | 3.5.2               | 3.5.2              | 3.5.2                | present      |
| Owl Carousel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Isotope                  | 3.0.2             | ✓                   | 3.0.2              | ✓                    | present      |
| Bootstrap                | ✓                 | 3.3.6               | ✓                  | 3.3.6                | present      |
| Animate.css              | 3.5.1             |                     | 3.5.1              |                      | present      |
| Font Awesome             | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Maps              | 3.67.5c           | ✓                   | 3.67.5c            | ✓                    | present      |
| reCAPTCHA                | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Joinchat                 |                   | ✓                   |                    | ✓                    | present      |
| Masonry                  |                   | ✓                   |                    | ✓                    | present      |
| MySQL                    |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| WhatsApp Business Chat   |                   | ✓                   |                    | ✓                    | absent       |

### https://wasistwas.de/

Shopify and WooCommerce stores, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| WooCommerce        | ✓                 | 11.3.2              | ✓                  | 11.3.2               | present      |
| Elementor          | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Rank Math          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vue                | 3.5.42            | 2.6.11              | 3.5.42             | 2.6.11               | present      |
| jQuery             | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate     | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js            | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Underscore.js      | 1.13.8            | 1.13.8              | 1.13.8             | 1.13.8               | present      |
| js-cookie          | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI          | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Slick              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PhotoSwipe         | 4.1.3             | ✓                   | 4.1.3              | ✓                    | present      |
| Font Awesome       | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Apache HTTP Server | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Borlabs Cookie     |                   | ✓                   |                    | ✓                    | present      |
| Kadence WP Kadence |                   | 1.6.0.2             |                    | 1.6.0.2              | unverified   |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Google Fonts       |                   |                     | ✓                  |                      | present      |
| Google Analytics   |                   |                     | ✓                  |                      | absent       |
| Matomo             |                   |                     | ✓                  | ✓                    | present      |
| Lucky Orange       |                   |                     | ✓                  |                      | present      |
| Piwik PRO          |                   |                     | ✓                  |                      | present      |
| Google Tag Manager |                   |                     | ✓                  | ✓                    | absent       |
| Facebook Pixel     |                   |                     | 2.9.451            | ✓                    | present      |
| Google Ads         |                   |                     | ✓                  |                      | present      |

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
| Boomerang            | 1.720.0           | ✓                   | 1.720.0            | ✓                    | present      |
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
| Vercel Speed Insights    | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense           | ✓                 |                     | ✓                  |                      | present      |
| TrustArc                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ahrefs Web Analytics     |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| Rive                     |                   |                     |                    |                      | present      |

### https://paycomonline.net/

B2B software marketing sites, test set.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                 | 3.7.0             | 3.7.0               | 3.7.0              | 3.7.0                | present      |
| core-js                | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Slick                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap              | 4.3.1             | 4.3.1               | 4.3.1              | 4.3.1                | present      |
| Animate.css            | 4.1.1             | ✓                   | 4.1.1              | ✓                    | present      |
| Font Awesome           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Marketo                | ✓                 | 165                 | ✓                  | 165                  | present      |
| ZoomInfo               | ✓                 |                     | ✓                  |                      | present      |
| Salesloft              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia Insights       | 2.15.0            |                     | 2.15.0             |                      | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| X Pixel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| G2                     | ✓                 |                     | ✓                  |                      | present      |
| The Trade Desk         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vidyard                | ✓                 |                     | ✓                  |                      | present      |
| OneTrust               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai                 |                   | ✓                   |                    | ✓                    | absent       |
| Akamai Connected Cloud |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                    |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript               |                   | ✓                   |                    | ✓                    | absent       |
| Python                 |                   | ✓                   |                    | ✓                    | out of scope |
| Algolia                |                   |                     |                    |                      | present      |
| VideoAmp               |                   |                     |                    |                      | present      |
| Podscribe              |                   |                     |                    |                      | present      |

### https://plesk.com/

B2B software marketing sites, holdout.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Elementor              | 4.4.1             | 4.4.1               | 4.4.1              | 4.4.1                | present      |
| jQuery                 | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate         | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| LazySizes              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Underscore.js          | 1.13.8            | 1.13.8              | 1.13.8             | 1.13.8               | present      |
| Anime.js               | 2.2.0             | 2.2.0               | 2.2.0              | 2.2.0                | present      |
| Flatpickr              | ✓                 |                     | ✓                  |                      | present      |
| loadCSS                | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI              | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Font Awesome           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiteSpeed              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity      | 0.8.78            |                     | 0.8.82-beta        |                      | present      |
| Hotjar                 | ✓                 |                     | ✓                  |                      | present      |
| VWO                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel         | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag   | ✓                 |                     | ✓                  |                      | present      |
| Microsoft Advertising  | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| FirstPromoter          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PartnerStack           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Usercentrics           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| EqualWeb               | 5.1.13            | ✓                   | 5.1.13             | ✓                    | present      |
| AdRoll CMP System      |                   | ✓                   |                    | ✓                    | present      |
| Ahrefs Web Analytics   |                   | ✓                   |                    | ✓                    | absent       |
| Blocksy                |                   | ✓                   |                    |                      | present      |
| Crocoblock JetElements |                   | ✓                   |                    | ✓                    | unverified   |
| GSAP                   |                   | 2.0.2               |                    | 2.0.2                | absent       |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| JetTabs                |                   | ✓                   |                    | ✓                    | present      |
| MySQL                  |                   | ✓                   |                    | ✓                    | out of scope |
| Nagich                 |                   | 5.1.13              |                    | 5.1.13               | unverified   |
| NitroPack              |                   | ✓                   |                    | ✓                    | present      |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                    |                   | 8.3.38              |                    | 8.3.38               | out of scope |
| Plesk                  |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                    |                   | ✓                   |                    | ✓                    | out of scope |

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
| Vercel                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics                           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Amplitude                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo                                    | ✓                 | 165                 | ✓                  | 165                  | present      |
| 6sense                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Analytics                            | ✓                 |                     | ✓                  |                      | present      |
| Bizible                                    | ✓                 |                     | ✓                  |                      | present      |
| SpeedCurve                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager                         | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                                 | ✓                 |                     | ✓                  |                      | present      |
| Tealium                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| The Trade Desk                             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| TrustArc                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Experience Platform Identity Service |                   | ✓                   |                    | ✓                    | present      |
| Akamai                                     |                   | ✓                   |                    | ✓                    | absent       |
| Akamai Connected Cloud                     |                   | ✓                   |                    | ✓                    | absent       |
| Ceros                                      |                   | ✓                   |                    | ✓                    | present      |
| Coveo                                      |                   | ✓                   |                    | ✓                    | present      |
| Dreamdata                                  |                   | ✓                   |                    | ✓                    | absent       |
| F5 Distributed Cloud Services              |                   | ✓                   |                    | ✓                    | present      |
| ID5                                        |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                                   |                   | ✓                   |                    | ✓                    | absent       |
| Python                                     |                   | ✓                   |                    | ✓                    | out of scope |
| Sanity                                     |                   | ✓                   |                    | ✓                    | absent       |

### https://esri.com/

B2B software marketing sites, test set.

| Technology                                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Adobe Experience Manager                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                                      | ✓                 |                     | ✓                  |                      | present      |
| Preact                                     | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                                     | 1.12.4-aem        | 1.12.4              | 1.12.4-aem         | 1.12.4               | present      |
| core-js                                    | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Hammer.js                                  | 2.0.7             | 2.0.7               | 2.0.7              | 2.0.7                | present      |
| Monotype Fonts                             | ✓                 |                     | ✓                  |                      | present      |
| Mouseflow                                  | 19.24             | ✓                   | 19.24              | ✓                    | present      |
| Marketo                                    | ✓                 | 165                 | ✓                  | 165                  | present      |
| Pardot                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Demandbase                                 | ✓                 | 11.10.1             | ✓                  | 11.10.1              | present      |
| ZoomInfo                                   | ✓                 |                     | ✓                  |                      | present      |
| Adobe Analytics                            | 2.27.0            | ✓                   | 2.27.0             | ✓                    | present      |
| Dynatrace                                  | ✓                 |                     | ✓                  |                      | present      |
| Rollbar                                    | ✓                 |                     | ✓                  |                      | present      |
| AEM Operational Telemetry                  | ✓                 |                     | ✓                  |                      | present      |
| Adobe Launch                               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                             | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                                     | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| Kaltura                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Client Data Layer                    |                   | 2.0.2               |                    | 2.0.2                | unverified   |
| Adobe Experience Platform Identity Service |                   | ✓                   |                    | ✓                    | present      |
| AdRoll CMP System                          |                   | ✓                   |                    | ✓                    | absent       |
| ArcGIS API for JavaScript                  |                   | ✓                   |                    | ✓                    | unverified   |
| Fastly                                     |                   | ✓                   |                    |                      | present      |
| Fathom                                     |                   | ✓                   |                    | ✓                    | present      |
| Instant.page                               |                   | ✓                   |                    | ✓                    | present      |
| Java                                       |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                             |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript                                   |                   | ✓                   |                    | ✓                    | absent       |
| Python                                     |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow                                 |                   | ✓                   |                    | ✓                    | absent       |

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

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Contentful            | ✓                 |                     |                    |                      | present      |
| React                 | ✓                 |                     | ✓                  |                      | unverified   |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Popper                | ✓                 |                     | ✓                  |                      | present      |
| web-vitals            | 5.0.1             | 5.0.1               | 5.0.1              | 5.0.1                | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| unpkg                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sign in with Google   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| FullStory             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Segment               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Demandbase            | ✓                 | 11.10.1             | ✓                  | 11.10.1              | present      |
| Siteimprove Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Oracle Eloqua         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| BrightEdge            | ✓                 |                     | ✓                  |                      | present      |
| Optimizely            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang             | 1.766.0           | ✓                   | 1.766.0            | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Pinterest Tag         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  | ✓                 | ✓                   | ✓                  |                      | present      |
| Spotify Pixel         | ✓                 |                     | ✓                  |                      | present      |
| Yahoo Ads             | ✓                 |                     | ✓                  |                      | present      |
| Podscribe             | ✓                 |                     | ✓                  |                      | present      |
| Bombora               | ✓                 |                     | ✓                  |                      | present      |
| reCAPTCHA             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LivePerson            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Navattic              | ✓                 |                     | ✓                  |                      | present      |
| Qualtrics             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai Bot Manager    |                   | ✓                   |                    | ✓                    | present      |
| Akamai mPulse         |                   | ✓                   |                    | ✓                    | unverified   |
| Amazon Webstore       |                   | ✓                   |                    | ✓                    | absent       |
| BugSnag               |                   | ✓                   |                    | ✓                    | present      |
| Nativo                |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Podsights             |                   | ✓                   |                    | ✓                    | absent       |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Amazon Web Services   |                   |                     |                    | ✓                    | absent       |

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
| Surge              |                   | ✓                   |                    | ✓                    | absent       |

### https://infura.io/

B2B software marketing sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Contentful            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                   | 2.8.0             | 2.8.0               | 2.8.0              | 2.8.0                | present      |
| Instant.page          | 5.1.0             | ✓                   | 5.1.0              | ✓                    | present      |
| Headless UI           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            | ✓                   | 3.4.19             | ✓                    | present      |
| Goober                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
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
| Emotion               |                   | ✓                   |                    | ✓                    | unverified   |
| HubSpot Cookie Banner |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                   |                   | ✓                   |                    | ✓                    | out of scope |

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
| Amazon Web Services        | ✓                 |                     | ✓                  | ✓                    | present      |
| Amazon S3                  | ✓                 |                     | ✓                  | ✓                    | present      |
| Akamai                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Stripe                     | ✓                 | 3                   | ✓                  | 3                    | present      |
| Contentsquare              | ✓                 |                     | ✓                  | ✓                    | present      |
| Adobe Target               | ✓                 |                     | ✓                  |                      | present      |
| LaunchDarkly               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| New Relic                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai Bot Manager         |                   | ✓                   |                    | ✓                    | present      |
| Highlight.js               |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| Schema App                 |                   | ✓                   |                    | ✓                    | present      |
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
| Adalyser                   |                   |                     |                    | ✓                    | present      |
| Amazon Webstore            |                   |                     |                    | ✓                    | absent       |
| ConvertFlow                |                   |                     |                    | ✓                    | present      |

### https://onesignal.com/

B2B software marketing sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact                   | ✓                 |                     | ✓                  |                      | unverified   |
| Lit                      | 3.1.2             | 2.1.2               | 3.1.2              | 2.1.2                | present      |
| jQuery                   | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                  | 3.47.0            |                     | 3.32.2             |                      | present      |
| Popper                   | ✓                 | 1.14.7              | ✓                  | 1.14.7               | present      |
| Swiper                   | 8.4.7             | ✓                   | 8.4.7              | ✓                    | present      |
| Bootstrap                | 4.6.2             | 4.6.2               | 4.6.2              | 4.6.2                | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| cdnjs                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| PostHog                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity        | 0.8.78            |                     | 0.8.78             |                      | present      |
| Marketo                  | ✓                 |                     | ✓                  |                      | present      |
| Leadfeeder               | ✓                 |                     | ✓                  |                      | present      |
| Bizible                  | ✓                 |                     | ✓                  |                      | present      |
| Maze                     | ✓                 |                     | ✓                  |                      | present      |
| HockeyStack              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                   | ✓                 | 9.6.1               | ✓                  | 9.6.1                | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel           | 2.9.451           |                     | 2.9.451            |                      | present      |
| LinkedIn Insight Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising    | ✓                 |                     | ✓                  |                      | present      |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| G2                       | ✓                 |                     | ✓                  |                      | present      |
| OpenAI Ads               | ✓                 |                     | ✓                  |                      | present      |
| Quora Pixel              | ✓                 |                     | ✓                  |                      | present      |
| Wistia                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ClickCease               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intercom                 | ✓                 |                     | ✓                  |                      | present      |
| Navattic                 | ✓                 |                     | ✓                  |                      | present      |
| OneSignal                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services      |                   | ✓                   |                    | ✓                    | present      |
| Cloudflare Rocket Loader |                   | ✓                   |                    | ✓                    | present      |
| Craft CMS                |                   | ✓                   |                    | ✓                    | unverified   |
| Campaign Manager 360     |                   | ✓                   |                    |                      | absent       |
| Dreamdata                |                   | ✓                   |                    | ✓                    | absent       |
| Highlight.js             |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| ipdata                   |                   | ✓                   |                    | ✓                    | present      |
| Lottie                   |                   | ✓                   |                    | ✓                    | present      |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                      |                   | ✓                   |                    | ✓                    | out of scope |
| SEOmatic                 |                   | ✓                   |                    | ✓                    | unverified   |
| Yii                      |                   | ✓                   |                    | ✓                    | unverified   |

### https://ladesk.com/

B2B software marketing sites, holdout.

| Technology             | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ---------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Hugo                   | 0.161.1           | 0.161.1             | 0.161.1            | 0.161.1              | present      |
| core-js                | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Splide                 | ✓                 |                     | ✓                  |                      | present      |
| Tailwind               | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Amazon Web Services    | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Amazon S3              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics       | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity      | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Snowplow               | 3.24.3            |                     | 3.24.3             |                      | present      |
| Google Tag Manager     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Facebook Pixel         | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads             | ✓                 |                     | ✓                  |                      | present      |
| Capterra               | ✓                 |                     | ✓                  |                      | present      |
| OpenAI Ads             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360   |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                 |                   | ✓                   |                    | ✓                    | out of scope |
| LiveAgent              |                   | ✓                   |                    | ✓                    | present      |
| Open Graph             |                   | ✓                   |                    | ✓                    | out of scope |
| Post Affiliate Pro     |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints         |                   | ✓                   |                    | ✓                    | out of scope |
| WhatsApp Business Chat |                   | ✓                   |                    | ✓                    | present      |

### https://cloudinary.com/

B2B software marketing sites, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress Multisite  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO            | 28.3              | ✓                   | 28.3               | ✓                    | present      |
| jQuery               | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| GSAP                 | 3.12.5            | 3.12.5              | 3.12.5             | 3.12.5               | present      |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Swiper               | 11.0.6            | ✓                   | 11.0.6             | ✓                    | present      |
| Owl Carousel         | 2.3.4             | ✓                   | 2.3.4              | ✓                    | present      |
| Bootstrap            | 3.3.7             | 3.3.7               | 3.3.7              | 3.3.7                | present      |
| Font Awesome         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudinary           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Convert              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| LinkedIn Insight Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll               | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts          |                   | ✓                   |                    | ✓                    | unverified   |
| AdRoll CMP System    |                   | ✓                   |                    | ✓                    | absent       |
| Algolia              |                   | 4.26.0              |                    | 4.26.0               | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Lever                |                   | ✓                   |                    | ✓                    | unverified   |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Signals              |                   | ✓                   |                    | ✓                    | present      |
| unpkg                |                   | ✓                   |                    | ✓                    | unverified   |
| Video.js             |                   | ✓                   |                    | ✓                    | unverified   |
| Webpack              |                   |                     | ✓                  |                      | present      |
| Marketo              |                   |                     | ✓                  |                      | present      |
| CaliberMind          |                   |                     | ✓                  |                      | present      |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| OpenAI Ads           |                   |                     | ✓                  |                      | present      |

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
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| accessiBe             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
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
| Netlify                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                   | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity          | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| Clay                       | ✓                 |                     | ✓                  |                      | present      |
| VWO                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Salesforce Personalization | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel             | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                 | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo! JAPAN Ads           | ✓                 |                     | ✓                  |                      | present      |
| OneTrust                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| daisyUI                    |                   | ✓                   |                    | ✓                    | unverified   |
| Campaign Manager 360       |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                        |                   | ✓                   |                    | ✓                    | out of scope |
| Salesforce                 |                   | ✓                   |                    | ✓                    | present      |
| Salesforce Data 360        |                   | ✓                   |                    | ✓                    | unverified   |
| Algolia Insights           |                   |                     | ✓                  |                      | present      |
| Algolia                    |                   |                     |                    | ✓                    | absent       |

### https://foursquare.com/

B2B software marketing sites, holdout.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress           | 6.9.12            | 6.9.12              | 6.9.12             | 6.9.12               | present      |
| WordPress Multisite | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React               | ✓                 |                     | ✓                  |                      | present      |
| jQuery              | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| GSAP                | 3.11.0            | 3.11.0              | 3.11.0             | 3.11.0               | present      |
| Lottie              | ✓                 | 5.9.6               | ✓                  | 5.9.6                | present      |
| Slick               | ✓                 |                     | ✓                  |                      | present      |
| Select2             | 4.1.0             | ✓                   | 4.1.0              | ✓                    | present      |
| WordPress VIP       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Fastly              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Analytics   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Parse.ly            | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms       | ✓                 |                     | ✓                  |                      | present      |
| LeanData            |                   | ✓                   |                    | ✓                    | present      |
| MySQL               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |
| scrollreveal        |                   | ✓                   |                    | ✓                    | present      |
| Varnish             |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://algolianet.com/

B2B software marketing sites, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact                | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| core-js               | 2.6.10            | 2.6.10              | 2.6.10             | 2.6.10               | present      |
| Prism                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify             | 3.4.12            |                     | 3.4.12             |                      | present      |
| Marked                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Splide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.17            | ✓                   | 3.4.17             | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| Amplitude             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marketo               | ✓                 | 165                 | ✓                  | 165                  | present      |
| Segment               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Demandbase            | ✓                 | 11.10.1             | ✓                  | 11.10.1              | present      |
| ZoomInfo              | ✓                 |                     | ✓                  |                      | present      |
| Algolia Insights      | 2.17.3            |                     | 2.17.3             |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| G2                    | ✓                 |                     | ✓                  |                      | present      |
| The Trade Desk        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll                | ✓                 | 2.0                 | ✓                  | 2.0                  | present      |
| Innovid               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Qualified             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OptinMonster          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Weglot                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AdRoll CMP System     |                   | ✓                   |                    | ✓                    | absent       |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome          |                   | ✓                   |                    | ✓                    | absent       |
| Frontify              |                   | ✓                   |                    | ✓                    | unverified   |
| ipify                 |                   | ✓                   |                    | ✓                    | present      |
| Jahia DX              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| PyScript              |                   | ✓                   |                    | ✓                    | absent       |
| Python                |                   | ✓                   |                    | ✓                    | out of scope |
| Social Snowball       |                   | ✓                   |                    | ✓                    | unverified   |

### https://zoominfo.com/

B2B software marketing sites, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 16.3.8            | 16.3.8              | 16.3.8             | 16.3.8               | present      |
| Contentful            | ✓                 |                     |                    |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RxJS                  | ✓                 |                     | ✓                  |                      | present      |
| DOMPurify             | 3.4.3             |                     | 3.4.3              |                      | present      |
| Radix UI              | ✓                 |                     | ✓                  |                      | present      |
| Tailwind              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Dreamdata             | ✓                 |                     |                    | ✓                    | present      |
| LaunchDarkly          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog               | 7.2.0             | ✓                   | 7.2.0              | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Navattic              | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            |                   | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Segment               |                   | ✓                   |                    | ✓                    | absent       |
| The Trade Desk        |                   | ✓                   | ✓                  | ✓                    | present      |
| core-js               |                   |                     | 3.32.2             | 3.32.2               | present      |
| Microsoft Clarity     |                   |                     | 0.8.78             | 0.8.78               | present      |
| Mixpanel              |                   |                     | ✓                  |                      | present      |
| Marketo               |                   |                     | ✓                  | 165                  | present      |
| Quantcast             |                   |                     | ✓                  | ✓                    | present      |
| ZoomInfo              |                   |                     | ✓                  | ✓                    | present      |
| Bizible               |                   |                     | ✓                  |                      | present      |
| Facebook Pixel        |                   |                     | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          |                   |                     | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag  |                   |                     | ✓                  | ✓                    | present      |
| Google Ads            |                   |                     | ✓                  |                      | present      |
| Snap Pixel            |                   |                     | ✓                  |                      | present      |
| Reddit Pixel          |                   |                     | ✓                  | ✓                    | present      |
| OpenAI Ads            |                   |                     | ✓                  | ✓                    | present      |
| StackAdapt            |                   |                     | ✓                  | ✓                    | present      |
| Quora Pixel           |                   |                     | ✓                  | ✓                    | present      |
| Clickagy              |                   |                     | ✓                  |                      | present      |
| ipify                 |                   |                     |                    | ✓                    | present      |
| Outbrain              |                   |                     |                    | ✓                    | present      |
| PyScript              |                   |                     |                    | ✓                    | absent       |
| Python                |                   |                     |                    | ✓                    | out of scope |
| Shopify               |                   |                     |                    | ✓                    | absent       |

### https://arcpublishing.com/

B2B software marketing sites, holdout.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Arc XP              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React               | 19.2.3            | 19.2.3              | 19.2.3             | 19.2.3               | present      |
| core-js             | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Zod                 | ✓                 |                     | ✓                  |                      | present      |
| hls.js              | 0.14.17           |                     | 0.14.17            |                      | present      |
| Google Fonts        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Akamai              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenResty           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics    | ✓                 | UA                  | ✓                  | UA                   | present      |
| Akamai mPulse       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang           | 1.720.0           | ✓                   | 1.720.0            | ✓                    | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nativo              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Queryly             | ✓                 | 4                   | ✓                  | 4                    | present      |
| OneTrust            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Forms       | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services |                   | ✓                   |                    | ✓                    | present      |
| HubSpot Analytics   |                   | ✓                   |                    | ✓                    | absent       |
| Nginx               |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |

### https://smartadserver.com/

B2B software marketing sites, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow            | ✓                 | 1.6.0               | ✓                  | 1.6.0                | present      |
| jQuery             | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| Swiper             | 8.4.7             | ✓                   | 8.4.7              | ✓                    | present      |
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
| Lottie               | ✓                 | 5.12.2              | ✓                  | 5.12.2               | present      |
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
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish              |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://elle.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.5            | 16.4.5              | 16.4.5             | 16.4.5               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| RxJS                 | ✓                 |                     | ✓                  |                      | present      |
| Tailwind             | 4.2.1             | ✓                   | 4.2.1              | ✓                    | present      |
| Emotion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rspack               | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Amplitude            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optimizely           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SpeedCurve           | ✓                 | 4.5.3               | ✓                  | 4.5.3                | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js            | 11.41.0           | 11.41.0             | 11.41.0            | 11.41.0              | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ensighten            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp             | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough         | ✓                 |                     | ✓                  |                      | present      |
| Skimlinks            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame               | ✓                 |                     | ✓                  |                      | present      |
| Brandmetrics         | ✓                 |                     | ✓                  |                      | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable              | ✓                 |                     | ✓                  |                      | present      |
| DataDome             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sailthru             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Bootstrap            |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Pushly               |                   | ✓                   |                    | ✓                    | present      |
| reCAPTCHA            |                   | ✓                   |                    | ✓                    | absent       |
| Magnite              |                   | ✓                   |                    | ✓                    | out of scope |
| Teads                |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift           |                   | ✓                   |                    | ✓                    | out of scope |
| Piano                |                   |                     |                    |                      | present      |
| Jotai                |                   |                     |                    |                      | present      |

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
| Cart Functionality |                   | ✓                   |                    | ✓                    | out of scope |
| Firebase           |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

### https://inmaricopa.com/

News and media, test set.

| Technology                  | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                   | 7.2               | 7.2                 | 7.2                | 7.2                  | present      |
| Elementor                   | 4.4.3             | 4.4.3               | 4.4.3              | 4.4.3                | present      |
| Yoast SEO                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jQuery                      | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate              | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js                     | 3.46.0            | 3.46.0              | 3.46.0             | 3.46.0               | present      |
| Flatpickr                   | ✓                 |                     | ✓                  |                      | present      |
| Dropzone                    | 5.9.3             | 5.9.3               | 5.9.3              | 5.9.3                | present      |
| IMask                       | ✓                 |                     | ✓                  |                      | present      |
| jQuery UI                   | 1.14.2            | 1.14.2              | 1.14.2             | 1.14.2               | present      |
| Swiper                      | 8.4.5             | ✓                   | 8.4.5              | ✓                    | present      |
| Facebook SDK for JavaScript | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome                | 5.15.3            | ✓                   | 5.15.3             | ✓                    | present      |
| Cloudflare                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics            | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Matomo                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag        | ✓                 |                     | ✓                  |                      | present      |
| Mediavine                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services         |                   | ✓                   |                    | ✓                    | absent       |
| ElementsKit                 |                   | ✓                   |                    | ✓                    | present      |
| Formidable Form             |                   | ✓                   |                    | ✓                    | present      |
| Hello Elementor             |                   | 3.5.2               |                    | 3.5.2                | present      |
| HTTP/3                      |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                       |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                  |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints              |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                         |                   | ✓                   |                    | ✓                    | out of scope |
| The Events Calendar         |                   | ✓                   |                    | ✓                    | present      |
| Cloudflare Web Analytics    |                   |                     |                    |                      | present      |
| Elementor Pro               |                   |                     |                    |                      | present      |
| Advanced Ads                |                   |                     |                    |                      | present      |
| Breeze                      |                   |                     |                    |                      | present      |
| Google Hosted Libraries     |                   |                     |                    |                      | present      |
| Formidable Forms            |                   |                     |                    |                      | present      |
| Post Views Counter          |                   |                     |                    |                      | present      |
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
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| jsDelivr             | ✓                 | ✓                   | ✓                  |                      | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  |                      | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Lotame               | ✓                 |                     | ✓                  |                      | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID      | ✓                 |                     | ✓                  |                      | present      |
| RTB House            | ✓                 |                     | ✓                  |                      | present      |
| OpenX                | ✓                 |                     | ✓                  |                      | present      |
| YouTube              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA            |                   | ✓                   |                    | ✓                    | absent       |
| Snowplow             |                   | ✓                   |                    |                      | absent       |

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
| Google Publisher Tag        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js                   | 11.39.0           | 11.39.0             | 11.39.0            | 11.39.0              | present      |
| Amazon Ads                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Taboola                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                         | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| RTB House                   | ✓                 |                     | ✓                  |                      | present      |
| Brightcove                  |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360        |                   | ✓                   |                    | ✓                    | absent       |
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
| jsDelivr                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish                                    | ✓                 | 1.1                 | ✓                  | 1.1                  | present      |
| Chartbeat                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Comscore                                   | ✓                 |                     | ✓                  |                      | present      |
| Adobe Analytics                            | 2.17.0            | ✓                   | 2.17.0             | ✓                    | present      |
| Google Publisher Tag                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js                                  | 11.39.0           | 11.39.0             | 11.39.0            | 11.39.0              | present      |
| Amazon Ads                                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tealium                                    | ✓                 |                     | ✓                  |                      | present      |
| Confiant                                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral                                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                                     | ✓                 |                     | ✓                  |                      | present      |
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
| Qualtrics                                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Audience Manager                     |                   | ✓                   |                    | ✓                    | unverified   |
| Adobe Experience Platform Identity Service |                   | ✓                   |                    | ✓                    | present      |
| AppNexus                                   |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360                       |                   | ✓                   |                    | ✓                    | absent       |
| Google AdSense                             |                   | ✓                   |                    | ✓                    | present      |
| Google Tag Manager                         |                   | ✓                   |                    | ✓                    | absent       |
| GrowthBook                                 |                   | ✓                   |                    | ✓                    | present      |
| Index Exchange                             |                   | ✓                   |                    | ✓                    | out of scope |
| Infolinks                                  |                   | ✓                   |                    | ✓                    | present      |
| Intercom                                   |                   | ✓                   |                    | ✓                    | present      |
| jQuery Migrate                             |                   | ✓                   |                    | ✓                    | absent       |
| LazySizes                                  |                   | ✓                   |                    | ✓                    | present      |
| Open Graph                                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                             |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                                        |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                                  |                   | ✓                   |                    | ✓                    | absent       |
| RSS                                        |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                                    |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow                                 |                   | ✓                   |                    | ✓                    | absent       |
| Snowplow                                   |                   | ✓                   |                    | ✓                    | absent       |
| Taboola                                    |                   | ✓                   |                    | ✓                    | absent       |
| Teads                                      |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift                                 |                   | ✓                   |                    | ✓                    | out of scope |

### https://countryliving.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.5            | 16.4.5              | 16.4.5             | 16.4.5               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| RxJS                 | ✓                 |                     | ✓                  |                      | present      |
| Tailwind             | 4.2.2             | ✓                   | 4.2.2              | ✓                    | present      |
| Emotion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Rspack               | ✓                 |                     | ✓                  |                      | present      |
| Sign in with Google  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Amplitude            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optimizely           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SpeedCurve           | ✓                 | 4.5.3               | ✓                  | 4.5.3                | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js            | 11.41.0           | 11.41.0             | 11.41.0            | 11.41.0              | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ensighten            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp             | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough         | ✓                 |                     | ✓                  |                      | present      |
| Skimlinks            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame               | ✓                 |                     | ✓                  |                      | present      |
| Brandmetrics         | ✓                 |                     | ✓                  |                      | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Optable              | ✓                 |                     | ✓                  |                      | present      |
| DataDome             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sailthru             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Bootstrap            |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| Kaltura              |                   | ✓                   |                    |                      | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Pushly               |                   | ✓                   |                    | ✓                    | present      |
| reCAPTCHA            |                   | ✓                   |                    | ✓                    | absent       |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite              |                   | ✓                   |                    | ✓                    | out of scope |
| Teads                |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift           |                   | ✓                   |                    | ✓                    | out of scope |

### https://andhrajyothy.com/

News and media, holdout.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                         | ✓                 |                     | ✓                  | ✓                    | present      |
| Lit                           | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| jQuery                        | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| Swiper                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                       | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry                        | ✓                 | 6.13.3              | ✓                  | 6.13.3               | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Publisher Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                        | ✓                 |                     | ✓                  |                      | present      |
| ID5                           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID               | ✓                 |                     | ✓                  |                      | present      |
| RTB House                     | ✓                 |                     | ✓                  |                      | present      |
| PubMatic                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Interactive Media Ads  | ✓                 |                     | ✓                  |                      | present      |
| OpenX                         | ✓                 |                     | ✓                  |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| YouTube                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AMP                           |                   | ✓                   |                    | ✓                    | out of scope |
| Cart Functionality            |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360          |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                     |                   | ✓                   |                    | ✓                    | absent       |
| Snowplow                      |                   | ✓                   |                    | ✓                    | absent       |

### https://military.com/

News and media, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                           | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| core-js                       | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Zod                           | ✓                 |                     | ✓                  |                      | present      |
| Waypoints                     | ✓                 |                     | ✓                  |                      | present      |
| hls.js                        | 1.7.5             |                     | 1.7.5              |                      | present      |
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
| Snowplow                      |                   | ✓                   |                    | ✓                    | absent       |

### https://mariefrance.fr/

News and media, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yoast SEO          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Contact Form 7     | 6.1.2             | ✓                   | 6.1.2              | ✓                    | present      |
| WP Rocket          | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| ElasticPress       | ✓                 |                     | ✓                  |                      | present      |
| core-js            | 3.51.0            | 3.51.0              | 3.29.1             | 3.29.1               | present      |
| web-vitals         | 4                 | ✓                   | 4                  | ✓                    | present      |
| vanilla-lazyload   | ✓                 |                     | ✓                  |                      | present      |
| detectIncognito    | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts       | ✓                 |                     | ✓                  |                      | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg              | ✓                 |                     | ✓                  |                      | present      |
| Marfeel            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Wysistat           | ✓                 |                     | ✓                  |                      | present      |
| Google AdSense     | ✓                 |                     | ✓                  |                      | present      |
| Viously            | ✓                 |                     | ✓                  |                      | present      |
| Sparteo            | ✓                 |                     | ✓                  |                      | present      |
| Actirise           |                   | 4.4.2               |                    | 4.4.2                | present      |
| Google Tag Manager |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| ID5                |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL              |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Teads              |                   | ✓                   |                    | ✓                    | out of scope |

### https://sbs.com.au/

News and media, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js                 | 15.5.31           | 15.5.31             | 15.5.31            | 15.5.31              | present      |
| Next.js App Router      | ✓                 |                     | ✓                  |                      | present      |
| React                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js                 | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Day.js                  | ✓                 |                     | ✓                  |                      | present      |
| hls.js                  | 1.5.14            |                     | 1.5.14             |                      | present      |
| Radix UI                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| MUI                     | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Emotion                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chartbeat               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| New Relic               | 1.281.0           | ✓                   | 1.281.0            | ✓                    | present      |
| Adobe Launch            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel          | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Ad Lightning            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Client Data Layer |                   | 2.0.2               |                    | 2.0.2                | unverified   |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| Google Fonts            |                   | ✓                   |                    | ✓                    | absent       |
| Google Tag Manager      |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                     |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA               |                   | ✓                   |                    | ✓                    | absent       |
| Video.js                |                   | ✓                   |                    | ✓                    | unverified   |

### https://time.com/

News and media, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| Next.js App Router   | ✓                 |                     | ✓                  |                      | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js              | 3.44.0            | 3.44.0              | 3.44.0             | 3.44.0               | present      |
| Day.js               | ✓                 |                     | ✓                  |                      | present      |
| Zod                  | ✓                 |                     | ✓                  |                      | present      |
| Radix UI             | ✓                 |                     | ✓                  |                      | present      |
| Tailwind             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Goober               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lucide               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack            | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Fastly               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cxense               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog              | 7.7.0             | ✓                   | 7.7.0              | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 |                     | ✓                  | ✓                    | present      |
| Prebid.js            | 11.22.0           | 11.22.0             | 11.22.0            | 11.22.0              | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify         | ✓                 |                     | ✓                  |                      | present      |
| Integral Ad Science  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| LiveRamp             | ✓                 |                     | ✓                  |                      | present      |
| Blockthrough         | ✓                 |                     | ✓                  |                      | present      |
| Lotame               | ✓                 |                     | ✓                  |                      | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID      | ✓                 |                     | ✓                  |                      | present      |
| LiveIntent           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Epsilon              | ✓                 |                     | ✓                  |                      | present      |
| Novatiq              | ✓                 |                     | ✓                  |                      | present      |
| RTB House            | ✓                 |                     | ✓                  |                      | present      |
| PubMatic             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenX                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Piano                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| YouTube              | ✓                 |                     | ✓                  |                      | present      |
| reCAPTCHA            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Ketch                | 2.12              | ✓                   | 2.12               | ✓                    | present      |
| Contentstack         |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| Media.net            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite              |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola              |                   | ✓                   |                    | ✓                    | absent       |
| TripleLift           |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish              |                   | 1.1                 |                    | 1.1                  | out of scope |
| CUE                  |                   |                     |                    | ✓                    | unverified   |
| Campaign Manager 360 |                   |                     |                    | ✓                    | absent       |
| Snowplow             |                   |                     |                    | ✓                    | absent       |

### https://nishinippon.co.jp/

News and media, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 15.5.28           | 15.5.28             | 15.5.28            | 15.5.28              | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| WordPress             | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.17            | ✓                   | 3.4.17             | ✓                    | present      |
| styled-components     | 5.3.11            | 5.3.11              | 5.3.11             | 5.3.11               | present      |
| Vite                  | ✓                 |                     | ✓                  |                      | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                 | 1.30.7            | 1.30.7              | 1.30.7             | 1.30.7               | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js             | 11.21.0           | 11.21.0             | 11.21.0            | 11.21.0              | present      |
| Amazon Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| TikTok Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Taboola               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| SmartNews Ads         | ✓                 |                     | ✓                  |                      | present      |
| RTB House             | ✓                 |                     | ✓                  |                      | present      |
| OpenX                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices       | ✓                 | ✓                   |                    |                      | present      |
| Cookiebot             | ✓                 | 1                   | ✓                  | 1                    | present      |
| AMP                   |                   | ✓                   |                    | ✓                    | out of scope |
| Cookie Control        |                   | ✓                   |                    | ✓                    | present      |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Firebase              |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA             |                   | ✓                   |                    | ✓                    | absent       |
| Snowplow              |                   | ✓                   |                    | ✓                    | absent       |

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
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nativo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sophi                | ✓                 |                     | ✓                  |                      | present      |
| Queryly              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon ALB           |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality   |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360 |                   | ✓                   | ✓                  | ✓                    | present      |
| Kaltura              |                   | ✓                   |                    | ✓                    | absent       |
| Nginx                |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Xtremepush           |                   | ✓                   |                    | ✓                    | present      |
| Google Analytics     |                   |                     | ✓                  |                      | present      |
| Facebook Pixel       |                   |                     | 2.9.451            |                      | present      |
| TikTok Pixel         |                   |                     | ✓                  |                      | present      |
| LinkedIn Insight Tag |                   |                     | ✓                  |                      | present      |
| Criteo               |                   |                     | ✓                  |                      | present      |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| X Pixel              |                   |                     | ✓                  |                      | present      |
| ID5                  |                   |                     | ✓                  | ✓                    | present      |
| RTB House            |                   |                     | ✓                  |                      | present      |
| PubMatic             |                   |                     | ✓                  | ✓                    | present      |
| InsurAds             |                   |                     | ✓                  |                      | present      |
| OpenX                |                   |                     | ✓                  |                      | present      |

### https://macworld.com/

News and media, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js              | 3.6.5             | 3.6.5               | 3.6.5              | 3.6.5                | present      |
| Twemoji              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Emotion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Nginx                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ip-api               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.78            | 0.8.78              | 0.8.78             | 0.8.78               | present      |
| Parse.ly             | 2.3.0             | ✓                   | 2.3.0              | ✓                    | present      |
| IO Technologies      | ✓                 |                     | ✓                  |                      | present      |
| Convert              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| New Relic            | 1.325.1           | ✓                   |                    |                      | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Permutive            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| StackAdapt           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adnami               | ✓                 |                     | ✓                  |                      | present      |
| GeoEdge              | ✓                 |                     | ✓                  |                      | present      |
| Nativo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| KickFire             | ✓                 |                     | ✓                  |                      | present      |
| YouTube              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| FingerprintJS        |                   | ✓                   |                    | ✓                    | unverified   |
| Hello Bar            |                   | ✓                   |                    | ✓                    | present      |
| JW Player            |                   | ✓                   |                    | ✓                    | present      |
| Linkedin Insight Tag |                   | ✓                   |                    | ✓                    | absent       |
| MySQL                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                  |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola              |                   | ✓                   |                    | ✓                    | present      |
| Audigent             |                   |                     | ✓                  |                      | present      |
| AppNexus             |                   |                     |                    | ✓                    | out of scope |
| OpenX                |                   |                     |                    | ✓                    | out of scope |
| Magnite              |                   |                     |                    | ✓                    | out of scope |
| Tapad                |                   |                     |                    | ✓                    | out of scope |

### https://purepeople.com/

News and media, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                    | ✓                 |                     | ✓                  | ✓                    | present      |
| core-js                  | 3.45.1            | 3.45.1              | 3.45.1             | 3.45.1               | present      |
| Emotion                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts             | ✓                 |                     | ✓                  |                      | present      |
| Vite                     | ✓                 |                     | ✓                  |                      | present      |
| Webpack                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js                | 11.36.0           | 11.36.0             | 11.36.0            | 11.36.0              | present      |
| Amazon Ads               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Integral Ad Science      | ✓                 |                     | ✓                  |                      | present      |
| LiveRamp                 | ✓                 |                     | ✓                  |                      | present      |
| Lotame                   | ✓                 |                     | ✓                  |                      | present      |
| Pubstack                 | ✓                 |                     | ✓                  |                      | present      |
| ID5                      | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| Epsilon                  | ✓                 |                     | ✓                  |                      | present      |
| Teads                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| Google Tag Manager       |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |

### https://thehackernews.com/

News and media, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Blogger                  |                   | ✓                   |                    | ✓                    | present      |
| Cloudflare Rocket Loader |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                      |                   | ✓                   |                    | ✓                    | out of scope |
| Python                   |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://livescience.com/

News and media, test set.

| Technology                    | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| React                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact                        | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| Lit                           | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| Alpine.js                     | 3.14.1            | 3.14.1              | 3.14.1             | 3.14.1               | present      |
| core-js                       | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| Day.js                        | ✓                 |                     | ✓                  |                      | present      |
| Zod                           | ✓                 |                     | ✓                  |                      | present      |
| Radix UI                      | ✓                 |                     | ✓                  |                      | present      |
| Tailwind                      | 4.3.0             | ✓                   | 4.3.0              | ✓                    | present      |
| Google Fonts                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack                       | ✓                 |                     | ✓                  |                      | present      |
| Rspack                        | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                    | ✓                 |                     | ✓                  | ✓                    | present      |
| Fastly                        | ✓                 |                     | ✓                  | ✓                    | present      |
| jsDelivr                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Chargebee                     | ✓                 | 2                   | ✓                  | 2                    | present      |
| Google Analytics              | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DotMetrics                    | ✓                 |                     | ✓                  |                      | present      |
| Sentry                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js                     | 11.34.0           | 11.34.0             | 11.34.0            | 11.34.0              | present      |
| Amazon Ads                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Criteo                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising         | ✓                 |                     | ✓                  |                      | absent       |
| Permutive                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DoubleVerify                  | ✓                 |                     | ✓                  |                      | present      |
| LiveRamp                      | ✓                 |                     | ✓                  |                      | present      |
| 33Across                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Admiral                       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                        | ✓                 |                     | ✓                  |                      | present      |
| Brandmetrics                  | ✓                 |                     | ✓                  |                      | present      |
| ID5                           | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| LiveIntent                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| European Unified ID           | ✓                 |                     | ✓                  |                      | present      |
| Bombora                       | ✓                 |                     | ✓                  |                      | present      |
| Captify                       | ✓                 |                     | ✓                  |                      | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| Firework                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sourcepoint                   | ✓                 |                     | ✓                  |                      | present      |
| Viafoura                      | ✓                 |                     | ✓                  |                      | present      |
| Pushly                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AppNexus                      |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360          |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome                  |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange                |                   | ✓                   |                    | ✓                    | out of scope |
| Loadable-Components           |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| OpenX                         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                      |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                       |                   | ✓                   |                    | ✓                    | out of scope |
| Smart Ad Server               |                   | ✓                   |                    | ✓                    | out of scope |
| TripleLift                    |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish                       |                   |                     |                    | 1.1                  | out of scope |

### https://morgenpost.de/

News and media, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Zod                 | ✓                 |                     | ✓                  |                      | present      |
| Tailwind            | 4.3.5             | ✓                   | 4.3.5              | ✓                    | present      |
| Webpack             | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Snowplow            | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tealium             | ✓                 |                     | ✓                  |                      | present      |
| Piano               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Consentmanager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cxense              |                   | ✓                   |                    | ✓                    | unverified   |
| Kaltura             |                   | ✓                   |                    | ✓                    | absent       |
| Onsen UI            |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                 |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                 |                   | ✓                   |                    | ✓                    | out of scope |
| Storyblok           |                   | ✓                   |                    | ✓                    | absent       |

### https://20min.ch/

News and media, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.4.6            | 16.4.6              | 16.4.6             | 16.4.6               | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js               | ✓                 |                     | ✓                  |                      | present      |
| Swiper               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components    | 6.5.3             | 6.5.3               | 6.5.3              | 6.5.3                | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Amazon Web Services  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | GA4                  | present      |
| Comscore             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Echobox              | ✓                 |                     | ✓                  |                      | present      |
| Kilkaya              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| VWO                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Datadog              | 7.16.0            | ✓                   | 7.16.0             | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Brandmetrics         | ✓                 |                     | ✓                  |                      | present      |
| AdSense for Search   | ✓                 |                     | ✓                  |                      | present      |
| OneTrust             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| MUI                  |                   | ✓                   |                    | ✓                    | unverified   |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Google Publisher Tag |                   |                     | ✓                  |                      | present      |
| Prebid.js            |                   |                     | 11.40.0            | 11.40.0              | present      |
| Criteo               |                   |                     | ✓                  | ✓                    | present      |
| Permutive            |                   |                     | ✓                  | ✓                    | present      |
| Confiant             |                   |                     | ✓                  | ✓                    | present      |
| Xandr                |                   |                     | ✓                  |                      | present      |
| RTB House            |                   |                     | ✓                  |                      | present      |
| Adagio               |                   |                     | ✓                  |                      | present      |
| AppNexus             |                   |                     |                    | ✓                    | out of scope |
| Index Exchange       |                   |                     |                    | ✓                    | out of scope |
| OpenX                |                   |                     |                    | ✓                    | out of scope |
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
| Varnish                  | ✓                 | 1.1                 | ✓                  | 1.1                  | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Marfeel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                   | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising    | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads               | ✓                 |                     | ✓                  |                      | present      |
| YouTube                  | ✓                 |                     | ✓                  |                      | present      |
| hCaptcha                 | ✓                 |                     | ✓                  |                      | present      |
| CookieYes                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sailthru                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| Font Awesome             |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                |                   | ✓                   |                    | ✓                    | present      |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |

### https://abplive.com/

News and media, test set.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| core-js                 | 3.44.0            | 3.44.0              | 3.44.0             | 3.44.0               | present      |
| Swiper                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                   | 1.28.0            | 1.28.0              | 1.28.0             | 1.28.0               | present      |
| Firebase                | ✓                 | 12.9.0              | ✓                  | 12.9.0               | present      |
| Sign in with Google     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Comscore                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Quantcast               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Akamai mPulse           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Boomerang               | 1.792.0           | ✓                   | 1.792.0            | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Confiant                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Skimlinks               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                  | ✓                 |                     | ✓                  |                      | present      |
| ID5                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo ConnectID         | ✓                 |                     | ✓                  |                      | present      |
| Audigent                | ✓                 |                     | ✓                  |                      | present      |
| Epsilon                 | ✓                 |                     | ✓                  |                      | present      |
| RTB House               | ✓                 |                     | ✓                  |                      | present      |
| AdPushup                | ✓                 |                     | ✓                  |                      | present      |
| AdRecover               | ✓                 |                     | ✓                  |                      | present      |
| OpenX                   | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AccuWeather             |                   | ✓                   |                    | ✓                    | present      |
| Amazon Web Services     |                   | ✓                   |                    | ✓                    | present      |
| Bidmatic                |                   | 1.3.4               |                    | 1.3.4                | absent       |
| Conversant Consent Tool |                   | ✓                   |                    | ✓                    | unverified   |
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                  |                   | ✓                   |                    | ✓                    | out of scope |
| Index Exchange          |                   | ✓                   |                    | ✓                    | out of scope |
| Izooto                  |                   | ✓                   |                    | ✓                    | present      |
| jQuery                  |                   | 3.6.0               |                    | 3.6.0                | present      |
| jQuery CDN              |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Prebid.js               |                   | ✓                   |                    | ✓                    | present      |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic                |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                     |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA               |                   | ✓                   |                    | ✓                    | absent       |
| Magnite                 |                   | ✓                   |                    | ✓                    | out of scope |
| Snowplow                |                   | ✓                   |                    | ✓                    | absent       |
| Sovrn                   |                   | ✓                   |                    | ✓                    | out of scope |
| Taboola                 |                   | ✓                   |                    | ✓                    | absent       |
| Teads                   |                   | ✓                   |                    | ✓                    | out of scope |

### https://kurier.at/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology      | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Preact          | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| LazySizes       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack         | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Cloud    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Envoy           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Didomi          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bitmovin        |                   | ✓                   |                    | ✓                    | unverified   |
| Bootstrap       |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph      |                   | ✓                   |                    | ✓                    | out of scope |
| PWA             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS             |                   | ✓                   |                    | ✓                    | out of scope |
| Piano           |                   |                     |                    |                      | present      |
| INFOnline       |                   |                     |                    |                      | present      |

### https://chip.de/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Solid                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Preact               | ✓                 |                     | ✓                  |                      | unverified   |
| core-js              | 3.10.2            | 3.10.2              | 3.10.2             | 3.10.2               | present      |
| Zod                  | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Parcel               | ✓                 |                     | ✓                  |                      | present      |
| Auth0                | ✓                 |                     | ✓                  |                      | present      |
| Snowplow             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 |                     | ✓                  |                      | present      |
| Tealium              | ✓                 |                     | ✓                  |                      | present      |
| SuperNext            | ✓                 |                     | ✓                  |                      | present      |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                  |                   | ✓                   |                    | ✓                    | out of scope |
| TypeScript           |                   | ✓                   |                    | ✓                    | out of scope |
| Varify               |                   | ✓                   |                    | ✓                    | present      |
| Vike                 |                   | ✓                   |                    | ✓                    | unverified   |
| Vite                 |                   | ✓                   |                    | ✓                    | absent       |
| Hotjar               |                   |                     | ✓                  |                      | present      |
| Prebid.js            |                   |                     | 11.42.0            | 11.42.0              | present      |
| Amazon Ads           |                   |                     | ✓                  | ✓                    | present      |
| Criteo               |                   |                     | ✓                  | ✓                    | present      |
| Permutive            |                   |                     | ✓                  | ✓                    | present      |
| Confiant             |                   |                     | ✓                  | ✓                    | present      |
| LiveRamp             |                   |                     | ✓                  |                      | present      |
| Lotame               |                   |                     | ✓                  |                      | present      |
| Adnami               |                   |                     | ✓                  |                      | present      |
| ID5                  |                   |                     | ✓                  | 1.0.104              | present      |
| Epsilon              |                   |                     | ✓                  |                      | present      |
| Xandr                |                   |                     | ✓                  |                      | present      |
| Adex                 |                   |                     |                    | 2                    | present      |
| Google Tag Manager   |                   |                     |                    | ✓                    | absent       |
| Index Exchange       |                   |                     |                    | ✓                    | out of scope |
| PubMatic             |                   |                     |                    | ✓                    | out of scope |
| Magnite              |                   |                     |                    | ✓                    | out of scope |
| TripleLift           |                   |                     |                    | ✓                    | out of scope |

### https://united-domains.de/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress          | ✓                 |                     | ✓                  |                      | present      |
| Swiper             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Emarsys            |                   | ✓                   |                    | ✓                    | present      |
| Google Tag Manager |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| PayPal             |                   | ✓                   |                    | ✓                    | absent       |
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
| Slick              | ✓                 |                     | ✓                  |                      | present      |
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
| Google Publisher Tag     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Magnite                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google AdSense           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| RTB House                | ✓                 |                     | ✓                  |                      | present      |
| fluct                    | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AMP                      |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                      |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                |                   | ✓                   |                    | ✓                    | absent       |
| RSS                      |                   | ✓                   |                    | ✓                    | out of scope |
| Zucks                    |                   | ✓                   |                    | ✓                    | present      |

### https://value-domain.com/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery                   | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| core-js                  | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Slick                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Material Icons           | ✓                 |                     | ✓                  |                      | present      |
| Google Fonts             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics         | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity        | 0.8.78            | 0.8.78              | 0.8.82-beta        | ✓                    | present      |
| Ahrefs Web Analytics     | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel           | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Google Ads               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| X Pixel                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OpenAI Ads               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Yahoo! JAPAN Ads         | ✓                 |                     | ✓                  |                      | present      |
| Campaign Manager 360     |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints           |                   | ✓                   |                    | ✓                    | out of scope |
| Google Translate         |                   |                     |                    |                      | present      |
| DocsBot                  |                   |                     |                    |                      | present      |

### https://sponichi.co.jp/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery               | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| jQuery UI            | 1.10.4            | 1.10.4              | 1.10.4             | 1.10.4               | present      |
| Swiper               | 3.4.2             | ✓                   | 3.4.2              | ✓                    | present      |
| Flickity             | 2.1.2             | ✓                   | 2.1.2              | ✓                    | present      |
| cdnjs                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish              | 7.6               | 1.1                 | 7.6                | 1.1                  | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity    | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Cxense               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Piano Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Prebid.js            | 11.48.0           | 11.48.0             | 11.48.0            | 11.48.0              | present      |
| Amazon Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Criteo               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Magnite              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ID5                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Intimate Merger      | ✓                 |                     | ✓                  |                      | present      |
| RTB House            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Piano                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Funding Choices      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| AppNexus             |                   | ✓                   |                    | ✓                    | out of scope |
| Cloudflare           |                   | ✓                   |                    | ✓                    | absent       |
| core-js              |                   | 2.5.1               |                    | 2.5.1                | present      |
| CUE                  |                   | ✓                   |                    |                      | unverified   |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange       |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery CDN           |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| OpenX                |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| PubMatic             |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA            |                   | ✓                   |                    | ✓                    | absent       |
| Taboola              |                   | ✓                   |                    | ✓                    | absent       |
| Google AdSense       |                   |                     | ✓                  | ✓                    | present      |
| AMP                  |                   |                     |                    | ✓                    | out of scope |

### https://suumo.jp/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress            | ✓                 |                     | ✓                  |                      | present      |
| jQuery               | 1.4.2             | 1.4.2               | 1.4.2              | 1.4.2                | present      |
| core-js              | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Apache HTTP Server   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 |                     | ✓                  |                      | absent       |
| Adobe Analytics      | 2.5.0             | ✓                   | 2.5.0              | ✓                    | present      |
| VWO                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | 2.9.451           | ✓                   | 2.9.451            | ✓                    | present      |
| TikTok Pixel         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads           | ✓                 | ✓                   | ✓                  |                      | present      |
| X Pixel              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| The Trade Desk       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Campaign Manager 360 | ✓                 |                     | ✓                  |                      | present      |
| Spotify Pixel        | ✓                 |                     | ✓                  |                      | present      |
| Yahoo! JAPAN Ads     | ✓                 |                     | ✓                  |                      | present      |
| FreakOut             |                   | ✓                   |                    |                      | present      |
| ID5                  |                   | ✓                   |                    | ✓                    | out of scope |
| Java                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| ServiceNow           |                   | ✓                   |                    | ✓                    | absent       |
| Yahoo Ads            |                   | ✓                   |                    |                      | absent       |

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
| Microsoft Clarity             | 0.8.82-beta       | ✓                   | 0.8.78             | 0.8.78               | present      |
| Google Tag Manager            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Publisher Tag          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Ads                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel                | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Criteo                        | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lotame                        | ✓                 |                     | ✓                  |                      | present      |
| ID5                           | ✓                 | 1.0.104             | ✓                  | 1.0.104              | present      |
| Yahoo ConnectID               | ✓                 |                     | ✓                  |                      | present      |
| Audigent                      | ✓                 |                     | ✓                  |                      | present      |
| Epsilon                       | ✓                 |                     | ✓                  |                      | present      |
| RTB House                     | ✓                 |                     | ✓                  |                      | present      |
| PubMatic                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| InsurAds                      | ✓                 |                     | ✓                  |                      | present      |
| OpenX                         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Reader Revenue Manager | ✓                 |                     | ✓                  |                      | present      |
| Funding Choices               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adform                        |                   | ✓                   |                    | ✓                    | absent       |
| AppNexus                      |                   | ✓                   |                    | ✓                    | out of scope |
| Bootstrap                     |                   | 8                   |                    | 8                    | absent       |
| Campaign Manager 360          |                   | ✓                   |                    | ✓                    | absent       |
| Index Exchange                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                    |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints                |                   | ✓                   |                    | ✓                    | out of scope |
| PWA                           |                   | ✓                   |                    | ✓                    | out of scope |
| reCAPTCHA                     |                   | ✓                   |                    | ✓                    | absent       |
| RSS                           |                   | ✓                   |                    | ✓                    | out of scope |
| Magnite                       |                   | ✓                   |                    | ✓                    | out of scope |
| Snowplow                      |                   | ✓                   |                    | ✓                    | absent       |
| Sovrn                         |                   | ✓                   |                    | ✓                    | out of scope |
| Substack                      |                   | ✓                   |                    | ✓                    | present      |
| Tapad                         |                   | ✓                   |                    | ✓                    | out of scope |
| Teads                         |                   | ✓                   |                    | ✓                    | out of scope |

### https://ulisboa.pt/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

### https://planalto.gov.br/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

### https://amazon.com.br/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Lit                 | 4.2.2             | 3.3.3               | 4.2.2              | 3.3.3                | present      |
| core-js             | 3.17.3            | 3.17.3              | 3.17.3             | 3.17.3               | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Video.js            | 7.13.4            | ✓                   | 7.13.4             | ✓                    | present      |
| Amazon Ads          |                   | ✓                   |                    | ✓                    | absent       |
| Cart Functionality  |                   | ✓                   |                    | ✓                    | out of scope |
| HTTP/3              |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery              |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |

### https://itmexpo.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| jQuery         | 1.11.3            | 1.11.3              | 1.11.3             | 1.11.3               | present      |
| jQuery UI      | 1.12.0            | 1.12.0              | 1.12.0             | 1.12.0               | present      |
| Slick          | ✓                 |                     | ✓                  |                      | present      |
| VK Open API    | ✓                 |                     | ✓                  |                      | present      |
| Font Awesome   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx          | 1.30.9            | 1.30.9              | 1.30.9             | 1.30.9               | present      |
| Yandex Metrica | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| 1C-Bitrix      |                   | ✓                   |                    | ✓                    | absent       |
| jQuery Migrate |                   | ✓                   |                    | ✓                    | absent       |
| PHP            |                   | ✓                   |                    | ✓                    | out of scope |
| PWA            |                   | ✓                   |                    | ✓                    | out of scope |
| VK Pixel       |                   | ✓                   |                    | ✓                    | unverified   |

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
| Swiper            | ✓                 |                     | ✓                  | ✓                    | present      |
| styled-components | 5.3.0             |                     | 5.3.0              | 5.3.0                | present      |
| Webpack           | ✓                 |                     | ✓                  |                      | present      |
| Nginx             | ✓                 |                     | ✓                  | ✓                    | present      |
| Yandex Metrica    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Top.Mail.Ru       | ✓                 |                     | ✓                  |                      | present      |
| Sentry            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph        |                   | ✓                   |                    | ✓                    | out of scope |
| PWA               |                   | ✓                   |                    | ✓                    | out of scope |
| web-vitals        |                   |                     |                    | ✓                    | absent       |

### https://vedomosti.ru/

Sites in German, Japanese, Portuguese, Russian and Chinese, test set.

Couldn't be opened with cookies refused: page.goto: Timeout 30000ms exceeded.

| Technology                 | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict    |
| -------------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ---------- |
| Express                    |                   |                     | ✓                  |                      | present    |
| Vue                        |                   |                     | ✓                  | ✓                    | present    |
| Preact                     |                   |                     | ✓                  |                      | unverified |
| Day.js                     |                   |                     | ✓                  |                      | present    |
| Zod                        |                   |                     | ✓                  |                      | present    |
| IMask                      |                   |                     | ✓                  |                      | present    |
| Vite                       |                   |                     | ✓                  |                      | present    |
| Webpack                    |                   |                     | ✓                  |                      | present    |
| Yandex Metrica             |                   |                     | ✓                  |                      | present    |
| LiveInternet               |                   |                     | ✓                  |                      | present    |
| Top.Mail.Ru                |                   |                     | ✓                  |                      | present    |
| Varioqub                   |                   |                     | ✓                  |                      | present    |
| Sentry                     |                   |                     | ✓                  | ✓                    | present    |
| Yandex Advertising Network |                   |                     | ✓                  |                      | present    |
| ADFOX                      |                   |                     |                    | ✓                    | present    |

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

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Vue                | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| core-js            | 2.6.12            | 2.6.12              | 2.6.12             | 2.6.12               | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Baidu Tongji       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Babel              |                   | ✓                   |                    | ✓                    | out of scope |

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
| React              | 19.2.1            | 19.2.1              | 19.2.1             | 19.2.1               | present      |
| core-js            | 3.29.0            | 3.29.0              | 3.29.0             | 3.29.0               | present      |
| PubSubJS           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| js-sha256          | ✓                 |                     | ✓                  |                      | present      |
| Radix UI           | ✓                 |                     | ✓                  |                      | present      |
| Rspack             | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel     | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| X Pixel            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Redux              |                   | ✓                   |                    | ✓                    | present      |
| RequireJS          |                   | ✓                   |                    | ✓                    | unverified   |
| Sentry             |                   | ✓                   |                    | ✓                    | present      |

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

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| WordPress             | 7.1.5             | 7.1.5               | 7.1.5              | 7.1.5                | present      |
| Yoast SEO             | 29.1              | ✓                   | 29.1               | ✓                    | present      |
| Contact Form 7        | 6.2.6             | 6.2.6               | 6.2.6              | 6.2.6                | present      |
| WPML                  | 5.4.2             | 5.4.2               | 5.4.2              | 5.4.2                | present      |
| jQuery                | 3.7.1             | 3.7.1               | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate        | 3.4.1             | 3.4.1               | 3.4.1              | 3.4.1                | present      |
| core-js               | 3.39.0            | 3.39.0              | 3.39.0             | 3.39.0               | present      |
| Modernizr             | 3.12.0            | ✓                   | 3.12.0             | ✓                    | present      |
| Twemoji               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Slick                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Fonts          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| GoDaddy               | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 |                     | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Vimeo                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| reCAPTCHA             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| CookieYes             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap             |                   | 3.3.5               |                    | 3.3.5                | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| MySQL                 |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                   |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| Site Kit              |                   | 1.194.0             |                    | 1.194.0              | present      |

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

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React          | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP           | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash         | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Vite           | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry         | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Bootstrap      |                   | 41ec6039            |                    | 41ec6039             | absent       |
| HTTP/3         |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage  |                   | ✓                   |                    | ✓                    | absent       |
| Zod            |                   |                     | ✓                  |                      | present      |

### https://ukrainealarm.com/

Small-business sites made with website builders, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP               | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash             | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Zod                | ✓                 |                     |                    |                      | present      |
| js-xss             | ✓                 |                     | ✓                  |                      | present      |
| Vite               | ✓                 |                     |                    |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry             | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Bootstrap          |                   | 41ec6039            |                    | 41ec6039             | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage      |                   | ✓                   |                    | ✓                    | absent       |

### https://digimedia.com/

Small-business sites made with website builders, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace          | ✓                 | 7.1                 | ✓                  | 7.1                  | present      |
| React                | ✓                 |                     | ✓                  |                      | present      |
| core-js              | 3.26.0            | 3.26.0              | 3.26.0             | 3.26.0               | present      |
| Modernizr            | 2.8.3             | 2.8.3               | 2.8.3              | 2.8.3                | present      |
| YUI                  | 3.17.2            | 3.17.2              | 3.17.2             | 3.17.2               | present      |
| Google Fonts         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Rspack               | ✓                 |                     | ✓                  |                      | present      |
| Cart Functionality   |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Squarespace Commerce |                   | 7.1                 |                    | 7.1                  | unverified   |

### https://uadns.com/

Small-business sites made with website builders, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| Lodash               | 4.17.21           | 4.17.21             | 4.17.21            | 4.17.21              | present      |
| Nginx                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry               | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel       | ✓                 | 2.9.285             | ✓                  | 2.9.285              | present      |
| Google Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| ClickCease           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap            |                   | d8904dd7            |                    | d8904dd7             | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                  |                   | ✓                   |                    | ✓                    | out of scope |
| Wix eCommerce        |                   | ✓                   |                    | ✓                    | absent       |

### https://psychprep.com/

Small-business sites made with website builders, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                 | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash               | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Zod                  | ✓                 |                     | ✓                  |                      | present      |
| Vite                 | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Sentry               | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Google Ads           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap            |                   | 41ec6039            |                    | 41ec6039             | absent       |
| Campaign Manager 360 |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage        |                   | ✓                   |                    | ✓                    | absent       |
| Wix eCommerce        |                   | ✓                   |                    | ✓                    | absent       |

### https://aylanetworks.com/

Small-business sites made with website builders, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP               | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash             | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| RequireJS          | 2.3.6             | 2.3.6               | 2.3.6              | 2.3.6                | present      |
| js-xss             | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| ZoomInfo           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads         | ✓                 |                     | ✓                  |                      | present      |
| Bootstrap          |                   | 41ec6039            |                    | 41ec6039             | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Kwanzoo            |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage      |                   | ✓                   |                    | ✓                    | absent       |
| Wix eCommerce      |                   | ✓                   |                    | ✓                    | absent       |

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

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP               | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash             | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| RequireJS          | 2.3.6             | 2.3.6               | 2.3.6              | 2.3.6                | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry             | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Bootstrap          |                   | 41ec6039            |                    | 41ec6039             | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage      |                   | ✓                   |                    | ✓                    | absent       |
| Surge              |                   | ✓                   |                    | ✓                    | absent       |
| Wix eCommerce      |                   | ✓                   |                    | ✓                    | absent       |
| Zod                |                   |                     | ✓                  |                      | present      |
| Vite               |                   |                     | ✓                  |                      | present      |

### https://keystone.work/

Small-business sites made with website builders, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Apache HTTP Server   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| WordPress            |                   |                     | 7.2                | 7.2                  | present      |
| WordPress Multisite  |                   |                     | ✓                  | ✓                    | present      |
| Elementor            |                   |                     | 3.25.11            | 3.25.11              | present      |
| Yoast SEO            |                   |                     | 28.4               |                      | present      |
| Contact Form 7       |                   |                     | 6.1.7              | 6.1.7                | present      |
| Slider Revolution    |                   |                     | ✓                  | 6.3.9                | present      |
| jQuery               |                   |                     | 3.7.1              | 3.7.1                | present      |
| jQuery Migrate       |                   |                     | 3.6.0              | 3.6.0                | present      |
| GSAP                 |                   |                     | 3.5.1              | ✓                    | present      |
| core-js              |                   |                     | 3.32.0             | 3.32.0               | present      |
| jQuery UI            |                   |                     | 1.14.2             | 1.14.2               | present      |
| Swiper               |                   |                     | 8.4.5              |                      | present      |
| Owl Carousel         |                   |                     | 2.3.4              | ✓                    | present      |
| Isotope              |                   |                     | 3.0.6              | ✓                    | present      |
| Font Awesome         |                   |                     | 5.15.3             |                      | present      |
| Material Icons       |                   |                     | ✓                  |                      | present      |
| Google Fonts         |                   |                     | ✓                  | ✓                    | present      |
| Webpack              |                   |                     | ✓                  |                      | present      |
| GoDaddy              |                   |                     | ✓                  |                      | present      |
| Sign in with Google  |                   |                     | ✓                  | ✓                    | present      |
| Google Analytics     |                   |                     | ✓                  | ✓                    | present      |
| Google Tag Manager   |                   |                     | ✓                  | ✓                    | present      |
| LinkedIn Insight Tag |                   |                     | ✓                  | ✓                    | present      |
| YouTube              |                   |                     | ✓                  | ✓                    | present      |
| Google Ads           |                   |                     |                    | ✓                    | present      |
| Masonry              |                   |                     |                    | ✓                    | present      |
| MySQL                |                   |                     |                    | ✓                    | out of scope |
| Open Graph           |                   |                     |                    | ✓                    | out of scope |
| Packery              |                   |                     |                    | ✓                    | present      |
| PHP                  |                   |                     |                    | 7.4.33               | out of scope |
| RSS                  |                   |                     |                    | ✓                    | out of scope |
| Site Kit             |                   |                     |                    | 1.194.0              | present      |

### https://tradedoubler.com/

Small-business sites made with website builders, test set.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React                 | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                  | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| core-js               | 3.32.2            | 3.32.2              | 3.32.2             | 3.32.2               | present      |
| Lodash                | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| RequireJS             | 2.3.6             | 2.3.6               | 2.3.6              | 2.3.6                | present      |
| js-xss                | ✓                 |                     | ✓                  |                      | present      |
| Vite                  | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| Sentry                | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Facebook Pixel        | 2.9.451           | 2.9.451             | 2.9.451            | 2.9.451              | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | absent       |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| CookieHub             | ✓                 |                     | ✓                  |                      | present      |
| Amazon S3             |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Bootstrap             |                   | bc41ef3e            |                    | bc41ef3e             | absent       |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| jQuery                |                   | ✓                   |                    | ✓                    | present      |
| Onsen UI              |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage         |                   | ✓                   |                    | ✓                    | absent       |
| Surge                 |                   | ✓                   |                    | ✓                    | absent       |
| Wix eCommerce         |                   | ✓                   |                    | ✓                    | absent       |
| Zod                   |                   |                     | ✓                  |                      | present      |

### https://ohmy.bid/

Small-business sites made with website builders, holdout.

| Technology     | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Tilda          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Swiper         | 14.5.0            | ✓                   | 14.5.0             | ✓                    | present      |
| Google Fonts   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| jsDelivr       | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DDoS-Guard     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Open Graph     |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints |                   | ✓                   |                    | ✓                    | out of scope |

### https://nic.ai/

Small-business sites made with website builders, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                  | ✓                 | ✓                   |                    |                      | present      |
| React                | 18.3.1            | 18.3.1              |                    |                      | present      |
| GSAP                 | 3.5.1             | ✓                   |                    |                      | present      |
| Lodash               | 4.18.1            | 4.18.1              |                    |                      | present      |
| Zod                  | ✓                 |                     |                    |                      | present      |
| Vite                 | ✓                 |                     |                    |                      | present      |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry               | ✓                 | 7.120.3             |                    |                      | present      |
| Bootstrap            |                   | 41ec6039            |                    |                      | absent       |
| HTTP/3               |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI             |                   | ✓                   |                    |                      | absent       |
| Open Graph           |                   | ✓                   |                    |                      | out of scope |
| Store Vantage        |                   | ✓                   |                    |                      | absent       |
| Wix eCommerce        |                   | ✓                   |                    |                      | absent       |
| Cloudflare Turnstile |                   |                     | ✓                  | ✓                    | present      |
| AngularJS            |                   |                     |                    | ✓                    | present      |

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
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Squarespace Commerce  |                   | 7.1                 |                    | 7.1                  | unverified   |

### https://programmaticx.ai/

Small-business sites made with website builders, test set.

| Technology          | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React               | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP                | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash              | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Cloudflare          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon CloudFront   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry              | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Bootstrap           |                   | 41ec6039            |                    | 41ec6039             | absent       |
| Open Graph          |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints      |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage       |                   | ✓                   |                    | ✓                    | absent       |

### https://linkplay.com/

Small-business sites made with website builders, holdout.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace          | ✓                 | 7                   | ✓                  | 7                    | present      |
| React                | ✓                 |                     | ✓                  |                      | present      |
| jQuery               | 3.6.0             | 3.6.0               | 3.6.0              | 3.6.0                | present      |
| core-js              | 3.26.0            | 3.26.0              | 3.26.0             | 3.26.0               | present      |
| Modernizr            | 2.8.3             | 2.8.3               | 2.8.3              | 2.8.3                | present      |
| YUI                  | 3.17.2            | 3.17.2              | 3.17.2             | 3.17.2               | present      |
| Adobe Fonts          | ✓                 | 1.21.0              | ✓                  | 1.21.0               | present      |
| Webpack              | ✓                 |                     | ✓                  |                      | present      |
| Rspack               | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Freshworks CRM       |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Squarespace Commerce |                   | 7                   |                    | 7                    | unverified   |

### https://youradchoices.ca/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Squarespace             | ✓                 | 7                   | ✓                  | 7                    | present      |
| React                   | ✓                 |                     | ✓                  |                      | present      |
| jQuery                  | 2.2.0             | 2.2.0               | 2.2.0              | 2.2.0                | present      |
| core-js                 | 3.26.0            | 3.26.0              | 3.26.0             | 3.26.0               | present      |
| Modernizr               | 2.8.3             | 2.8.3               | 2.8.3              | 2.8.3                | present      |
| YUI                     | 3.17.2            | 3.17.2              | 3.17.2             | 3.17.2               | present      |
| Adobe Fonts             | ✓                 | 1.21.0              | ✓                  | 1.21.0               | present      |
| Webpack                 | ✓                 |                     | ✓                  |                      | present      |
| Rspack                  | ✓                 |                     | ✓                  |                      | present      |
| cdnjs                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Hosted Libraries | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics        | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager      | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| Cloudflare              |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph              |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints          |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                     |                   | ✓                   |                    | ✓                    | out of scope |
| Squarespace Commerce    |                   | 7                   |                    | 7                    | unverified   |

### https://mysterium.network/

Small-business sites made with website builders, test set.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Wix                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React              | 18.3.1            | 18.3.1              | 18.3.1             | 18.3.1               | present      |
| GSAP               | 3.5.1             | ✓                   | 3.5.1              | ✓                    | present      |
| Lodash             | 4.18.1            | 4.18.1              | 4.18.1             | 4.18.1               | present      |
| Zod                | ✓                 |                     | ✓                  |                      | present      |
| Vite               | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry             | ✓                 | 7.120.3             | ✓                  | 7.120.3              | present      |
| Intercom           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Bootstrap          |                   | bb63506b            |                    | bb63506b             | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Onsen UI           |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints     |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Store Vantage      |                   | ✓                   |                    | ✓                    | absent       |
| Wix eCommerce      |                   | ✓                   |                    | ✓                    | absent       |
| Google Analytics   |                   |                     | ✓                  | ✓                    | present      |
| Google Tag Manager |                   |                     | ✓                  | ✓                    | absent       |

### https://steaminventoryhelper.com/

Small-business sites made with website builders, test set.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Rocket Loader |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |

### https://dsiglobal.com/

Small-business sites made with website builders, holdout.

| Technology              | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Webflow                 | ✓                 | 1.6.0               | ✓                  | 1.6.0                | present      |
| React                   | ✓                 |                     | ✓                  |                      | present      |
| Preact                  | ✓                 | ✓                   | ✓                  | ✓                    | unverified   |
| jQuery                  | 3.5.1             | 3.5.1               | 3.5.1              | 3.5.1                | present      |
| GSAP                    | 3.15.0            | 3.15.0              | 3.15.0             | 3.15.0               | present      |
| core-js                 | 3.0.1             | 3.0.1               | 3.0.1              | 3.0.1                | present      |
| Swiper                  | 14.2.0            | ✓                   | 14.2.0             | ✓                    | present      |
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
| Campaign Manager 360    |                   | ✓                   |                    | ✓                    | absent       |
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
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Naver Analytics       |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |

### https://snapkit.com/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Docusaurus           | 3.9.2             | 3.9.2               | 3.9.2              | 3.9.2                | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| core-js              | 3.25.5            | 3.25.5              | 3.25.5             | 3.25.5               | present      |
| Lodash               | 4.17.21           | 4.17.21             | 4.17.21            | 4.17.21              | present      |
| Emotion              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Font Awesome         | 6.7.2             |                     | 6.7.2              |                      | present      |
| Google Fonts         | ✓                 |                     | ✓                  |                      | present      |
| Webpack              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics     | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia DocSearch    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Contentful           |                   | ✓                   |                    | ✓                    | present      |
| Google Cloud         |                   | ✓                   |                    | ✓                    | present      |
| Linkedin Insight Tag |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph           |                   | ✓                   |                    | ✓                    | out of scope |
| Apollo Client        |                   |                     |                    |                      | present      |

### https://perl.com/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Hugo               | 0.161.1           | 0.161.1             | 0.161.1            | 0.161.1              | present      |
| Bootstrap          | 3.2.0             |                     | 3.2.0              |                      | present      |
| Fastly             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Nginx              | 1.30.7            | 1.30.7              | 1.30.7             | 1.30.7               | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish            |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://netbird.io/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js              | 16.1.6            | 16.1.6              | 16.1.6             | 16.1.6               | present      |
| Next.js App Router   | ✓                 |                     | ✓                  |                      | present      |
| React                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Motion               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Day.js               | ✓                 |                     | ✓                  |                      | present      |
| Swiper               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Radix UI             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lucide               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tabler Icons         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Turbopack            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon S3            |                   | ✓                   |                    | ✓                    | absent       |
| Amazon Web Services  |                   | ✓                   |                    | ✓                    | absent       |
| Google Tag Manager   |                   | ✓                   | ✓                  | ✓                    | present      |
| Linkedin Insight Tag |                   | ✓                   |                    |                      | present      |
| Priority Hints       |                   | ✓                   |                    | ✓                    | out of scope |
| Webpack              |                   |                     | ✓                  |                      | present      |
| Google Analytics     |                   |                     | ✓                  |                      | present      |
| Microsoft Clarity    |                   |                     | 0.8.78             |                      | present      |
| Matomo               |                   |                     | ✓                  |                      | present      |
| Hotjar               |                   |                     | ✓                  |                      | present      |
| HubSpot Analytics    |                   |                     | ✓                  |                      | absent       |
| Vector               |                   |                     | ✓                  |                      | present      |
| LinkedIn Insight Tag |                   |                     | ✓                  | ✓                    | present      |
| Google Ads           |                   |                     | ✓                  |                      | present      |
| Reddit Pixel         |                   |                     | ✓                  |                      | present      |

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
| Ahoy               |                   | ✓                   |                    | ✓                    | present      |
| InstantClick       |                   | ✓                   |                    | ✓                    | present      |
| Open Graph         |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |
| Ruby               |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish            |                   | 1.1                 |                    | 1.1                  | out of scope |

### https://adobe.io/

Developer and documentation sites, holdout.

| Technology               | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Adobe Experience Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| DOMPurify                | 3.4.11            |                     | 3.4.11             |                      | present      |
| Marked                   | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts              | ✓                 |                     | ✓                  |                      | present      |
| Fastly                   | ✓                 | ✓                   | ✓                  |                      | present      |
| jsDelivr                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| unpkg                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Algolia                  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Java                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |
| Varnish                  |                   | 1.1                 |                    |                      | out of scope |

### https://ipinfo.io/

Developer and documentation sites, holdout.

| Technology            | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| --------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js               | 15.5.29           | 15.5.29             | 15.5.29            | 15.5.29              | present      |
| Next.js App Router    | ✓                 |                     | ✓                  |                      | present      |
| React                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Lit                   | 3.3.2             |                     | 3.3.2              |                      | present      |
| core-js               | 3.0.1             |                     | 3.0.1              |                      | present      |
| Swiper                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Tailwind              | 3.4.19            |                     | 3.4.19             |                      | present      |
| Goober                | ✓                 |                     | ✓                  |                      | present      |
| Lucide                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Adobe Fonts           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Webpack               | ✓                 |                     | ✓                  |                      | present      |
| Google Cloud          | ✓                 |                     | ✓                  |                      | present      |
| Google Analytics      | ✓                 |                     | ✓                  |                      | present      |
| PostHog               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Microsoft Clarity     | 0.8.82-beta       |                     | 0.8.82-beta        |                      | present      |
| Snowplow              | 3.24.3            |                     | 3.24.3             |                      | present      |
| HubSpot Analytics     | ✓                 |                     | ✓                  |                      | present      |
| Amplitude             | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 |                     | ✓                  |                      | present      |
| Facebook Pixel        | 2.9.451           |                     | 2.9.451            |                      | present      |
| LinkedIn Insight Tag  | ✓                 |                     | ✓                  |                      | present      |
| Microsoft Advertising | ✓                 |                     | ✓                  |                      | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Reddit Pixel          | ✓                 |                     | ✓                  |                      | present      |
| X Pixel               | ✓                 |                     | ✓                  |                      | present      |
| G2                    | ✓                 |                     | ✓                  |                      | present      |
| Capterra              | ✓                 |                     | ✓                  |                      | present      |
| OpenAI Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Quora Pixel           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Forms         | ✓                 |                     | ✓                  |                      | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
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
| Cloudflare            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Microsoft Clarity     | 0.8.82-beta       | ✓                   | 0.8.82-beta        | ✓                    | present      |
| HubSpot Analytics     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amplitude             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Leadfeeder            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | absent       |
| LinkedIn Insight Tag  | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Reddit Pixel          | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HubSpot Ads           | ✓                 |                     | ✓                  |                      | present      |
| HubSpot Cookie Banner | ✓                 |                     | ✓                  |                      | present      |
| GitBook               |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| Campaign Manager 360  |                   |                     |                    | ✓                    | absent       |

### https://videojs.com/

Developer and documentation sites, holdout.

| Technology        | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ----------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Astro             | 7.4.0             | 7.4.0               | 7.4.0              | 7.4.0                | present      |
| React             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Base UI           | ✓                 | ✓                   | ✓                  |                      | present      |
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
| Cloudflare         | ✓                 | ✓                   | ✓                  |                      | present      |
| Sentry             | ✓                 |                     | ✓                  |                      | present      |
| hCaptcha           | ✓                 | 1                   | ✓                  | 1                    | present      |
| HTTP/3             |                   | ✓                   |                    |                      | out of scope |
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
| Pygments            |                   | ✓                   |                    | ✓                    | present      |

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
| Vercel                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics      | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Vercel Analytics      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Heap                  | ✓                 | 4.23.12             | ✓                  | 4.23.12              | present      |
| FullStory             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Contentsquare         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights | ✓                 |                     | ✓                  |                      | present      |
| Statuspage            | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads            | ✓                 |                     | ✓                  |                      | present      |
| Algolia               | ✓                 |                     | ✓                  |                      | present      |
| Algolia DocSearch     | ✓                 |                     | ✓                  |                      | present      |
| Mux                   | ✓                 |                     | ✓                  |                      | present      |
| CookieYes             | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services   |                   | ✓                   |                    | ✓                    | absent       |
| Campaign Manager 360  |                   | ✓                   |                    | ✓                    | absent       |
| Open Graph            |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints        |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                   |                   | ✓                   |                    | ✓                    | out of scope |

### https://spotify.dev/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Next.js            | 15.5.25           | 15.5.25             | 15.5.25            | 15.5.25              | present      |
| React              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| React Aria         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| styled-components  | 5.3.11            | 5.3.11              | 5.3.11             | 5.3.11               | present      |
| Webpack            | ✓                 |                     | ✓                  |                      | present      |
| Google Cloud       | ✓                 |                     | ✓                  |                      | present      |
| Envoy              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics   | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Sentry             | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| OneTrust           | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| HTTP/3             |                   | ✓                   |                    | ✓                    | out of scope |
| RSS                |                   | ✓                   |                    | ✓                    | out of scope |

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
| Vercel                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare                 | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Analytics           | ✓                 | GA4                 | ✓                  | GA4                  | present      |
| Heap                       | ✓                 | 4.21.0              | ✓                  | 4.21.0               | present      |
| Contentsquare              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Clay                       | ✓                 |                     | ✓                  |                      | present      |
| Pocus                      | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Sentry                     | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Vercel Speed Insights      | ✓                 |                     | ✓                  |                      | present      |
| Google Tag Manager         | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Google Ads                 | ✓                 |                     | ✓                  |                      | present      |
| X Pixel                    | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Amazon Web Services        |                   | ✓                   |                    | ✓                    | present      |
| Auryc                      |                   | 4.7.17              |                    | 4.7.17               | present      |
| Campaign Manager 360       |                   | ✓                   |                    | ✓                    | absent       |
| JavaScript Infovis Toolkit |                   | ✓                   |                    | ✓                    | unverified   |
| Open Graph                 |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints             |                   | ✓                   |                    | ✓                    | out of scope |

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
| Font Awesome             | ✓                 | 4.4.0               | ✓                  | 4.4.0                | present      |
| Cloudflare               | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Web Analytics | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Rocket Loader |                   | ✓                   |                    | ✓                    | present      |
| HTTP/3                   |                   | ✓                   |                    | ✓                    | out of scope |
| Lottie                   |                   | ✓                   |                    | ✓                    | present      |
| Open Graph               |                   | ✓                   |                    | ✓                    | out of scope |

### https://postgresql.org/

Developer and documentation sites, holdout.

| Technology         | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict      |
| ------------------ | ----------------- | ------------------- | ------------------ | -------------------- | ------------ |
| Bootstrap          | 4.4.1             |                     | 4.4.1              |                      | present      |
| Font Awesome       | 5.0.6             | ✓                   | 5.0.6              | ✓                    | present      |
| Nginx              | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Varnish            | 9.0               | ✓                   | 9.0                | ✓                    | present      |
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
| Yoast SEO                 | 29.0              | ✓                   | 29.0               | ✓                    | present      |
| WP Rocket                 | 3.24.3            | 3.24.3              | 3.24.3             | 3.24.3               | present      |
| WPML                      | 4.9.7             | 4.9.7               | 4.9.7              | 4.9.7                | present      |
| vanilla-lazyload          | ✓                 |                     | ✓                  |                      | present      |
| Cloudflare                | ✓                 | ✓                   | ✓                  | ✓                    | present      |
| Cloudflare Bot Management |                   | ✓                   |                    | ✓                    | absent       |
| Google Ads                |                   | ✓                   |                    | ✓                    | absent       |
| Google Analytics          |                   | GA4                 |                    | GA4                  | absent       |
| Google Tag Manager        |                   | ✓                   |                    | ✓                    | absent       |
| HTTP/3                    |                   | ✓                   |                    | ✓                    | out of scope |
| Linkedin Insight Tag      |                   | ✓                   |                    | ✓                    | absent       |
| MySQL                     |                   | ✓                   |                    | ✓                    | out of scope |
| Open Graph                |                   | ✓                   |                    | ✓                    | out of scope |
| PHP                       |                   | ✓                   |                    | ✓                    | out of scope |
| Priority Hints            |                   | ✓                   |                    | ✓                    | out of scope |
| WP Engine                 |                   | ✓                   |                    | ✓                    | present      |

### https://leetcode.com/

Developer and documentation sites, test set.

| Technology           | Prisharp, refused | Wappalyzer, refused | Prisharp, accepted | Wappalyzer, accepted | Verdict |
| -------------------- | ----------------- | ------------------- | ------------------ | -------------------- | ------- |
| Cloudflare           | ✓                 | ✓                   | ✓                  | ✓                    | present |
| Cloudflare Turnstile | ✓                 | ✓                   | ✓                  | ✓                    | present |
| AngularJS            |                   | ✓                   |                    | ✓                    | present |
