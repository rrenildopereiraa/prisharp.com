import { createContext, useContext, useDeferredValue, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { Skeleton } from "skullet/react";
import { siteLists, tools } from "virtual:catalog/pages";
import { FRAMED_BAR, FRAMED_LIST, useLines } from "@/components/frame";
import { Logo } from "@/components/logo";
import Button from "@/components/ui/button";
import Drawer from "@/components/ui/drawer";
import Field from "@/components/ui/field";
import type { SiteRow } from "./numbers";
import { reportOf } from "./report";
import { number, sitesOf } from "./words";

export const FOCUS = "fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** A site of the crawl, as a list shows it. */
export type Site = {
	/** Its address, or its ending with the dot when it isn't named. */
	host: string;
	rank: number;
	has: (id: string) => boolean;
};

/** A number's list: what it's called, and which of the page's sites it holds. */
export type List = { title: string; of: (site: Site) => boolean };

/** Opens the list of the sites behind a number. */
export const Open = createContext<(list: List) => void>(() => {});
export const useOpen = () => useContext(Open);

type Rows = { ids: string[]; sites: Site[] };
const sitesFrom = (ids: string[], rows: SiteRow[]): Rows => ({
	ids,
	sites: rows.map(([host, rank, on]) => ({
		host,
		rank,
		has: (id) => {
			const at = ids.indexOf(id);
			return at >= 0 && Math.floor(on / 2 ** at) % 2 === 1;
		},
	})),
});

/** Loads a page's sites, the first time a list is opened or about to be. */
const loaded = new Map<string, Promise<Rows>>();
export function sitesOfPage(id: string) {
	const known = loaded.get(id);
	if (known) return known;
	const loading = siteLists[id]().then((module) =>
		sitesFrom(module.ids, module.sites),
	);
	loaded.set(id, loading);
	return loading;
}

/** The sites behind a number, most visited first, with a search. */
function SiteList({ sites, ids }: Rows) {
	const [query, setQuery] = useState("");
	const [shown, setShown] = useState(60);
	const text = useDeferredValue(query.trim().toLowerCase());
	const named = sites.filter((site) => !site.host.startsWith("."));
	const hits = text ? named.filter((site) => site.host.includes(text)) : named;
	const left = sites.length - named.length;
	// a tool that every one of them has says nothing beside each
	const marks = ids.filter(
		(id) => tools[id] && !sites.every((site) => site.has(id)),
	);
	return (
		<div data-sitelist className="d:f fd:c g:3">
			<Field
				aria-label="Search these sites"
				className="w:100%"
				placeholder="Search, like netflix"
				shape="none"
				icon={<IconSearch aria-hidden="true" className="w:4 h:4" />}
				value={query}
				onChange={(event: { target: { value: string } }) => {
					setQuery(event.target.value);
					setShown(60);
				}}
			/>
			<p role="status" className="m:0 fs:xs c:hint">
				{text ? `${sitesOf(hits.length)} with “${text}”` : "Most visited first"}
			</p>
			<ol className="m:0 p:0 sst:none btw:1 btc:line">
				{hits.slice(0, shown).map((site) => (
					<li
						key={site.host}
						data-row
						className="d:f ai:c g:3 min-h:12 py:2 bbw:1 bbc:line"
					>
						<span className="w:14 fs:0 fs:xs c:hint">{number(site.rank)}</span>
						<a
							href={`https://${site.host}`}
							target="_blank"
							rel="nofollow noreferrer"
							className={`fg:1 min-w:0 ff:sans fs:xl lh:2 c:label td:none h:c:accent wb:ba ${FOCUS}`}
						>
							{site.host}
						</a>
						<span className="d:f fw:w jc:fe g:2 max-w:40">
							{marks
								.filter((id) => site.has(id))
								.map((id) => (
									<span key={id} title={tools[id].name}>
										<Logo name={tools[id].icon} className="d:b w:4 h:4" />
									</span>
								))}
						</span>
					</li>
				))}
			</ol>
			{hits.length === 0 && (
				<p className="m:0 fs:sm c:hint lh:5">
					None of these sites has that in its address.
				</p>
			)}
			{hits.length > shown && (
				<Button
					shape="none"
					variant="secondary"
					className="us:none"
					onClick={() => setShown(shown + 200)}
				>
					Show more
				</Button>
			)}
			{left > 0 && !text && (
				<p className="m:0 fs:xs c:hint lh:5">
					{left === 1
						? "1 adult or gambling site is"
						: `${number(left)} adult and gambling sites are`}{" "}
					counted but not named.
				</p>
			)}
		</div>
	);
}

// addresses about as long as those that take their place, for the skeleton
// shown while a list loads: enough rows to fill a drawer
const HOSTS = ["netflix.com", "nytimes.com", "bbc.co.uk", "theguardian.com"];
const SAMPLE: Rows = {
	ids: [],
	sites: Array.from({ length: 16 }, (_, index) => ({
		host: HOSTS[index % HOSTS.length],
		rank: 100 + index,
		has: () => true,
	})),
};

/** The drawer a number opens, with its sites. */
export function SiteDrawer({
	list,
	rows,
	name,
	visited,
	container,
	open,
	onOpenChange,
}: {
	list: List | null;
	rows: Rows | null;
	/** The technology whose page it is on. */
	name: string;
	/** The day the sites were visited. */
	visited: string;
	container: HTMLElement;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	useLines(container, open);
	return (
		<Drawer
			container={container}
			open={open}
			onOpenChange={onOpenChange}
			side="right"
			shape="none"
			showClose
			popupClassName={FRAMED_LIST}
			bar={FRAMED_BAR}
			title={list?.title ?? ""}
			description={`Found on their home pages on ${visited}.`}
		>
			{list && (
				<div className="d:f fd:c g:4">
					<a href={reportOf(name)} className={`as:fs fs:sm c:accent ${FOCUS}`}>
						Report a wrong site
					</a>
					<Skeleton data={rows} sample={SAMPLE} label="Loading the sites">
						{({ ids, sites }) => (
							<SiteList
								key={list.title}
								ids={ids}
								sites={sites === SAMPLE.sites ? sites : sites.filter(list.of)}
							/>
						)}
					</Skeleton>
				</div>
			)}
		</Drawer>
	);
}
