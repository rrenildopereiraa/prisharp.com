/**
 * The technologies with a page of their own under /technologies/, by id, and
 * what each is. A page's address stays once published, so an id is added here
 * and not taken out when its count changes.
 */
export const ABOUT: Record<string, string> = {
	"google-tag-manager":
		"Google Tag Manager is a tool that loads other scripts on a site, such as analytics and ads, from one container. A team changes what it loads in Google's dashboard, without changing the site's code.",
	"google-analytics":
		"Google Analytics is Google's service for measuring a site's visits: how many people come, from where, and what they do there. Its current version is Google Analytics 4.",
	cloudflare:
		"Cloudflare is a network that sits between a site and its visitors. It serves copies of files from places near the visitor, filters attacks, and also runs code and hosts sites.",
	jquery:
		"jQuery is a JavaScript library from 2006 for finding and changing elements on a page, handling events and requesting data. Many WordPress themes and plugins load it.",
	"core-js":
		"core-js is a JavaScript library of polyfills: it adds newer features of the language to browsers that don't have them. Build tools such as Babel often include it.",
	webpack:
		"Webpack is a build tool that packs a site's JavaScript, styles and other files into bundles for the browser. Next.js and many other frameworks have been built on it.",
	react:
		"React is a JavaScript library for building interfaces out of components. It was first released in 2013 by Facebook, now Meta, and frameworks such as Next.js are built on it.",
	"google-fonts":
		"Google Fonts is a free library of open source fonts. A site can load them from Google's servers with one line of code.",
	nginx:
		"Nginx is an open source web server. It sends a site's files to visitors, and also works as a reverse proxy and load balancer in front of other servers.",
	"facebook-pixel":
		"Facebook Pixel, now named Meta Pixel, is a script that tells Meta what visitors do on a site, so ads on Facebook and Instagram can be measured and aimed.",
	tailwind:
		"Tailwind CSS is a CSS framework of small utility classes, such as flex and pt-4, that are combined in a page's HTML instead of written as separate styles.",
	"google-ads":
		"Google Ads is Google's advertising service. On a site, its tag records what people do after they click an ad, such as a purchase or a sign-up.",
	aws: "Amazon Web Services is Amazon's cloud. It rents out servers, storage, databases and other services that sites and apps run on.",
	"cloudflare-web-analytics":
		"Cloudflare Web Analytics measures a site's visits and loading times without cookies. Sites that use Cloudflare can turn it on without adding a script themselves.",
	cloudfront:
		"Amazon CloudFront is the content delivery network of Amazon Web Services. It serves a site's files from servers near each visitor.",
	"font-awesome":
		"Font Awesome is a set of icons that sites load as a font or as SVG images. It has a free set and a paid one.",
	"microsoft-advertising":
		"Microsoft Advertising is the service behind the ads on Bing and other Microsoft products. On a site, its UET tag records what people do after they click an ad.",
	onetrust:
		"OneTrust is a privacy platform. On a site, it shows the cookie banner and records which cookies each visitor accepts.",
	nextjs:
		"Next.js is a framework for building sites and apps with React, made by Vercel. It can draw pages on the server or ahead of time, as well as in the browser.",
	jsdelivr:
		"jsDelivr is a free content delivery network for open source files. Sites load libraries published on npm and GitHub from it.",
	swiper:
		"Swiper is a JavaScript library for sliders and carousels that respond to touch.",
	wordpress:
		"WordPress is an open source content management system, first released in 2003. It is used for blogs, company sites and shops, and is extended with themes and plugins.",
	"google-publisher-tag":
		"Google Publisher Tag is the script publishers use to show ads managed in Google Ad Manager on their pages.",
	bootstrap:
		"Bootstrap is an open source CSS framework with a grid and ready-made components, such as buttons and menus. It was first released by Twitter in 2011.",
	sentry:
		"Sentry is a service that records errors and slow pages. On a site, its script reports what goes wrong in the visitor's browser to the site's developers.",
	"linkedin-insight-tag":
		"LinkedIn Insight Tag is a script that measures what visitors from LinkedIn's ads do on a site, and lets the site show ads to its visitors on LinkedIn.",
	"microsoft-clarity":
		"Microsoft Clarity is a free analytics service that records visits and draws heatmaps, to show where people click and scroll.",
	turnstile:
		"Cloudflare Turnstile checks that a visitor is a person and not a bot, usually without a puzzle to solve. Sites use it in place of a CAPTCHA.",
	preact:
		"Preact is a small JavaScript library with the same way of working as React. It is used where file size matters, and inside many widgets that load on other sites.",
	dayjs:
		"Day.js is a small JavaScript library for reading, changing and showing dates and times. It works much like Moment.js, an older library.",
	vue: "Vue is an open source JavaScript framework for building interfaces out of components, created by Evan You and first released in 2014. Nuxt is built on it.",
	akamai:
		"Akamai is a content delivery network and security company. It serves sites' files from servers around the world and filters attacks and bots.",
	"nextjs-app-router":
		"The App Router is the newer of the two ways to build pages in Next.js. It arrived in version 13 and is based on React's server components.",
	cdnjs:
		"cdnjs is a free content delivery network for open source JavaScript and CSS libraries, run with Cloudflare.",
	"jquery-ui":
		"jQuery UI is a set of interface pieces built on jQuery, such as date pickers, dialogs and dragging.",
	vite: "Vite is a build tool and development server for web projects, created by Evan You. It is the default choice of frameworks such as Vue, SvelteKit and Astro.",
	"funding-choices":
		"Funding Choices is Google's tool for publishers to ask visitors for consent to cookies and ads, and to ask people to turn off an ad blocker. It is now part of Google's Privacy & messaging.",
	apache:
		"Apache HTTP Server is an open source web server, first released in 1995 and maintained by the Apache Software Foundation.",
	yoast:
		"Yoast SEO is a WordPress plugin that helps a site show up in search engines. It writes the titles, descriptions and structured data search engines read.",
	lit: "Lit is a small JavaScript library from Google for building web components, which work in any page or framework.",
	"jquery-migrate":
		"jQuery Migrate is a script that keeps older jQuery code working with newer versions of jQuery. WordPress includes it.",
	"campaign-manager-360":
		"Campaign Manager 360 is Google's tool for advertisers and agencies to serve and measure ads across many sites. It was earlier named DoubleClick.",
	"reddit-pixel":
		"Reddit Pixel is a script that tells Reddit what visitors do on a site, so ads on Reddit can be measured and aimed.",
	criteo:
		"Criteo is an advertising company known for retargeting: showing people ads for products they looked at on another site.",
	radix:
		"Radix UI is an open source set of React components without styles, such as dialogs and menus, with keyboard and screen reader support built in. shadcn/ui is built on it.",
	rxjs: "RxJS is a JavaScript library for working with streams of events and data over time. Angular uses it.",
	slick:
		"Slick is a carousel plugin for jQuery, used for image sliders and rotating banners.",
	prebid:
		"Prebid.js is an open source script for header bidding: it asks several ad exchanges for bids on a page's ad space at once, before the ad is chosen.",
	recaptcha:
		"reCAPTCHA is Google's service for telling people from bots on forms and sign-ins, with a checkbox, a picture puzzle or a score in the background.",
	"amazon-ads":
		"Amazon Ads is Amazon's advertising business. On publishers' sites, its script lets Amazon bid for the ad space.",
	"google-adsense":
		"Google AdSense is a service that places Google's ads on a site and pays its owner a share of what they earn.",
	php: "PHP is a programming language that runs on the server, first released in 1995. WordPress, Drupal and Laravel are written in it.",
};
