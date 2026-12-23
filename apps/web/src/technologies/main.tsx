import { StrictMode, type ReactNode } from "react";
import { IconArrowRight } from "@tabler/icons-react";
import { SkulletProvider } from "skullet/react";
import { count } from "virtual:catalog";
import {
	crawl,
	logos,
	numbers,
	pages,
	type TechPage,
} from "virtual:catalog/pages";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { LogosContext } from "@/components/logo";
import { TooltipProvider } from "@/components/tooltip";
import { LINK, Text } from "@/docs/layout";
import { SKELETON } from "@/docs/skeleton";
import { mount } from "@/mount";
import { DarkContext, useDark } from "@/theme";
import { Mark } from "./board";
import { day, number, pageOf, share } from "./head";
import type { Drawn } from "./numbers";
import { Technology } from "./technology";
import "../styles.css";

const VISITED = day(crawl.sites.to);

const QUIET =
	"as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** Links to technologies' pages, with the share of sites each shows on. */
function Links({ list, className }: { list: TechPage[]; className: string }) {
	return (
		<ul className={`m:0 p:0 sst:none btc:line ${className}`}>
			{list.map((tech) => (
				<li key={tech.id} className="bbw:1 bbc:line">
					<a
						href={tech.path}
						className="d:f ai:c g:3 py:3 px:2 fs:sm c:label td:none h:bg:raised h:c:accent fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus"
					>
						<Mark id={tech.id} className="w:5 h:5" />
						<span className="fg:1 min-w:0 ow:bw">{tech.name}</span>
						<span className="d:none c:hint @sm:d:i">{tech.category}</span>
						<span className="w:16 ta:r c:hint">
							{share(tech.top, crawl.sites.opened)}
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}

/** Every page, most used first: down one column, then on in a second. */
function Ranking() {
	const half = Math.ceil(pages.length / 2);
	return (
		<div className="d:g @lg:gtc:2 @lg:cg:12">
			<Links list={pages.slice(0, half)} className="btw:1" />
			<Links list={pages.slice(half)} className="@lg:btw:1" />
		</div>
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
			, a public ranking, on {VISITED}, and of {number(crawl.sample.sites)}{" "}
			smaller sites drawn at random from lower in it, on {day(crawl.sample.to)}.
			The shares are of the sites that opened, and addresses that lead to the
			same site count once. Only the home page was read, so a technology used on
			a site's other pages is not counted.
		</Text>
	);
}

function Index() {
	return (
		<>
			<header className="d:f fd:c g:3">
				<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
					The most used technologies on the web
				</h1>
				<p className="m:0 max-w:160 fs:md c:hint lh:5">
					The {pages.length} that show on the most of{" "}
					{number(crawl.sites.opened)} top sites, with the share of them that
					use each.
				</p>
			</header>
			<Ranking />
			<div className="max-w:160">
				<Source />
			</div>
			<a href="/docs/technologies/" className={QUIET}>
				All {count} technologies Prisharp detects
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</>
	);
}

/** One band of a page, across the width a board needs. */
function Page({ children }: { children: ReactNode }) {
	return (
		<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
			<Band>
				<Header />
			</Band>
			<main className="d:f fd:c fg:1">{children}</main>
			<Band last>
				<Footer />
			</Band>
		</div>
	);
}

function Technologies({ page }: { page?: Drawn }) {
	const dark = useDark();
	const tech = pageOf(location.pathname);
	return (
		<DarkContext.Provider value={dark}>
			<LogosContext.Provider value={logos}>
				{tech && page ? (
					<Technology tech={tech} page={page} />
				) : (
					<Page>
						<Band grow>
							<article className="d:f fd:c g:12 py:10 px:4 @md:py:14 @md:px:8">
								<Index />
							</article>
						</Band>
					</Page>
				)}
			</LogosContext.Provider>
		</DarkContext.Provider>
	);
}

/** An address's page, with the numbers it draws. */
export const draw = (page?: Drawn) => (
	<StrictMode>
		<SkulletProvider mode="system" theme={SKELETON}>
			<TooltipProvider>
				<Technologies page={page} />
			</TooltipProvider>
		</SkulletProvider>
	</StrictMode>
);

// the text the HTML came with stays until the page's numbers are here
if (!import.meta.env.SSR) {
	const tech = pageOf(location.pathname);
	const loading = tech ? numbers[tech.id]() : undefined;
	void Promise.resolve(loading).then((module) => mount(draw(module?.page)));
}
