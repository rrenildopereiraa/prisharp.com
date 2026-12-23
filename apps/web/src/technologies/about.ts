/**
 * What each technology with a page of its own is, in a sentence or two. This
 * list decides which have one: the 50 on the most top sites in the crawl of
 * December 2026. An address stays once it's published, so a technology that
 * drops out of the 50 keeps its page.
 */
export const ABOUT: Record<string, string> = {
	"google-tag-manager":
		"Google's tag manager. A site adds one script, and analytics, ads and other tags are then set up from a dashboard, without changing the site's code.",
	"google-analytics":
		"Google's web analytics service. It records visits, where they come from and what people do on a site.",
	cloudflare:
		"A network that sits between a site and its visitors. It caches files close to the visitor, filters attacks and answers for the site's domain, and can also host sites and code.",
	jquery:
		"A JavaScript library from 2006 for finding and changing elements on a page, handling events, animating and loading data, with one interface for every browser.",
	"core-js":
		"A library of polyfills: it adds newer JavaScript features to browsers that lack them. Build tools such as Babel often include it for the developer.",
	webpack:
		"A build tool that bundles a site's JavaScript, styles and other files into the ones the browser loads.",
	react:
		"A JavaScript library for building user interfaces out of components. It was created at Facebook, now Meta, and has belonged to the React Foundation since 2026. Next.js and other frameworks are built on it.",
	"google-fonts":
		"Google's free library of open source fonts, which a site can load from Google's servers with one stylesheet.",
	nginx:
		"An open source web server, also used as a reverse proxy and load balancer in front of other servers.",
	"facebook-pixel":
		"Meta's tracking script for Facebook and Instagram ads, now named the Meta Pixel. It reports what people do on a site after seeing an ad, and builds audiences for new ones.",
	tailwind:
		"A CSS framework of small utility classes, such as flex and pt-4, written in the HTML. Its build keeps only the classes a site uses.",
	"google-ads":
		"Google's advertising platform. Its tag on a site measures which visits and purchases came from an ad, and lets the advertiser reach those visitors again.",
	aws: "Amazon's cloud platform, with servers, storage, databases and other services that sites and apps run on.",
	"cloudflare-web-analytics":
		"Cloudflare's web analytics. It counts visits and measures how fast pages load, without cookies.",
	cloudfront:
		"Amazon's content delivery network. It keeps copies of a site's files in locations around the world and serves each visitor from a near one.",
	"font-awesome":
		"An icon set, delivered as a font or as SVG, with icons for interfaces and the logos of many brands.",
	"microsoft-ads":
		"Microsoft's advertising platform, for ads on Bing and its partners. Its tag on a site measures what people do after clicking an ad.",
	onetrust:
		"A privacy platform. On a site it shows the cookie banner, keeps each visitor's choice and holds back scripts until they agree.",
	nextjs:
		"A React framework from Vercel. It renders pages on the server or ahead of time, and handles routing, images and data loading.",
	jsdelivr:
		"A free content delivery network for open source files. It serves packages from npm and files from GitHub.",
	swiper:
		"A JavaScript slider for touch screens, used for carousels, galleries and slideshows.",
	wordpress:
		"An open source content management system written in PHP. Themes decide how a site looks, and plugins add features to it.",
	"google-publisher-tag":
		"The script publishers use to show ads from Google Ad Manager. It defines the ad slots on a page and asks for the ads to fill them.",
	bootstrap:
		"An open source CSS framework, first made at Twitter, with a grid, ready-made components and JavaScript for menus, dialogs and carousels.",
	sentry:
		"An error monitoring service. Its script reports the errors and slow pages visitors run into, with what led up to them.",
	"linkedin-insight":
		"LinkedIn's tracking script for its ads. It measures what people do on a site after an ad, and reports the jobs, companies and industries of its visitors in groups.",
	"microsoft-clarity":
		"Microsoft's free analytics tool. It records sessions and draws heatmaps of where people click and scroll.",
	turnstile:
		"Cloudflare's check for bots, an alternative to a CAPTCHA. Most visitors pass it without solving a puzzle.",
	preact:
		"A small alternative to React with the same way of writing components.",
	dayjs:
		"A small JavaScript library for reading, changing and showing dates and times, with an interface like Moment.js.",
	vue: "A JavaScript framework for building user interfaces out of components, created by Evan You. Nuxt is built on it.",
	akamai:
		"A content delivery network and security company. It serves a site's files from servers close to the visitor and filters attacks.",
	"nextjs-app-router":
		"The newer of the two routers in Next.js, in the app folder. It uses React Server Components, which render on the server and send the browser less JavaScript.",
	cdnjs:
		"A free content delivery network for open source JavaScript and CSS libraries, run with Cloudflare.",
	"jquery-ui":
		"A set of interface widgets, effects and interactions built on jQuery, such as date pickers, tabs and dragging.",
	vite: "A build tool and development server created by Evan You, the author of Vue. It works with Vue, React, Svelte and others.",
	"funding-choices":
		"Google's messages for publishers, now part of Privacy & messaging in AdSense and Ad Manager. It asks for consent to cookies, and asks people with an ad blocker to allow ads.",
	apache:
		"An open source web server from the Apache Software Foundation, first released in 1995.",
	yoast:
		"A WordPress plugin for search engine optimization. It writes a page's title, description and structured data, and builds the sitemap.",
	lit: "A small library, started at Google, for building web components, which are custom HTML elements that work in any framework.",
	"jquery-migrate":
		"A script that restores features removed from newer versions of jQuery, so older code keeps working. WordPress includes it.",
	"campaign-manager-360":
		"Google's ad server for advertisers and agencies, part of Google Marketing Platform. It delivers ads and measures them across sites.",
	"reddit-pixel":
		"Reddit's tracking script for its ads. It reports what people do on a site after seeing an ad on Reddit.",
	criteo:
		"An advertising company known for retargeting: showing people ads for products they looked at on another site.",
	radix:
		"A library of accessible React components without styles, such as dialogs, menus and tooltips. shadcn/ui is built on it.",
	rxjs: "A JavaScript library for working with events and other values that arrive over time, as streams called observables. Angular depends on it.",
	slick: "A carousel plugin for jQuery, by Ken Wheeler.",
	prebid:
		"An open source script for header bidding: it asks several ad exchanges for a price at once, before the page asks its ad server for an ad.",
	recaptcha:
		"Google's check that a visitor is a person and not a bot, either with a challenge or with a score in the background.",
	"amazon-ads":
		"Amazon's advertising services. On a site, its scripts bring bids from Amazon for the ad space, or measure what people do after an ad.",
};
