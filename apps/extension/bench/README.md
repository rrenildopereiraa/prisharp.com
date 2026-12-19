# Head-to-head

What Prisharp and Wappalyzer each find on the sites in [`sites.json`](sites.json), judged against verdicts checked by hand in [`verdicts.json`](verdicts.json), by the rules in [`DEFINITIONS.md`](DEFINITIONS.md). Written by `pnpm bench`; see [`scripts/bench.mjs`](../scripts/bench.mjs) for how it's counted.

Run on 2026-12-19, Prisharp 1.5.0 against Wappalyzer 6.12.12, on 40 of 40 sites.

| Tool       | Precision | Recall | Right | Wrong | Missed | Versions right    | Versions unchecked | Unverified |
| ---------- | --------- | ------ | ----- | ----- | ------ | ----------------- | ------------------ | ---------- |
| Prisharp   | 99.4%     | 99.4%  | 616   | 4     | 4      | 94.1% (95 of 101) | 0                  | 9          |
| Wappalyzer | 90.2%     | 75.3%  | 467   | 51    | 153    | 98.5% (67 of 68)  | 11                 | 14         |

- **Precision:** right ÷ (right + wrong).
- **Recall:** right ÷ everything confirmed present, which holds only what at least one tool found.
- **Right:** found, and confirmed present.
- **Wrong:** found, and confirmed absent: a false positive.
- **Missed:** confirmed present, and not found: a false negative.
- **Versions right:** reported versions that match the one the page shows, of those checked.
- **Unverified:** found, with no verdict that has evidence yet. Left out of every score.

## By category

| Category           | Prisharp precision | Prisharp recall | Wappalyzer precision | Wappalyzer recall |
| ------------------ | ------------------ | --------------- | -------------------- | ----------------- |
| A/B testing        | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Ads & tags         | 100.0%             | 100.0%          | 88.5%                | 75.4%             |
| Analytics          | 95.4%              | 100.0%          | 89.3%                | 80.6%             |
| App framework      | 100.0%             | 100.0%          | 100.0%               | 71.9%             |
| Authentication     | 100.0%             | 100.0%          | 83.3%                | 100.0%            |
| Backend            | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Bot protection     | 100.0%             | 100.0%          | 90.9%                | 90.9%             |
| Build tool         | 100.0%             | 100.0%          | 100.0%               | 40.0%             |
| CDN                | 100.0%             | 100.0%          | 94.1%                | 94.1%             |
| CMS                | 100.0%             | 100.0%          | 100.0%               | 80.0%             |
| Code editor        | –                  | –               | 0.0%                 | –                 |
| Comments           | 100.0%             | 100.0%          | –                    | 0.0%              |
| Component library  | 100.0%             | 100.0%          | 94.1%                | 57.1%             |
| Cookie consent     | 100.0%             | 100.0%          | 100.0%               | 61.5%             |
| CSS framework      | 100.0%             | 100.0%          | 85.7%                | 94.7%             |
| CSS-in-JS          | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Customer support   | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| E-commerce         | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Email & push       | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Font service       | 85.7%              | 100.0%          | 83.3%                | 83.3%             |
| Forms & scheduling | 100.0%             | 100.0%          | –                    | 0.0%              |
| Hosting platform   | 100.0%             | 89.7%           | 72.1%                | 79.5%             |
| Icon set           | 100.0%             | 100.0%          | 50.0%                | 100.0%            |
| JS library         | 100.0%             | 100.0%          | 97.9%                | 67.1%             |
| Monitoring         | 100.0%             | 100.0%          | 100.0%               | 81.0%             |
| Other              | –                  | –               | 0.0%                 | –                 |
| Payments           | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Paywall            | 100.0%             | 100.0%          | 100.0%               | 25.0%             |
| Reviews            | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Search engine      | 100.0%             | 100.0%          | 100.0%               | 45.5%             |
| Site generator     | 100.0%             | 100.0%          | 100.0%               | 66.7%             |
| UI framework       | 100.0%             | 100.0%          | 100.0%               | 92.5%             |
| UI widget          | 100.0%             | 100.0%          | 100.0%               | 44.4%             |
| Video player       | 100.0%             | 100.0%          | 75.0%                | 75.0%             |
| Web server         | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| Website builder    | 100.0%             | 100.0%          | 100.0%               | 100.0%            |
| WordPress plugin   | 100.0%             | 100.0%          | 100.0%               | 100.0%            |

## Prisharp: false positives

- Google Analytics (clerk.com, allbirds.com, bbc.com)
- Google Fonts (wired.com)

## Prisharp: false negatives

- Amazon S3 (webflow.com)
- Amazon Web Services (stripe.com, nike.com, webflow.com)

## Wappalyzer: false positives

- Ahrefs Web Analytics (v0.app)
- Amazon ALB (theverge.com)
- Amazon S3 (stripe.com, github.com, kyliecosmetics.com, v0.app)
- Amazon Web Services (github.com, kyliecosmetics.com, theverge.com, v0.app)
- Amazon Webstore (nike.com)
- Base UI (tailwindcss.com)
- Bootstrap (posthog.com, clerk.com, bbc.com)
- Campaign Manager 360 (notion.com, clerk.com, theverge.com, bbc.com, techcrunch.com, bolt.new, webflow.com)
- cdnjs (nike.com)
- Cloudflare (nike.com, theverge.com, wired.com)
- CUE (bbc.com)
- Font Awesome (bbc.com)
- Fourthwall (bbc.com)
- GitHub Pages (github.com)
- Google Analytics (stripe.com, clerk.com, allbirds.com, bbc.com)
- Google Fonts (vite.dev)
- Integral Ad Science (bbc.com)
- Kaltura (bbc.com)
- LazySizes (kyliecosmetics.com)
- Leafly (nextjs.org)
- Linkedin Insight Tag (gymshark.com, blog.cloudflare.com)
- Microsoft Advertising (figma.com)
- Monaco Editor (supabase.com, clerk.com)
- Naver Analytics (posthog.com)
- PyScript (webflow.com)
- reCAPTCHA (wired.com)
- SHE Media (theverge.com)
- Sign in with Google (wired.com)
- SWC (wired.com)
- Taboola (bbc.com)

## Wappalyzer: false negatives

- Ahrefs Web Analytics (ghost.org)
- Algolia (docs.astro.build, vite.dev, vuejs.org)
- Algolia DocSearch (docs.astro.build, vite.dev, vuejs.org)
- Algolia Insights (gymshark.com, kyliecosmetics.com)
- Amplitude (notion.com, allbirds.com)
- Audigent (theverge.com)
- Base UI (linear.app, notion.com, supabase.com, resend.com, bolt.new, v0.app)
- Blockthrough (theverge.com)
- Bombora (theverge.com)
- Brandmetrics (techcrunch.com)
- Campaign Manager 360 (nike.com)
- Clay (webflow.com)
- Clearbit (webflow.com)
- Cloudflare (linear.app, notion.com, allbirds.com)
- cmdk (supabase.com, resend.com, v0.app)
- Common Room (webflow.com)
- Contentful (github.com, gymshark.com)
- Coral (theverge.com)
- Day.js (figma.com, posthog.com, theguardian.com)
- detectIncognito (github.com)
- DOMPurify (v0.app)
- DotMetrics (wired.com)
- DoubleVerify (theverge.com, bbc.com)
- Dub (clerk.com, ghost.org, framer.com)
- Epsilon (theverge.com)
- Fastly (theverge.com)
- focus-visible (ikea.com)
- Fred (developer.mozilla.org)
- Fumadocs (nextjs.org)
- Google Ads (notion.com, clerk.com, kyliecosmetics.com, nike.com, theverge.com, bbc.com, techcrunch.com, wired.com, bolt.new, webflow.com)
- Google AdSense (bbc.com)
- Google API Client (wired.com)
- Google Cloud (linear.app)
- Google Fonts (vuejs.org)
- Google Reader Revenue Manager (wired.com)
- HubSpot Cookie Banner (bolt.new)
- HubSpot Forms (techcrunch.com)
- iframe-resizer (techcrunch.com)
- js-xss (ikea.com)
- JSON3 (figma.com, wired.com)
- jsrsasign (allbirds.com)
- KaTeX (v0.app)
- LiveRamp (theverge.com)
- Marketo Forms (webflow.com)
- Metadata.io (notion.com)
- Microsoft Advertising (supabase.com, gymshark.com)
- Next.js App Router (vercel.com, figma.com, supabase.com, clerk.com, resend.com, nextjs.org, tailwindcss.com, overreacted.io, v0.app)
- OneTrust (allbirds.com)
- Optable (theverge.com)
- PhotoSwipe (theverge.com)
- Radix UI (vercel.com, resend.com, react.dev)
- React (wired.com, smashingmagazine.com)
- React Aria (vercel.com, supabase.com)
- Rolldown (docs.astro.build, ikea.com)
- Rspack (clerk.com)
- RxJS (figma.com)
- Sentry (vercel.com)
- shadcn/ui (nextjs.org)
- ShopMy (kyliecosmetics.com)
- Sift (vercel.com)
- Snap Pixel (kyliecosmetics.com, nike.com, wired.com)
- Solid (allbirds.com)
- Sophi (wired.com)
- Sourcepoint (bbc.com, theguardian.com)
- Tailwind (vercel.com)
- Trackonomics (wired.com)
- Usercentrics (supabase.com)
- Vercel (notion.com, supabase.com, clerk.com, resend.com)
- Vercel Speed Insights (notion.com, clerk.com, v0.app)
- Vimeo (figma.com)
- Vite (docs.astro.build, allbirds.com, ikea.com, blog.cloudflare.com)
- Webpack (figma.com, supabase.com, react.dev, allbirds.com, gymshark.com, kyliecosmetics.com, nike.com, theverge.com, theguardian.com, techcrunch.com, wired.com, overreacted.io, smashingmagazine.com, bolt.new)
- X for Websites (theverge.com)
- Yahoo Ads (wired.com)
- Zephr (theverge.com)
- Zod (linear.app, github.com, clerk.com, resend.com, allbirds.com, theguardian.com, blog.cloudflare.com, bolt.new, v0.app)

## Unverified

- Adjust (theguardian.com)
- Afterpay (gymshark.com, kyliecosmetics.com)
- Akamai Bot Manager (nike.com)
- AngularJS (lovable.dev)
- Google Analytics (supabase.com)
- Loop Returns (gymshark.com)
- Preact (docs.astro.build, theguardian.com, wired.com, wordpress.org)
- reCAPTCHA (bbc.com)
- Segment (bolt.new)
- Supabase (supabase.com, bolt.new)
- TanStack Start (stripe.com)

## By site

### https://vercel.com/

| Technology         | Prisharp         | Wappalyzer | Verdict |
| ------------------ | ---------------- | ---------- | ------- |
| Next.js            | 16.6.0-canary.24 | ✓          | present |
| Next.js App Router | ✓                |            | present |
| Payload            | ✓                | ✓          | present |
| React              | ✓                | ✓          | present |
| Base UI            | ✓                | ✓          | present |
| Radix UI           | ✓                |            | present |
| React Aria         | ✓                |            | present |
| Tailwind           | ✓                |            | present |
| Vercel             | ✓                | ✓          | present |
| Vercel Analytics   | ✓                | ✓          | present |
| Sentry             | ✓                |            | present |
| Sift               | ✓                |            | present |

### https://stripe.com/

| Technology          | Prisharp | Wappalyzer | Verdict      |
| ------------------- | -------- | ---------- | ------------ |
| TanStack Start      | ✓        |            | unverified   |
| React               | ✓        | ✓          | present      |
| TanStack Router     | ✓        | ✓          | present      |
| Three.js            | 178      | 178        | present      |
| core-js             | 3.6.5    | 3.6.5      | present      |
| Nginx               | ✓        | ✓          | present      |
| Sentry              | ✓        | ✓          | present      |
| Amazon S3           |          | ✓          | absent       |
| Amazon Web Services |          | ✓          | present      |
| Cart Functionality  |          | ✓          | out of scope |
| Google Analytics    |          | ✓          | absent       |
| Open Graph          |          | ✓          | out of scope |
| Priority Hints      |          | ✓          | out of scope |

### https://linear.app/

| Technology        | Prisharp | Wappalyzer | Verdict      |
| ----------------- | -------- | ---------- | ------------ |
| Next.js           | 1.4.5    | 1.4.5      | present      |
| React             | ✓        | ✓          | present      |
| Motion            | ✓        | ✓          | present      |
| MobX              | ✓        | ✓          | present      |
| Zod               | ✓        |            | present      |
| Base UI           | ✓        |            | present      |
| styled-components | 6.1.24   | 6.1.24     | present      |
| Cloudflare        | ✓        |            | present      |
| Google Cloud      | ✓        |            | present      |
| PostHog           | ✓        | ✓          | present      |
| Sentry            | ✓        | ✓          | present      |
| Open Graph        |          | ✓          | out of scope |
| Priority Hints    |          | ✓          | out of scope |
| PWA               |          | ✓          | out of scope |

### https://github.com/

| Technology          | Prisharp | Wappalyzer | Verdict      |
| ------------------- | -------- | ---------- | ------------ |
| React Router        | 8        | 8          | present      |
| Contentful          | ✓        |            | present      |
| React               | ✓        | ✓          | present      |
| Lit                 | 1.4.1    | 1.4.1      | present      |
| Turbo               | ✓        | ✓          | present      |
| Three.js            | 148      | 148        | present      |
| GSAP                | 3.15.1   | ✓          | present      |
| Zod                 | ✓        |            | present      |
| detectIncognito     | ✓        |            | present      |
| Tailwind            | 4.3.5    | ✓          | present      |
| Amazon S3           |          | ✓          | absent       |
| Amazon Web Services |          | ✓          | absent       |
| GitHub Pages        |          | ✓          | absent       |
| Open Graph          |          | ✓          | out of scope |
| Priority Hints      |          | ✓          | out of scope |
| PWA                 |          | ✓          | out of scope |

### https://www.notion.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 16.4.6   | 16.4.6     | present      |
| React                 | ✓        | ✓          | present      |
| core-js               | 3.32.2   | 3.32.2     | present      |
| Base UI               | ✓        |            | present      |
| Tailwind              | ✓        | ✓          | present      |
| Turbopack             | ✓        | ✓          | present      |
| Vercel                | ✓        |            | present      |
| Cloudflare            | ✓        |            | present      |
| Google Analytics      | ✓        | GA4        | present      |
| Microsoft Clarity     | ✓        | ✓          | present      |
| Amplitude             | ✓        |            | present      |
| Naver Analytics       | ✓        | ✓          | present      |
| Statsig               | ✓        | 3.33.3     | present      |
| Sentry                | ✓        | ✓          | present      |
| Vercel Speed Insights | ✓        |            | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Facebook Pixel        | 2.9.451  | 2.9.451    | present      |
| LinkedIn Insight Tag  | ✓        | ✓          | present      |
| Microsoft Advertising | ✓        | ✓          | present      |
| Google Ads            | ✓        |            | present      |
| X Pixel               | ✓        | ✓          | present      |
| OpenAI Ads            | ✓        | ✓          | present      |
| Metadata.io           | ✓        |            | present      |
| Transcend             | ✓        | ✓          | present      |
| Campaign Manager 360  |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |

### https://www.figma.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 15.5.24  | 15.5.24    | present      |
| Next.js App Router    | ✓        |            | present      |
| Sanity                | ✓        | ✓          | present      |
| React                 | ✓        | ✓          | present      |
| Motion                | ✓        | ✓          | present      |
| Day.js                | ✓        |            | present      |
| RxJS                  | ✓        |            | present      |
| JSON3                 | ✓        |            | present      |
| Emotion               | ✓        | ✓          | present      |
| Webpack               | ✓        |            | present      |
| Netlify               | ✓        | ✓          | present      |
| Amazon Web Services   | ✓        | ✓          | present      |
| Amazon CloudFront     | ✓        | ✓          | present      |
| Sign in with Google   | ✓        | ✓          | present      |
| Statsig               | ✓        | 3.29.1     | present      |
| Sentry                | ✓        | ✓          | present      |
| Vimeo                 | ✓        |            | present      |
| HTTP/3                |          | ✓          | out of scope |
| Microsoft Advertising |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |
| PWA                   |          | ✓          | out of scope |

### https://supabase.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 16.5.1   | 16.5.1     | present      |
| Next.js App Router    | ✓        |            | present      |
| React                 | ✓        | ✓          | present      |
| Motion                | ✓        | ✓          | present      |
| cmdk                  | ✓        |            | present      |
| Base UI               | ✓        |            | present      |
| Radix UI              | ✓        | ✓          | present      |
| shadcn/ui             | ✓        | ✓          | present      |
| React Aria            | ✓        |            | present      |
| Tailwind              | 4.2.4    | ✓          | present      |
| Lucide                | ✓        | ✓          | present      |
| Webpack               | ✓        |            | present      |
| Vercel                | ✓        |            | present      |
| Google Analytics      | ✓        | GA4        | unverified   |
| PostHog               | ✓        | ✓          | present      |
| Sentry                | ✓        | ✓          | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Microsoft Advertising | ✓        |            | present      |
| Usercentrics          | ✓        |            | present      |
| Monaco Editor         |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| PostgreSQL            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |
| PWA                   |          | ✓          | out of scope |
| Supabase              |          | ✓          | unverified   |

### https://posthog.com/

| Technology      | Prisharp | Wappalyzer | Verdict      |
| --------------- | -------- | ---------- | ------------ |
| Gatsby          | 4.25.9   | 4.25.9     | present      |
| Strapi          | ✓        | ✓          | present      |
| React           | ✓        | ✓          | present      |
| Motion          | ✓        | ✓          | present      |
| core-js         | 3.45.1   | 3.45.1     | present      |
| Prism           | ✓        | ✓          | present      |
| Day.js          | ✓        |            | present      |
| Radix UI        | ✓        | ✓          | present      |
| Tailwind        | 3.4.17   | ✓          | present      |
| Webpack         | ✓        | ✓          | present      |
| Vercel          | ✓        | ✓          | present      |
| Cloudinary      | ✓        | ✓          | present      |
| PostHog         | ✓        | ✓          | present      |
| Bootstrap       |          | ✓          | absent       |
| Naver Analytics |          | ✓          | absent       |
| Open Graph      |          | ✓          | out of scope |
| Priority Hints  |          | ✓          | out of scope |
| PWA             |          | ✓          | out of scope |
| RSS             |          | ✓          | out of scope |

### https://clerk.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 16.4.6   | 16.4.6     | present      |
| Next.js App Router    | ✓        |            | present      |
| React                 | ✓        | ✓          | present      |
| Motion                | ✓        | ✓          | present      |
| Zod                   | ✓        |            | present      |
| Radix UI              | ✓        | ✓          | present      |
| React Aria            | ✓        | ✓          | present      |
| Tailwind              | ✓        | ✓          | present      |
| Turbopack             | ✓        | ✓          | present      |
| Rspack                | ✓        |            | present      |
| Vercel                | ✓        |            | present      |
| Clerk                 | 6.50.6   | ✓          | present      |
| Google Analytics      | ✓        | ✓          | absent       |
| PostHog               | ✓        | ✓          | present      |
| Dub                   | ✓        |            | present      |
| Vercel Speed Insights | ✓        |            | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| LinkedIn Insight Tag  | ✓        | ✓          | present      |
| Google Ads            | ✓        |            | present      |
| Reddit Pixel          | ✓        | ✓          | present      |
| X Pixel               | ✓        | ✓          | present      |
| Bootstrap             |          | ✓          | absent       |
| Campaign Manager 360  |          | ✓          | absent       |
| Monaco Editor         |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |
| RSS                   |          | ✓          | out of scope |

### https://resend.com/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| Next.js            | 16.5.0   | 16.5.0     | present      |
| Next.js App Router | ✓        |            | present      |
| React              | ✓        | ✓          | present      |
| Three.js           | 149      | 149        | present      |
| Motion             | ✓        | ✓          | present      |
| core-js            | 3.49.0   | 3.49.0     | present      |
| Prism              | ✓        | ✓          | present      |
| Zod                | ✓        |            | present      |
| cmdk               | ✓        |            | present      |
| Base UI            | ✓        |            | present      |
| Radix UI           | ✓        |            | present      |
| Tailwind           | ✓        | ✓          | present      |
| Turbopack          | ✓        | ✓          | present      |
| Vercel             | ✓        |            | present      |
| PostHog            | ✓        | ✓          | present      |
| Datadog            | 7.5.0    | ✓          | present      |
| Open Graph         |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://react.dev/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| Next.js            | 15.1.12  | 15.1.12    | present      |
| React              | ✓        | ✓          | present      |
| Radix UI           | ✓        |            | present      |
| Tailwind           | 3.4.1    | ✓          | present      |
| Webpack            | ✓        |            | present      |
| Vercel             | ✓        | ✓          | present      |
| Google Analytics   | ✓        | GA4        | present      |
| Google Tag Manager | ✓        | ✓          | present      |
| Algolia            | ✓        | ✓          | present      |
| Algolia DocSearch  | ✓        | ✓          | present      |
| Open Graph         |          | ✓          | out of scope |
| PWA                |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://nextjs.org/docs

| Technology         | Prisharp         | Wappalyzer | Verdict      |
| ------------------ | ---------------- | ---------- | ------------ |
| Next.js            | 16.6.0-canary.24 | ✓          | present      |
| Next.js App Router | ✓                |            | present      |
| Fumadocs           | ✓                |            | present      |
| React              | ✓                | ✓          | present      |
| Base UI            | ✓                | ✓          | present      |
| Radix UI           | ✓                | ✓          | present      |
| shadcn/ui          | ✓                |            | present      |
| React Aria         | ✓                | ✓          | present      |
| Tailwind           | ✓                | ✓          | present      |
| Turbopack          | ✓                | ✓          | present      |
| Vercel             | ✓                | ✓          | present      |
| Vercel Analytics   | ✓                | ✓          | present      |
| Leafly             |                  | ✓          | absent       |
| Open Graph         |                  | ✓          | out of scope |
| Priority Hints     |                  | ✓          | out of scope |

### https://docs.astro.build/

| Technology        | Prisharp | Wappalyzer | Verdict      |
| ----------------- | -------- | ---------- | ------------ |
| Astro             | 7.4.2    | 7.4.2      | present      |
| Starlight         | 0.42.7   | 0.42.7     | present      |
| Preact            | ✓        |            | unverified   |
| Vite              | ✓        |            | present      |
| Rolldown          | ✓        |            | present      |
| Cloudflare        | ✓        | ✓          | present      |
| Fathom            | ✓        | ✓          | present      |
| Algolia           | ✓        |            | present      |
| Algolia DocSearch | ✓        |            | present      |
| Open Graph        |          | ✓          | out of scope |

### https://tailwindcss.com/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| Next.js            | 16.2.6   | 16.2.6     | present      |
| Next.js App Router | ✓        |            | present      |
| React              | ✓        | ✓          | present      |
| Motion             | ✓        | ✓          | present      |
| Headless UI        | ✓        | ✓          | present      |
| Tailwind           | ✓        | ✓          | present      |
| Turbopack          | ✓        | ✓          | present      |
| Vercel             | ✓        | ✓          | present      |
| Cloudflare         | ✓        | ✓          | present      |
| Google Analytics   | ✓        | GA4        | present      |
| Google Tag Manager | ✓        | ✓          | present      |
| Algolia            | ✓        | ✓          | present      |
| Algolia DocSearch  | ✓        | ✓          | present      |
| Base UI            |          | ✓          | absent       |
| Open Graph         |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |
| PWA                |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://vite.dev/

| Technology        | Prisharp | Wappalyzer | Verdict      |
| ----------------- | -------- | ---------- | ------------ |
| VitePress         | 2.0.0    | ✓          | present      |
| Vue               | ✓        | ✓          | present      |
| Tailwind          | ✓        | ✓          | present      |
| Vite              | ✓        | ✓          | present      |
| Netlify           | ✓        | ✓          | present      |
| Algolia           | ✓        |            | present      |
| Algolia DocSearch | ✓        |            | present      |
| Google Fonts      |          | ✓          | absent       |
| Open Graph        |          | ✓          | out of scope |
| RSS               |          | ✓          | out of scope |

### https://developer.mozilla.org/

| Technology     | Prisharp | Wappalyzer | Verdict      |
| -------------- | -------- | ---------- | ------------ |
| Fred           | ✓        |            | present      |
| Lit            | 4.2.2    | 3.3.3      | present      |
| Google Cloud   | ✓        | ✓          | present      |
| Fastly         | ✓        | ✓          | present      |
| HTTP/3         |          | ✓          | out of scope |
| Priority Hints |          | ✓          | out of scope |
| PWA            |          | ✓          | out of scope |
| RSS            |          | ✓          | out of scope |
| Varnish        |          | 1.1        | out of scope |

### https://svelte.dev/

| Technology       | Prisharp | Wappalyzer | Verdict      |
| ---------------- | -------- | ---------- | ------------ |
| SvelteKit        | ✓        | ✓          | present      |
| Svelte           | 5        | ✓          | present      |
| Vite             | ✓        | ✓          | present      |
| Vercel           | ✓        | ✓          | present      |
| Vercel Analytics | ✓        | ✓          | present      |
| Priority Hints   |          | ✓          | out of scope |
| PWA              |          | ✓          | out of scope |

### https://vuejs.org/

| Technology        | Prisharp | Wappalyzer | Verdict      |
| ----------------- | -------- | ---------- | ------------ |
| VitePress         | 2.0.0    | ✓          | present      |
| Vue               | ✓        | ✓          | present      |
| Google Fonts      | ✓        |            | present      |
| Vite              | ✓        | ✓          | present      |
| Netlify           | ✓        | ✓          | present      |
| Fathom            | ✓        | ✓          | present      |
| Algolia           | ✓        |            | present      |
| Algolia DocSearch | ✓        |            | present      |
| Open Graph        |          | ✓          | out of scope |

### https://www.allbirds.com/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| Shopify            | ✓        | ✓          | present      |
| React              | ✓        | ✓          | present      |
| Vue                | 3.5.31   | ✓          | present      |
| Solid              | ✓        |            | present      |
| GSAP               | 3.14.2   | ✓          | present      |
| Motion             | ✓        | ✓          | present      |
| core-js            | 2.6.12   | 2.6.12     | present      |
| Zod                | ✓        |            | present      |
| jsrsasign          | ✓        |            | present      |
| Swiper             | ✓        | ✓          | present      |
| Tailwind           | ✓        | ✓          | present      |
| Google Fonts       | ✓        | ✓          | present      |
| Vite               | ✓        |            | present      |
| Webpack            | ✓        |            | present      |
| Cloudflare         | ✓        |            | present      |
| PayPal             | ✓        | ✓          | present      |
| Shop Pay           | ✓        | ✓          | present      |
| Apple Pay          | ✓        | ✓          | present      |
| Google Analytics   | ✓        | ✓          | absent       |
| Amplitude          | ✓        |            | present      |
| Datadog            | 6.22.0   | ✓          | present      |
| Google Tag Manager | ✓        | ✓          | present      |
| OneTrust           | ✓        |            | present      |
| Attentive          | ✓        | ✓          | present      |
| Open Graph         |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |

### https://www.gymshark.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 15.5.28  | 15.5.28    | present      |
| Contentful            | ✓        |            | present      |
| Shopify               | ✓        | ✓          | present      |
| Loop Returns          | ✓        | ✓          | unverified   |
| React                 | ✓        | ✓          | present      |
| core-js               | 3.32.2   | 3.32.2     | present      |
| Webpack               | ✓        |            | present      |
| Amazon Web Services   | ✓        | ✓          | present      |
| Amazon CloudFront     | ✓        | ✓          | present      |
| Afterpay              | ✓        | ✓          | unverified   |
| Google Analytics      | ✓        | ✓          | present      |
| mParticle             | ✓        | 2.3        | present      |
| Algolia Insights      | ✓        |            | present      |
| Dynamic Yield         | ✓        | ✓          | present      |
| Datadog               | 6.7.0    | ✓          | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Facebook Pixel        | 2.9.451  | 2.9.451    | present      |
| Microsoft Advertising | ✓        |            | present      |
| Algolia               | ✓        | ✓          | present      |
| OneTrust              | ✓        | ✓          | present      |
| Intercom              | ✓        | ✓          | present      |
| Braze                 | ✓        | ✓          | present      |
| Cart Functionality    |          | ✓          | out of scope |
| Linkedin Insight Tag  |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| PWA                   |          | ✓          | out of scope |

### https://kyliecosmetics.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Shopify               | ✓        | ✓          | present      |
| Nosto                 | ✓        | ✓          | present      |
| Global-e              | ✓        | ✓          | present      |
| Yotpo Loyalty         | ✓        | ✓          | present      |
| Vue                   | 3.5.38   | ✓          | present      |
| Lit                   | 4.2.2    | 3.3.3      | present      |
| core-js               | 2.6.12   | 2.6.12     | present      |
| Instant.page          | 5.2.0    | ✓          | present      |
| Swiper                | ✓        | ✓          | present      |
| Google Fonts          | ✓        | ✓          | present      |
| Webpack               | ✓        |            | present      |
| Cloudflare            | ✓        | ✓          | present      |
| jsDelivr              | ✓        | ✓          | present      |
| ip-api                | ✓        | ✓          | present      |
| PayPal                | ✓        | ✓          | present      |
| Venmo                 | ✓        | ✓          | present      |
| Klarna                | ✓        | ✓          | present      |
| Shop Pay              | ✓        | ✓          | present      |
| Apple Pay             | ✓        | ✓          | present      |
| Google Analytics      | ✓        | GA4        | present      |
| Treasure Data         | ✓        | 4.1.0      | present      |
| Algolia Insights      | ✓        |            | present      |
| AB Tasty              | ✓        | ✓          | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Facebook Pixel        | 2.9.451  | 2.9.451    | present      |
| TikTok Pixel          | ✓        | ✓          | present      |
| Microsoft Advertising | ✓        | ✓          | present      |
| Google Ads            | ✓        |            | present      |
| Pinterest Tag         | ✓        | ✓          | present      |
| Snap Pixel            | ✓        |            | present      |
| Reddit Pixel          | ✓        | ✓          | present      |
| ShopMy                | ✓        |            | present      |
| The Trade Desk        | ✓        | ✓          | present      |
| Campaign Manager 360  | ✓        | ✓          | present      |
| Rakuten Advertising   | ✓        | ✓          | present      |
| Firework              | ✓        | ✓          | present      |
| Forter                | ✓        | ✓          | present      |
| OneTrust              | ✓        | ✓          | present      |
| Yotpo                 | ✓        | ✓          | present      |
| Klaviyo Reviews       | ✓        | ✓          | present      |
| Bazaarvoice           | ✓        | ✓          | present      |
| Foursixty             | ✓        | ✓          | present      |
| Klaviyo               | ✓        | ✓          | present      |
| Attentive             | ✓        | ✓          | present      |
| Afterpay              |          | ✓          | unverified   |
| Amazon S3             |          | ✓          | absent       |
| Amazon Web Services   |          | ✓          | absent       |
| Cart Functionality    |          | ✓          | out of scope |
| HTTP/3                |          | ✓          | out of scope |
| LazySizes             |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |

### https://www.nike.com/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| Next.js               | 15.5.11  | 15.5.11    | present      |
| React                 | 18.3.1   | 18.3.1     | present      |
| core-js               | 3.47.0   | 3.47.0     | present      |
| Lodash                | 4.17.21  | 4.17.21    | present      |
| Radix UI              | ✓        | ✓          | present      |
| Bootstrap             | ✓        | ✓          | present      |
| Emotion               | ✓        | ✓          | present      |
| Webpack               | ✓        |            | present      |
| Akamai                | ✓        | ✓          | present      |
| Google Analytics      | ✓        | GA4        | present      |
| New Relic             | 1.325.1  | ✓          | present      |
| Akamai mPulse         | ✓        | ✓          | present      |
| Boomerang             | 1.792.20 | ✓          | present      |
| Zipkin                | ✓        | ✓          | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Amazon Ads            | ✓        | ✓          | present      |
| Facebook Pixel        | 2.9.451  | 2.9.451    | present      |
| TikTok Pixel          | ✓        | ✓          | present      |
| Microsoft Advertising | ✓        | ✓          | present      |
| Google Ads            | ✓        |            | present      |
| Pinterest Tag         | ✓        | ✓          | present      |
| Snap Pixel            | ✓        |            | present      |
| Reddit Pixel          | ✓        | ✓          | present      |
| OpenAI Ads            | ✓        | ✓          | present      |
| The Trade Desk        | ✓        | ✓          | present      |
| Campaign Manager 360  | ✓        |            | present      |
| Video.js              | ✓        | ✓          | present      |
| Kasada                | ✓        | ✓          | present      |
| Akamai Bot Manager    |          | ✓          | unverified   |
| Amazon Web Services   |          | ✓          | present      |
| Amazon Webstore       |          | ✓          | absent       |
| Cart Functionality    |          | ✓          | out of scope |
| cdnjs                 |          | ✓          | absent       |
| Cloudflare            |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |

### https://www.ikea.com/

| Technology    | Prisharp | Wappalyzer | Verdict      |
| ------------- | -------- | ---------- | ------------ |
| Astro         | ✓        | ✓          | present      |
| Svelte        | 5        | ✓          | present      |
| js-xss        | ✓        |            | present      |
| focus-visible | ✓        |            | present      |
| Vite          | ✓        |            | present      |
| Rolldown      | ✓        |            | present      |
| Cloudflare    | ✓        | ✓          | present      |
| Sentry        | ✓        | 9.12.0     | present      |
| OneTrust      | ✓        | ✓          | present      |
| HTTP/3        |          | ✓          | out of scope |
| Open Graph    |          | ✓          | out of scope |

### https://www.etsy.com/

| Technology | Prisharp | Wappalyzer | Verdict      |
| ---------- | -------- | ---------- | ------------ |
| Fastly     | ✓        | ✓          | present      |
| DataDome   | ✓        | ✓          | present      |
| HTTP/3     |          | ✓          | out of scope |
| Varnish    |          | 1.1        | out of scope |

### https://www.theverge.com/

| Technology           | Prisharp | Wappalyzer | Verdict      |
| -------------------- | -------- | ---------- | ------------ |
| Next.js              | 16.3.0   | 16.3.0     | present      |
| WordPress            | ✓        | ✓          | present      |
| WordPress Multisite  | ✓        | ✓          | present      |
| React                | ✓        | ✓          | present      |
| MobX                 | ✓        | ✓          | present      |
| core-js              | 3.36.1   | 3.36.1     | present      |
| PhotoSwipe           | ✓        |            | present      |
| X for Websites       | ✓        |            | present      |
| Headless UI          | ✓        | ✓          | present      |
| Tailwind             | ✓        | ✓          | present      |
| Turbopack            | ✓        | ✓          | present      |
| Webpack              | ✓        |            | present      |
| Fastly               | ✓        |            | present      |
| cdnjs                | ✓        | ✓          | present      |
| Google Analytics     | ✓        | GA4        | present      |
| Parse.ly             | 2.3.0    | ✓          | present      |
| Comscore             | ✓        | ✓          | present      |
| Sentry               | ✓        | ✓          | present      |
| Google Tag Manager   | ✓        | ✓          | present      |
| Google Publisher Tag | ✓        | ✓          | present      |
| Prebid.js            | 11.37.0  | 11.37.0    | present      |
| Amazon Ads           | ✓        | ✓          | present      |
| Facebook Pixel       | 2.9.451  | 2.9.451    | present      |
| Criteo               | ✓        | ✓          | present      |
| Google Ads           | ✓        |            | present      |
| Permutive            | ✓        | ✓          | present      |
| X Pixel              | ✓        | ✓          | present      |
| DoubleVerify         | ✓        |            | present      |
| LiveRamp             | ✓        |            | present      |
| Magnite              | ✓        | ✓          | present      |
| Blockthrough         | ✓        |            | present      |
| 33Across             | ✓        | ✓          | present      |
| Concert              | ✓        | ✓          | present      |
| Admiral              | ✓        | ✓          | present      |
| Optable              | ✓        |            | present      |
| Audigent             | ✓        |            | present      |
| Bombora              | ✓        |            | present      |
| Epsilon              | ✓        |            | present      |
| Zephr                | 1.9.1    |            | present      |
| reCAPTCHA            | ✓        | ✓          | present      |
| OneTrust             | ✓        | ✓          | present      |
| Coral                | ✓        |            | present      |
| Sailthru             | ✓        | ✓          | present      |
| Amazon ALB           |          | ✓          | absent       |
| Amazon Web Services  |          | ✓          | absent       |
| AppNexus             |          | ✓          | out of scope |
| Cloudflare           |          | ✓          | absent       |
| Campaign Manager 360 |          | ✓          | absent       |
| Index Exchange       |          | ✓          | out of scope |
| MySQL                |          | ✓          | out of scope |
| Open Graph           |          | ✓          | out of scope |
| OpenX                |          | ✓          | out of scope |
| PHP                  |          | ✓          | out of scope |
| Priority Hints       |          | ✓          | out of scope |
| PubMatic             |          | ✓          | out of scope |
| RSS                  |          | ✓          | out of scope |
| SHE Media            |          | ✓          | absent       |
| Tapad                |          | ✓          | out of scope |
| TripleLift           |          | ✓          | out of scope |
| Vox Media            |          | ✓          | out of scope |

### https://www.nytimes.com/

| Technology | Prisharp | Wappalyzer | Verdict |
| ---------- | -------- | ---------- | ------- |
| Fastly     | ✓        | ✓          | present |
| DataDome   | ✓        | ✓          | present |

### https://www.bbc.com/

| Technology           | Prisharp | Wappalyzer | Verdict      |
| -------------------- | -------- | ---------- | ------------ |
| Next.js              | 16.2.6   | 16.2.6     | present      |
| React                | ✓        | ✓          | present      |
| core-js              | 3.10.2   | 3.10.2     | present      |
| RequireJS            | 2.0.5    | 2.0.5      | present      |
| styled-components    | 6.1.19   | 6.1.19     | present      |
| Turbopack            | ✓        | ✓          | present      |
| Fastly               | ✓        | ✓          | present      |
| Google Analytics     | ✓        | ✓          | absent       |
| Chartbeat            | ✓        | ✓          | present      |
| Comscore             | ✓        | ✓          | present      |
| Cxense               | ✓        | ✓          | present      |
| mParticle            | ✓        | ✓          | present      |
| Optimizely           | ✓        | ✓          | present      |
| SpeedCurve           | ✓        | 4.5.3      | present      |
| Google Tag Manager   | ✓        | ✓          | present      |
| Google Publisher Tag | ✓        | ✓          | present      |
| Google Ads           | ✓        |            | present      |
| Permutive            | ✓        | ✓          | present      |
| DoubleVerify         | ✓        |            | present      |
| Google AdSense       | ✓        |            | present      |
| Piano                | ✓        | ✓          | present      |
| Sourcepoint          | ✓        |            | present      |
| Bootstrap            |          | ✓          | absent       |
| CUE                  |          | ✓          | absent       |
| Campaign Manager 360 |          | ✓          | absent       |
| Font Awesome         |          | ✓          | absent       |
| Fourthwall           |          | ✓          | absent       |
| HTTP/3               |          | ✓          | out of scope |
| Integral Ad Science  |          | ✓          | absent       |
| Kaltura              |          | ✓          | absent       |
| Open Graph           |          | ✓          | out of scope |
| Priority Hints       |          | ✓          | out of scope |
| PWA                  |          | ✓          | out of scope |
| reCAPTCHA            |          | ✓          | unverified   |
| Taboola              |          | ✓          | absent       |
| Varnish              |          | 1.1        | out of scope |

### https://www.theguardian.com/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| Svelte             | 5        | ✓          | present      |
| Preact             | ✓        | ✓          | unverified   |
| core-js            | 3.10.2   | 3.10.2     | present      |
| Day.js             | ✓        |            | present      |
| Zod                | ✓        |            | present      |
| Emotion            | ✓        | ✓          | present      |
| Webpack            | ✓        |            | present      |
| Adjust             | ✓        | ✓          | unverified   |
| Sourcepoint        | ✓        |            | present      |
| Cart Functionality |          | ✓          | out of scope |
| HTTP/3             |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |
| PWA                |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://techcrunch.com/

| Technology           | Prisharp    | Wappalyzer | Verdict      |
| -------------------- | ----------- | ---------- | ------------ |
| WordPress            | 7.1.5       | 7.1.5      | present      |
| Yoast SEO            | ✓           | ✓          | present      |
| Preact               | ✓           | ✓          | present      |
| jQuery               | 3.7.1       | 3.7.1      | present      |
| jQuery Migrate       | 3.4.1       | 3.4.1      | present      |
| core-js              | 3.38.0      | 3.38.0     | present      |
| web-vitals           | 4           | 4          | present      |
| Twemoji              | ✓           | ✓          | present      |
| iframe-resizer       | ✓           |            | present      |
| Webpack              | ✓           |            | present      |
| Cloudflare           | ✓           | ✓          | present      |
| WordPress VIP        | ✓           | ✓          | present      |
| unpkg                | ✓           | ✓          | present      |
| Google Analytics     | ✓           | GA4        | present      |
| Microsoft Clarity    | 0.8.82-beta | ✓          | present      |
| HubSpot Analytics    | ✓           | ✓          | present      |
| Parse.ly             | 2.3.0       | ✓          | present      |
| Comscore             | ✓           | ✓          | present      |
| Google Tag Manager   | ✓           | ✓          | present      |
| Google Publisher Tag | ✓           | ✓          | present      |
| Facebook Pixel       | 2.9.451     | 2.9.451    | present      |
| LinkedIn Insight Tag | ✓           | ✓          | present      |
| Google Ads           | ✓           |            | present      |
| Admiral              | ✓           | ✓          | present      |
| Brandmetrics         | ✓           |            | present      |
| LiveIntent           | ✓           | ✓          | present      |
| Cloudflare Turnstile | ✓           | ✓          | present      |
| reCAPTCHA            | ✓           | ✓          | present      |
| Funding Choices      | ✓           | ✓          | present      |
| HubSpot Forms        | ✓           |            | present      |
| Sailthru             | ✓           | ✓          | present      |
| Amazon Ads           |             | ✓          | out of scope |
| Bidmatic             |             | 1.3.4      | out of scope |
| Campaign Manager 360 |             | ✓          | absent       |
| HTTP/3               |             | ✓          | out of scope |
| Index Exchange       |             | ✓          | out of scope |
| MySQL                |             | ✓          | out of scope |
| Open Graph           |             | ✓          | out of scope |
| PHP                  |             | ✓          | out of scope |
| Priority Hints       |             | ✓          | out of scope |
| PubMatic             |             | ✓          | out of scope |
| RSS                  |             | ✓          | out of scope |

### https://www.wired.com/

| Technology                    | Prisharp | Wappalyzer | Verdict      |
| ----------------------------- | -------- | ---------- | ------------ |
| React                         | ✓        |            | present      |
| Preact                        | ✓        | ✓          | unverified   |
| Lit                           | 4.0.6    | 3.1.4      | present      |
| core-js                       | 3.35.1   | 3.35.1     | present      |
| web-vitals                    | ✓        | ✓          | present      |
| JSON3                         | ✓        |            | present      |
| Google API Client             | ✓        |            | present      |
| styled-components             | 6.3.8    | 6.3.8      | present      |
| Google Fonts                  | ✓        |            | absent       |
| Webpack                       | ✓        |            | present      |
| Parcel                        | ✓        | ✓          | present      |
| Amazon Web Services           | ✓        | ✓          | present      |
| Amazon CloudFront             | ✓        | ✓          | present      |
| cdnjs                         | ✓        | ✓          | present      |
| Google Analytics              | ✓        | GA4        | present      |
| Snowplow                      | ✓        | ✓          | present      |
| Parse.ly                      | 2.3.0    | ✓          | present      |
| Comscore                      | ✓        | ✓          | present      |
| Treasure Data                 | ✓        | 2.2.0      | present      |
| DotMetrics                    | ✓        |            | present      |
| Boomerang                     | ✓        | ✓          | present      |
| Google Tag Manager            | ✓        | ✓          | present      |
| Google Publisher Tag          | ✓        | ✓          | present      |
| Prebid.js                     | 11.55.0  | 11.55.0    | present      |
| Amazon Ads                    | ✓        | ✓          | present      |
| Facebook Pixel                | 2.9.451  | 2.9.451    | present      |
| TikTok Pixel                  | ✓        | ✓          | present      |
| LinkedIn Insight Tag          | ✓        | ✓          | present      |
| Microsoft Advertising         | ✓        | ✓          | present      |
| Google Ads                    | ✓        |            | present      |
| Snap Pixel                    | ✓        |            | present      |
| Reddit Pixel                  | ✓        | ✓          | present      |
| Permutive                     | ✓        | ✓          | present      |
| X Pixel                       | ✓        | ✓          | present      |
| Integral Ad Science           | ✓        | ✓          | present      |
| The Trade Desk                | ✓        | ✓          | present      |
| Campaign Manager 360          | ✓        | ✓          | present      |
| Rokt                          | ✓        | ✓          | present      |
| Skimlinks                     | ✓        | ✓          | present      |
| Yahoo Ads                     | ✓        |            | present      |
| Trackonomics                  | ✓        |            | present      |
| Sophi                         | ✓        |            | present      |
| Google Reader Revenue Manager | ✓        |            | present      |
| Firework                      | ✓        | ✓          | present      |
| FingerprintJS                 | ✓        | ✓          | present      |
| Gladly                        | ✓        | ✓          | present      |
| Wunderkind                    | ✓        | ✓          | present      |
| Sailthru                      | ✓        | ✓          | present      |
| Cloudflare                    |          | ✓          | absent       |
| Sign in with Google           |          | ✓          | absent       |
| HTTP/3                        |          | ✓          | out of scope |
| Index Exchange                |          | ✓          | out of scope |
| Open Graph                    |          | ✓          | out of scope |
| OpenX                         |          | ✓          | out of scope |
| Priority Hints                |          | ✓          | out of scope |
| PubMatic                      |          | ✓          | out of scope |
| reCAPTCHA                     |          | ✓          | absent       |
| RSS                           |          | ✓          | out of scope |
| Magnite                       |          | ✓          | out of scope |
| SWC                           |          | ✓          | absent       |
| TripleLift                    |          | ✓          | out of scope |

### https://wordpress.org/news/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| WordPress          | 7.3      | 7.3        | present      |
| Jetpack            | ✓        | ✓          | present      |
| Preact             | ✓        | ✓          | unverified   |
| Nginx              | ✓        | ✓          | present      |
| Google Analytics   | ✓        | GA4        | present      |
| Google Tag Manager | ✓        | ✓          | present      |
| MySQL              |          | ✓          | out of scope |
| Open Graph         |          | ✓          | out of scope |
| PHP                |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://ghost.org/

| Technology           | Prisharp | Wappalyzer | Verdict      |
| -------------------- | -------- | ---------- | ------------ |
| Hugo                 | 0.119.0  | 0.119.0    | present      |
| Alpine.js            | 3.10.0   | 3.10.0     | present      |
| Tailwind             | 4.3.5    | ✓          | present      |
| Netlify              | ✓        | ✓          | present      |
| Plausible            | ✓        | ✓          | present      |
| Ahrefs Web Analytics | ✓        |            | present      |
| Dub                  | ✓        |            | present      |
| FirstPromoter        | ✓        | ✓          | present      |
| Open Graph           |          | ✓          | out of scope |

### https://blog.cloudflare.com/

| Technology               | Prisharp | Wappalyzer | Verdict      |
| ------------------------ | -------- | ---------- | ------------ |
| Astro                    | ✓        | ✓          | present      |
| EmDash                   | ✓        | ✓          | present      |
| React                    | ✓        | ✓          | present      |
| Zod                      | ✓        |            | present      |
| Radix UI                 | ✓        | ✓          | present      |
| Tailwind                 | 4.3.3    | ✓          | present      |
| Vite                     | ✓        |            | present      |
| Cloudflare               | ✓        | ✓          | present      |
| Cloudflare Web Analytics | ✓        | ✓          | present      |
| Cloudflare Zaraz         | ✓        | ✓          | present      |
| OneTrust                 | ✓        | ✓          | present      |
| HTTP/3                   |          | ✓          | out of scope |
| Linkedin Insight Tag     |          | ✓          | absent       |
| Open Graph               |          | ✓          | out of scope |
| Priority Hints           |          | ✓          | out of scope |
| RSS                      |          | ✓          | out of scope |

### https://overreacted.io/

| Technology         | Prisharp         | Wappalyzer | Verdict      |
| ------------------ | ---------------- | ---------- | ------------ |
| Next.js            | 15.4.0-canary.23 | ✓          | present      |
| Next.js App Router | ✓                |            | present      |
| React              | ✓                | ✓          | present      |
| Tailwind           | 3.3.5            | ✓          | present      |
| Webpack            | ✓                |            | present      |
| Cloudflare         | ✓                | ✓          | present      |
| Plausible          | ✓                | ✓          | present      |
| HTTP/3             |                  | ✓          | out of scope |
| Open Graph         |                  | ✓          | out of scope |
| Priority Hints     |                  | ✓          | out of scope |
| RSS                |                  | ✓          | out of scope |

### https://www.smashingmagazine.com/

| Technology         | Prisharp | Wappalyzer | Verdict      |
| ------------------ | -------- | ---------- | ------------ |
| React              | ✓        |            | present      |
| Webpack            | ✓        |            | present      |
| Netlify            | ✓        | ✓          | present      |
| Google Analytics   | ✓        | ✓          | present      |
| Google Tag Manager | ✓        | ✓          | present      |
| Open Graph         |          | ✓          | out of scope |
| Priority Hints     |          | ✓          | out of scope |
| PWA                |          | ✓          | out of scope |
| RSS                |          | ✓          | out of scope |

### https://lovable.dev/

| Technology           | Prisharp | Wappalyzer | Verdict      |
| -------------------- | -------- | ---------- | ------------ |
| Cloudflare           | ✓        | ✓          | present      |
| Cloudflare Turnstile | ✓        | ✓          | present      |
| AngularJS            |          | ✓          | unverified   |
| HTTP/3               |          | ✓          | out of scope |

### https://bolt.new/

| Technology            | Prisharp | Wappalyzer | Verdict      |
| --------------------- | -------- | ---------- | ------------ |
| React Router          | 7.18.7   | 7.18.7     | present      |
| React                 | ✓        | ✓          | present      |
| Motion                | ✓        | ✓          | present      |
| core-js               | 3.32.2   | 3.32.2     | present      |
| Zod                   | ✓        |            | present      |
| Base UI               | ✓        |            | present      |
| Radix UI              | ✓        | ✓          | present      |
| UnoCSS                | ✓        | ✓          | present      |
| Goober                | ✓        | ✓          | present      |
| Google Fonts          | ✓        | ✓          | present      |
| Webpack               | ✓        |            | present      |
| Cloudflare            | ✓        | ✓          | present      |
| Sign in with Google   | ✓        | ✓          | present      |
| Google Analytics      | ✓        | GA4        | present      |
| HubSpot Analytics     | ✓        | ✓          | present      |
| Mixpanel              | ✓        | ✓          | present      |
| LaunchDarkly          | ✓        | ✓          | present      |
| Sentry                | ✓        | ✓          | present      |
| Google Tag Manager    | ✓        | ✓          | present      |
| Facebook Pixel        | 2.9.451  | 2.9.451    | present      |
| TikTok Pixel          | ✓        | ✓          | present      |
| LinkedIn Insight Tag  | ✓        | ✓          | present      |
| Microsoft Advertising | ✓        | ✓          | present      |
| Google Ads            | ✓        |            | present      |
| Reddit Pixel          | ✓        | ✓          | present      |
| X Pixel               | ✓        | ✓          | present      |
| HubSpot Cookie Banner | ✓        |            | present      |
| Campaign Manager 360  |          | ✓          | absent       |
| Open Graph            |          | ✓          | out of scope |
| PostgreSQL            |          | ✓          | out of scope |
| Priority Hints        |          | ✓          | out of scope |
| PWA                   |          | ✓          | out of scope |
| Segment               |          | ✓          | unverified   |
| Supabase              |          | ✓          | unverified   |

### https://v0.app/

| Technology            | Prisharp         | Wappalyzer | Verdict      |
| --------------------- | ---------------- | ---------- | ------------ |
| Next.js               | 16.6.0-canary.24 | ✓          | present      |
| Next.js App Router    | ✓                |            | present      |
| React                 | ✓                | ✓          | present      |
| Motion                | ✓                | ✓          | present      |
| KaTeX                 | ✓                |            | present      |
| Zod                   | ✓                |            | present      |
| DOMPurify             | 3.4.17           |            | present      |
| cmdk                  | ✓                |            | present      |
| Base UI               | ✓                |            | present      |
| Radix UI              | ✓                | ✓          | present      |
| shadcn/ui             | ✓                | ✓          | present      |
| Tailwind              | ✓                | ✓          | present      |
| Turbopack             | ✓                | ✓          | present      |
| Vercel                | ✓                | ✓          | present      |
| Pusher                | 7.0.3            | ✓          | present      |
| Vercel Analytics      | ✓                | ✓          | present      |
| Vercel Speed Insights | ✓                |            | present      |
| Ahrefs Web Analytics  |                  | ✓          | absent       |
| Amazon S3             |                  | ✓          | absent       |
| Amazon Web Services   |                  | ✓          | absent       |
| Open Graph            |                  | ✓          | out of scope |
| Priority Hints        |                  | ✓          | out of scope |
| PWA                   |                  | ✓          | out of scope |

### https://www.framer.com/

| Technology           | Prisharp | Wappalyzer | Verdict      |
| -------------------- | -------- | ---------- | ------------ |
| Framer               | ✓        | ✓          | present      |
| Shopify              | ✓        | ✓          | present      |
| React                | ✓        | ✓          | present      |
| Motion               | ✓        | ✓          | present      |
| Google Fonts         | ✓        | ✓          | present      |
| Sign in with Google  | ✓        | ✓          | present      |
| Google Analytics     | ✓        | ✓          | present      |
| HubSpot Analytics    | ✓        | ✓          | present      |
| Dub                  | ✓        |            | present      |
| Google Tag Manager   | ✓        | ✓          | present      |
| LinkedIn Insight Tag | ✓        | ✓          | present      |
| OpenAI Ads           | ✓        | ✓          | present      |
| HTTP/3               |          | ✓          | out of scope |
| Open Graph           |          | ✓          | out of scope |
| Priority Hints       |          | ✓          | out of scope |

### https://webflow.com/

| Technology              | Prisharp | Wappalyzer | Verdict      |
| ----------------------- | -------- | ---------- | ------------ |
| Webflow                 | ✓        | 1.6.0      | present      |
| jQuery                  | 3.5.1    | 3.5.1      | present      |
| Three.js                | 128      | 128        | present      |
| GSAP                    | 3.15.0   | 3.15.0     | present      |
| core-js                 | 3.32.2   | 3.32.2     | present      |
| Swiper                  | 11.2.10  | ✓          | present      |
| Jetboost                | ✓        | ✓          | present      |
| Google Fonts            | ✓        | ✓          | present      |
| Webpack                 | ✓        | ✓          | present      |
| Cloudflare              | ✓        | ✓          | present      |
| cdnjs                   | ✓        | ✓          | present      |
| jsDelivr                | ✓        | ✓          | present      |
| Google Hosted Libraries | ✓        | ✓          | present      |
| Sign in with Google     | ✓        | ✓          | present      |
| Google Analytics        | ✓        | GA4        | present      |
| Marketo                 | ✓        | 165        | present      |
| Clearbit                | ✓        |            | present      |
| Clay                    | ✓        |            | present      |
| Common Room             | ✓        |            | present      |
| Intellimize             | ✓        | ✓          | present      |
| Google Tag Manager      | ✓        | ✓          | present      |
| Facebook Pixel          | 2.9.451  | 2.9.451    | present      |
| LinkedIn Insight Tag    | ✓        | ✓          | present      |
| Microsoft Advertising   | ✓        | ✓          | present      |
| Google Ads              | ✓        |            | present      |
| Reddit Pixel            | ✓        | ✓          | present      |
| PartnerStack            | ✓        | ✓          | present      |
| StackAdapt              | ✓        | ✓          | present      |
| reCAPTCHA               | ✓        | ✓          | present      |
| Transcend               | ✓        | ✓          | present      |
| Qualified               | ✓        | ✓          | present      |
| Marketo Forms           | ✓        |            | present      |
| Amazon S3               |          | ✓          | present      |
| Amazon Web Services     |          | ✓          | present      |
| Campaign Manager 360    |          | ✓          | absent       |
| HTTP/3                  |          | ✓          | out of scope |
| Open Graph              |          | ✓          | out of scope |
| Priority Hints          |          | ✓          | out of scope |
| PyScript                |          | ✓          | absent       |
| Python                  |          | ✓          | out of scope |
