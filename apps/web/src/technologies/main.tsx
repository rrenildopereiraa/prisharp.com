import { StrictMode, useContext, type ReactNode } from "react";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";
import { count } from "virtual:catalog";
import { crawl, logos, pages, type TechPage } from "virtual:catalog/pages";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Logo, LogosContext } from "@/components/logo";
import { TooltipProvider } from "@/components/tooltip";
import { slug } from "@/docs/category";
import { CARD, Code, Heading, LINK, Text } from "@/docs/layout";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { INDEX, number, pageOf, share } from "./head";
import "../styles.css";

const MONTH = new Intl.DateTimeFormat("en", {
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});
const VISITED = MONTH.format(new Date(crawl.sites.to));

const QUIET =
	"as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** A technology's logo, or its first letter when it has none. */
function Picture({ tech, size }: { tech: TechPage; size: string }) {
	const files = useContext(LogosContext);
	const icon = tech.icon ?? tech.id;
	if (icon in files) return <Logo name={icon} className={`fs:0 ${size}`} />;
	return (
		<span
			aria-hidden="true"
			className={`d:f ai:c jc:c fs:0 bg:well c:hint ff:sans ${size}`}
		>
			{tech.name[0]}
		</span>
	);
}

function Section({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="d:f fd:c g:4">
			<Heading>{title}</Heading>
			{children}
		</section>
	);
}

/** How many of one list's sites show it. */
function Share({
	shown,
	of,
	label,
}: {
	shown: number;
	of: number;
	label: string;
}) {
	return (
		<li className={`${CARD} fg:1`}>
			<span className="ff:sans fs:4xl lh:1">{share(shown, of)}</span>
			<span className="fs:sm c:hint lh:5">
				{number(shown)} of {number(of)} {label}
			</span>
		</li>
	);
}

/** Links to other technologies' pages, with the sites each shows on. */
function Links({
	list,
	category = false,
}: {
	list: TechPage[];
	/** Says each one's category, where they differ. */
	category?: boolean;
}) {
	return (
		<ul className="m:0 p:0 sst:none btw:1 btc:line">
			{list.map((tech) => (
				<li key={tech.id} className="bbw:1 bbc:line">
					<a
						href={tech.path}
						className="d:f ai:c g:3 py:3 px:2 fs:sm c:label td:none h:bg:raised h:c:accent fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus"
					>
						<Picture tech={tech} size="w:5 h:5" />
						<span className="fg:1 min-w:0 ow:bw">{tech.name}</span>
						{category && (
							<span className="d:none c:hint @sm:d:i">{tech.category}</span>
						)}
						<span className="w:16 ta:r c:hint">
							{share(tech.top, crawl.sites.opened)}
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

/** Where the numbers come from, and what they leave out. */
function Source() {
	return (
		<Text>
			Prisharp opened the home pages of the top {number(crawl.sites.sites)}{" "}
			sites of the{" "}
			<a href={crawl.url} className={LINK}>
				Tranco list
			</a>
			, a public ranking, in {VISITED}, and of {number(crawl.sample.sites)}{" "}
			smaller sites drawn at random from lower in it. The shares are of the
			sites that opened. Only the home page was read, so a technology used on a
			site's other pages is not counted.
		</Text>
	);
}

function Technology({ tech }: { tech: TechPage }) {
	const site = new URL(tech.website).hostname.replace(/^www\./, "");
	const related = pages.filter(
		(other) => other.category === tech.category && other.id !== tech.id,
	);
	return (
		<>
			<header className="d:f fd:c g:5">
				<div className="d:f ai:c g:4">
					<Picture tech={tech} size="w:12 h:12" />
					<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
						{tech.name}
					</h1>
				</div>
				<p className="m:0 fs:md c:hint lh:5">{tech.about}</p>
				<p className="d:f fw:w g:4 m:0 fs:sm">
					<a
						href={`/docs/technologies/?t=${tech.id}#${slug(tech.category)}`}
						className={LINK}
					>
						{tech.category}
					</a>
					<a href={tech.website} className={`d:if ai:c g:1 ${LINK}`}>
						{site}
						<IconArrowUpRight aria-hidden="true" className="w:4 h:4" />
					</a>
				</p>
			</header>

			<Section title={`How many sites use ${tech.name}?`}>
				<ul className="m:0 p:0 sst:none d:f fd:c g:3 @sm:fd:r">
					<Share shown={tech.top} of={crawl.sites.opened} label="top sites" />
					<Share
						shown={tech.small}
						of={crawl.sample.opened}
						label="smaller sites"
					/>
				</ul>
				<Text>
					On the top sites, {tech.name} is number {tech.rank} of the {count}{" "}
					technologies Prisharp detects.
				</Text>
				<Source />
			</Section>

			<Section title={`How to tell if a site uses ${tech.name}`}>
				<Text>
					{tech.evidence.length === 1
						? "Prisharp looks for this when a page loads:"
						: tech.evidence.some((line) => line.weak)
							? "Prisharp looks for these when a page loads. One is enough, unless it says it needs a second:"
							: "Prisharp looks for these when a page loads, and one is enough:"}
				</Text>
				<ul className="m:0 p:0 sst:none btw:1 btc:line">
					{tech.evidence.map(({ kind, text, weak }) => (
						<li
							key={`${kind} ${text}`}
							className="d:f fd:c g:2 py:3 bbw:1 bbc:line @sm:fd:r @sm:g:4"
						>
							<span className="w:28 fs:0 fs:sm c:hint">{kind}</span>
							<span className="fg:1 min-w:0">
								<Code>{text}</Code>
							</span>
							{weak && (
								<span className="fs:0 fs:sm c:hint">needs a second trace</span>
							)}
						</li>
					))}
				</ul>
				{tech.implies.length > 0 && (
					<Text>
						A site with {tech.name} also shows{" "}
						{new Intl.ListFormat("en").format(tech.implies)}, which comes with
						it.
					</Text>
				)}
				<Text>
					The{" "}
					<a href="/docs/browsers/" className={LINK}>
						free browser extension
					</a>{" "}
					checks any page you open, and shows what it found.
				</Text>
			</Section>

			{related.length > 0 && (
				<Section title={`Also in ${tech.category}`}>
					<Links list={related} />
				</Section>
			)}

			<a href={INDEX} className={QUIET}>
				The {pages.length} most used technologies
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</>
	);
}

function Index() {
	return (
		<>
			<header className="d:f fd:c g:3">
				<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
					The most used technologies on the web
				</h1>
				<p className="m:0 fs:md c:hint lh:5">
					The {pages.length} that show on the most of{" "}
					{number(crawl.sites.opened)} top sites, with the share of them that
					use each.
				</p>
			</header>
			<Links list={pages} category />
			<Source />
			<a href="/docs/technologies/" className={QUIET}>
				All {count} technologies Prisharp detects
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</>
	);
}

function Technologies() {
	const dark = useDark();
	const tech = pageOf(location.pathname);
	return (
		<DarkContext.Provider value={dark}>
			<LogosContext.Provider value={logos}>
				<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
					<Band>
						<Header />
					</Band>
					<main className="d:f fd:c fg:1">
						<Band grow>
							<article className="d:f fd:c g:12 max-w:160 py:10 px:4 @md:py:14 @md:px:8">
								{tech ? <Technology tech={tech} /> : <Index />}
							</article>
						</Band>
					</main>
					<Band last>
						<Footer />
					</Band>
				</div>
			</LogosContext.Provider>
		</DarkContext.Provider>
	);
}

export const page = mount(
	<StrictMode>
		<TooltipProvider>
			<Technologies />
		</TooltipProvider>
	</StrictMode>,
);
