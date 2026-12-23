import { useContext, useRef, useState, type ReactNode } from "react";
import {
	IconArrowRight,
	IconArrowUpRight,
	IconFlag,
} from "@tabler/icons-react";
import { crawl, pages, type TechPage } from "virtual:catalog/pages";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import Threads from "@/components/threads";
import Button from "@/components/ui/button";
import { slug } from "@/docs/category";
import { Code, LINK } from "@/docs/layout";
import { DarkContext } from "@/theme";
import { Board, everySite, Mark } from "./board";
import { day, INDEX } from "./head";
import type { Numbers } from "./numbers";
import { reportOf } from "./report";
import {
	FOCUS,
	Open,
	SiteDrawer,
	sitesOfPage,
	type List,
	type Site,
} from "./sites";
import { number, percent } from "./words";

const VISITED = day(crawl.sites.to);
const BUTTON = "h:10 px:4 g:2 fs:sm us:none";

/** One band of the page, as wide as the board needs. */
function Wide({
	children,
	className = "",
	last = false,
}: {
	children: ReactNode;
	className?: string;
	last?: boolean;
}) {
	return (
		<div className={last ? "" : "bbw:1 bbc:line"}>
			<div
				className={`p:r w:100% max-w:300 mx:auto @md:blw:1 @md:brw:1 @md:blc:line @md:brc:line ${className}`}
			>
				{children}
			</div>
		</div>
	);
}

function Title({ children }: { children: ReactNode }) {
	return (
		<h2 data-title className="m:0 ff:sans fw:400 fs:3xl lh:2">
			{children}
		</h2>
	);
}

/** What it is, and the traces that give it away. */
function Tell({ tech }: { tech: TechPage }) {
	const weak = tech.evidence.some((line) => line.weak);
	return (
		<section className="d:f fd:c g:5 min-w:0">
			<Title>How to tell if a site uses {tech.name}</Title>
			<p className="m:0 c:hint lh:6">
				{tech.evidence.length === 1
					? "Prisharp looks for this when a page loads:"
					: weak
						? "Prisharp looks for these when a page loads. One is enough, unless it says it needs a second:"
						: "Prisharp looks for these when a page loads, and one is enough:"}
			</p>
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
				<p className="m:0 c:hint lh:6">
					A site with {tech.name} also shows{" "}
					{new Intl.ListFormat("en").format(tech.implies)}, which comes with it.
				</p>
			)}
			<p className="m:0 c:hint lh:6">
				The{" "}
				<a href="/docs/browsers/" className={LINK}>
					free browser extension
				</a>{" "}
				checks any page you open, and shows what it found.
			</p>
		</section>
	);
}

/** Other pages: those of its category, or its neighbors by use when it has none. */
function Others({ tech }: { tech: TechPage }) {
	const alike = pages.filter(
		(other) => other.category === tech.category && other.id !== tech.id,
	);
	const at = pages.indexOf(tech);
	const others =
		alike.length > 0
			? alike
			: pages
					.slice(Math.max(0, at - 3), at + 4)
					.filter((other) => other.id !== tech.id);
	return (
		<section className="d:f fd:c g:5 min-w:0">
			<Title>
				{alike.length > 0
					? `More from ${tech.category}`
					: `About as popular as ${tech.name}`}
			</Title>
			<ul className="m:0 p:0 sst:none btw:1 btc:line">
				{others.map((other) => (
					<li key={other.id} data-row className="bbw:1 bbc:line">
						<a
							href={other.path}
							className={`d:f ai:c g:3 py:3 fs:sm c:label td:none h:c:accent ${FOCUS}`}
						>
							<Mark id={other.id} className="w:6 h:6" />
							<span className="fg:1 min-w:0 ow:bw">{other.name}</span>
							<span className="c:hint">
								{percent(other.top, crawl.sites.opened)}
							</span>
						</a>
					</li>
				))}
			</ul>
			<a
				href={INDEX}
				className={`as:fs d:if ai:c g:1 fs:sm c:hint td:none h:c:accent ${FOCUS}`}
			>
				The {pages.length} most used technologies
				<IconArrowRight aria-hidden="true" className="w:4 h:4" />
			</a>
		</section>
	);
}

/** A technology's page: what it is, its numbers, and how to tell it's there. */
export function Technology({ tech, page }: { tech: TechPage; page: Numbers }) {
	const dark = useContext(DarkContext);
	const [list, setList] = useState<List | null>(null);
	const [shown, setShown] = useState(false);
	const [rows, setRows] = useState<{ ids: string[]; sites: Site[] } | null>(
		null,
	);
	const [host, setHost] = useState<HTMLElement | null>(null);
	const asked = useRef(false);
	const load = () => {
		if (asked.current) return;
		asked.current = true;
		sitesOfPage(tech.id).then(setRows, () => {
			// asked again by the next list that opens
			asked.current = false;
		});
	};
	const open = (next: List) => {
		load();
		setList(next);
		setShown(true);
	};
	const site = new URL(tech.website).hostname.replace(/^www\./, "");
	return (
		<Open.Provider value={open}>
			<div
				ref={setHost}
				className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label"
			>
				<Wide>
					<Header />
				</Wide>
				<main className="d:f fd:c fg:1">
					<Wide className="d:f o:h">
						<div className="d:f fd:c @md:fd:r @md:ai:c g:6 @md:g:8 fg:1 min-w:0 py:10 px:4 @md:px:8">
							<Mark
								id={tech.id}
								className="w:20 h:20 @md:w:28 @md:h:28 fs:5xl"
							/>
							<div className="fg:1 min-w:0">
								<h1
									data-title
									className="m:0 ff:sans fw:400 fs:5xl @md:fs:7xl lh:1 ow:bw"
								>
									{tech.name}
								</h1>
								<p className="m:0 mt:3 ff:sans fs:3xl lh:3">
									<a
										href={`/docs/technologies/?t=${tech.id}#${slug(tech.category)}`}
										className={`c:hint td:none h:c:accent ${FOCUS}`}
									>
										{tech.category}
									</a>
								</p>
								<p className="m:0 mt:4 max-w:140 fs:sm c:hint lh:6">
									{tech.about}
								</p>
								<div className="d:f fw:w g:2 mt:5">
									<Button
										shape="none"
										className={BUTTON}
										onClick={() => open(everySite(tech, page))}
									>
										See all {number(page.count)} sites
									</Button>
									<Button
										shape="none"
										variant="secondary"
										nativeButton={false}
										render={<a href={tech.website} />}
										className={`${BUTTON} max-w:100%`}
									>
										<span className="min-w:0 o:h to:e ws:nw">{site}</span>
										<IconArrowUpRight aria-hidden="true" className="w:4 h:4" />
									</Button>
								</div>
							</div>
						</div>
						<div
							aria-hidden="true"
							className="d:none @lg:d:b p:r fs:0 w:100 o:h blw:1 blc:line us:none"
						>
							<div className="p:a t:0 l:0 w:100% h:100%">
								<Threads color={dark ? "#8394ff" : "#2b44ff"} angle={60} />
							</div>
						</div>
					</Wide>
					<Wide className="p:4 @md:p:8">
						<Board tech={tech} page={page} />
						<div className="d:f fw:w ai:c jc:sb g:4 mt:8 fs:sm c:hint lh:6">
							<p className="m:0 max-w:180">
								<strong className="fw:500 c:label">Updated {VISITED}.</strong>{" "}
								From the home pages of {number(page.total)} sites, opened from
								the {number(crawl.sites.sites)} most visited addresses of the{" "}
								<a href={crawl.url} className={LINK}>
									Tranco list
								</a>
								. Addresses that lead to the same site count once.
							</p>
							<Button
								shape="none"
								variant="secondary"
								nativeButton={false}
								render={<a href={reportOf(tech.name)} />}
								className={BUTTON}
							>
								<IconFlag aria-hidden="true" className="w:4 h:4" />
								Something wrong?
							</Button>
						</div>
					</Wide>
					<Wide className="d:g g:12 py:12 px:4 @md:px:8 @lg:gtc:2">
						<Tell tech={tech} />
						<Others tech={tech} />
					</Wide>
				</main>
				<Wide last>
					<Footer />
				</Wide>
				{host && (
					<SiteDrawer
						list={list}
						rows={rows}
						name={tech.name}
						visited={VISITED}
						container={host}
						open={shown}
						onOpenChange={setShown}
					/>
				)}
			</div>
		</Open.Provider>
	);
}
