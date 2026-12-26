import type { Numbers } from "./numbers";

/**
 * A page's headings, as you'd tell a friend. Each is picked by the numbers
 * under it, so it's true of every technology it can show for.
 */

/** 1952 as "1,952". */
export const number = (value: number) => value.toLocaleString("en");

export const sitesOf = (count: number) =>
	count === 1 ? "1 site" : `${number(count)} sites`;

/** A share in whole percent, or "under 1%". */
export const percent = (part: number, of: number) => {
	const value = of ? (100 * part) / of : 0;
	return value > 0 && value < 1 ? "<1%" : `${Math.round(value)}%`;
};

/** One of a category, as a heading calls it. */
const ONE: Record<string, string> = {
	"Ads & tags": "ad and tag tool",
	Analytics: "analytics tool",
	"App framework": "app framework",
	"Bot protection": "bot protection",
	"Build tool": "build tool",
	"Component library": "component library",
	"Cookie consent": "cookie consent tool",
	"Font service": "font service",
	"Hosting platform": "hosting platform",
	"Icon set": "icon set",
	Monitoring: "monitoring tool",
	"UI widget": "UI widget",
	"Web server": "web server",
};
export const one = (category: string) => ONE[category] ?? category;

/** Categories a site is said to be made of: a React site, a WordPress site. */
const MADE = ["UI framework", "App framework", "CMS", "CSS framework"];

const PLACES = [
	"",
	"second ",
	"third ",
	"fourth ",
	"fifth ",
	"sixth ",
	"seventh ",
	"eighth ",
	"ninth ",
	"tenth ",
];

/** How many of a technology's sites, as a heading starts. */
export function many(share: number) {
	if (share >= 0.95) return "Almost every";
	if (share > 0.5) return "Most";
	if (share >= 0.25) return "Loads of";
	if (share >= 0.1) return "Plenty of";
	return "Some";
}
const sites = (share: number, name: string) =>
	`${many(share)} ${name} ${share >= 0.95 ? "site" : "sites"}`;
const use = (share: number) => (share >= 0.95 ? "uses" : "use");

type Tech = { name: string; category: string };
type Name = (id: string) => string;

export type Heading = {
	title: string;
	/** The parts of the title in the accent color, in order. */
	mark: string[];
	note?: string;
};

export function ranking(tech: Tech, page: Numbers, name: Name): Heading {
	const { category } = tech;
	const note = `Share of sites using each ${one(category)}, by how popular the site is`;
	if (page.part) {
		const of = name(page.part.of);
		const share = page.count / page.part.count;
		return {
			title: `${sites(share, of)} ${use(share)} ${tech.name}`,
			mark: [of, tech.name],
			note,
		};
	}
	const place = page.place ?? 1;
	return {
		title:
			place === 1
				? `${tech.name} is the ${one(category)} most people use`
				: `${tech.name} is the ${PLACES[place - 1] ?? `${place}th `}most used ${one(category)}`,
		mark: [tech.name],
		note,
	};
}

export function first(
	tech: Tech,
	page: Numbers,
	known: string[],
	examples: string[],
): Heading {
	const note = `The most visited sites that use ${tech.name}`;
	if (page.top100 >= 8) {
		return {
			title: MADE.includes(tech.category)
				? `You probably used a ${tech.name} site today`
				: `You probably used a site with ${tech.name} today`,
			mark: [tech.name],
			note,
		};
	}
	// the names people know, else the best placed sites
	const names = known.length >= 3 ? known : examples;
	return {
		title: `${names[0]}, ${names[1]} and ${names[2]} use ${tech.name}`,
		mark: [tech.name],
		note,
	};
}

export function endings(tech: Tech, page: Numbers): Heading {
	const [top] = page.endings;
	return {
		title: `${tech.name} is most popular on .${top.end} domains`,
		mark: [tech.name, `.${top.end}`],
	};
}

export function split(tech: Tech, page: Numbers, name: Name): Heading {
	const parts = page.split ?? [];
	// the heading is about the biggest thing built on it, whole
	const child = parts.at(-1)?.id as string;
	const count =
		page.count - (parts.find((part) => part.kind === "not")?.count ?? 0);
	const only = parts.find((part) => part.kind === "only")?.count ?? 0;
	const share = (count - only) / page.count;
	return {
		title: `${sites(share, tech.name)} ${use(share)} ${name(child)}`,
		mark: [tech.name, name(child)],
	};
}

/** Two shares, of the top sites and of the smaller ones, side by side. */
export function sizes(tech: Tech, top: number, small: number): Heading {
	return {
		title:
			top >= small * 1.25
				? `Big sites use ${tech.name} more than small ones`
				: small >= top * 1.25
					? `Small sites use ${tech.name} more than big ones`
					: `Big and small sites use ${tech.name} about as much`,
		mark: [tech.name],
	};
}

export function also(tech: Tech, page: Numbers, name: Name): Heading {
	const [top] = page.also;
	const share = top.count / page.count;
	return {
		title: `${sites(share, tech.name)} also ${use(share)} ${name(top.id)}`,
		mark: [tech.name, name(top.id)],
		note: "Other tools found on the same sites",
	};
}

export const companies = (tech: Tech): Heading => ({
	title: `See what big companies use with ${tech.name}`,
	mark: [tech.name],
});
