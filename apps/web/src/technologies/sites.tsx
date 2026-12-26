import { createContext, useContext } from "react";
import { FRAMED_BAR, FRAMED_LIST, useLines } from "@/components/frame";
import Drawer from "@/components/ui/drawer";
import type { Example } from "./numbers";
import { reportOf } from "./report";
import { number, sitesOf } from "./words";

export const FOCUS = "fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** A technology's list: how many sites show it, and the few that are named. */
export type List = { name: string; count: number; sites: Example[] };

/** Opens the sites named for a technology. */
export const Open = createContext<(list: List) => void>(() => {});
export const useOpen = () => useContext(Open);

/** What a list holds, out of how many. */
export const tenOf = (named: number, count: number) =>
	`The ${number(named)} most visited of ${sitesOf(count)}`;

/** The drawer a technology's number opens, with the sites named for it. */
export function SiteDrawer({
	list,
	visited,
	container,
	open,
	onOpenChange,
}: {
	list: List | null;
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
			title={
				list
					? `${list.name}: ${number(list.sites.length)} of ${sitesOf(list.count)}`
					: ""
			}
			description={`The most visited ones. Found on their home pages on ${visited}.`}
		>
			{list && (
				<div className="d:f fd:c g:4">
					<a
						href={reportOf(list.name)}
						className={`as:fs fs:sm c:accent ${FOCUS}`}
					>
						Report a wrong site
					</a>
					<ol className="m:0 p:0 sst:none btw:1 btc:line">
						{list.sites.map(([host, rank]) => (
							<li
								key={host}
								data-row
								className="d:f ai:c g:3 min-h:12 py:2 bbw:1 bbc:line"
							>
								<span className="w:14 fs:0 fs:xs c:hint">{number(rank)}</span>
								<a
									href={`https://${host}`}
									target="_blank"
									rel="nofollow noreferrer"
									className={`fg:1 min-w:0 ff:sans fs:xl lh:2 c:label td:none h:c:accent wb:ba ${FOCUS}`}
								>
									{host}
								</a>
							</li>
						))}
					</ol>
				</div>
			)}
		</Drawer>
	);
}
