// The popup's groups: each a card in the list, holding the categories named
// here. Every category belongs to one group (test/popup/groups.test.js).

export const groups = [
	{
		name: "Code",
		categories: [
			"App framework",
			"Site generator",
			"Server framework",
			"Language",
			"UI framework",
			"JS library",
			"UI widget",
			"Code editor",
			"Component library",
			"CSS framework",
			"CSS-in-JS",
			"Icon set",
			"Font service",
			"Build tool",
		],
	},
	{
		name: "Content",
		categories: [
			"Website builder",
			"CMS",
			"E-commerce",
			"WordPress plugin",
			"AI builder",
		],
	},
	{
		name: "Hosting",
		categories: ["Hosting platform", "CDN", "Web server", "Backend"],
	},
	{
		name: "Features",
		categories: [
			"Payments",
			"Paywall",
			"Search engine",
			"Video player",
			"Maps",
			"Customer support",
			"Comments",
			"Product tours",
			"Hiring",
			"Reviews",
			"Translation",
			"Accessibility",
		],
	},
	{
		name: "Analytics",
		categories: ["Analytics", "A/B testing", "Monitoring"],
	},
	{
		name: "Marketing",
		categories: ["Ads & tags", "Forms & scheduling", "Email & push"],
	},
	{
		name: "Protection",
		categories: ["Authentication", "Bot protection", "Cookie consent"],
	},
];

/** What was found, by group: only the groups that hold something, each in the order it was given. */
export const grouped = (found) =>
	groups
		.map(({ name, categories }) => ({
			name,
			techs: found.filter((tech) => categories.includes(tech.category)),
		}))
		.filter(({ techs }) => techs.length > 0);
