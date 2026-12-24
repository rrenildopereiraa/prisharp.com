import { IconArrowUpRight } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { FRAMED, FRAMED_BAR, useLines } from "@/components/frame";
import { EvidenceItem, GREY } from "@/components/panel";
import Drawer from "@/components/ui/drawer";
import type { Found } from "@/demo";
import { LINK } from "./layout";

/**
 * How Prisharp knows one technology, in a drawer over the list: from the right,
 * or from the bottom on a phone.
 */
export function EvidenceDrawer({
	tech,
	page,
	logo,
	phone,
	container,
	open,
	onOpenChange,
}: {
	tech: Found;
	/** The address of its own page, if it has one. */
	page: string | undefined;
	logo: ReactNode;
	phone: boolean;
	container: HTMLElement;
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	useLines(container, open);
	const site = new URL(tech.website).hostname.replace(/^www\./, "");
	const count = tech.evidence.length;
	return (
		<Drawer
			container={container}
			open={open}
			onOpenChange={onOpenChange}
			side={phone ? "bottom" : "right"}
			shape="none"
			showClose
			title={`How Prisharp spots ${tech.name}`}
			popupClassName={phone ? undefined : FRAMED}
			bar={phone ? undefined : FRAMED_BAR}
		>
			<div className={`d:f fd:c g:6 ${phone ? "pt:3" : ""}`}>
				<div className="d:f ai:c g:4">
					{logo}
					<div className="d:f fd:c g:1 min-w:0">
						<p className="m:0 ff:sans fs:3xl lh:1 ow:bw">{tech.name}</p>
						<a
							href={tech.website}
							target="_blank"
							rel="noreferrer"
							className="as:fs d:if ai:c g:1 fs:sm c:accent td:none h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
						>
							{site}
							<IconArrowUpRight aria-hidden="true" className="w:3 h:3" />
						</a>
					</div>
				</div>
				<p className="d:f fw:w g:2 m:0 fs:xs">
					<span className={GREY}>{tech.category}</span>
					{tech.brand && <span className={GREY}>{tech.brand}</span>}
					{tech.implies.map((id) => (
						<span key={id} className={GREY}>
							+ {id}
						</span>
					))}
				</p>
				<div className="d:f fd:c g:3">
					<p className="m:0 fs:sm c:hint">
						{count === 1 ? "The one trace" : `The ${count} traces`} it looks for
					</p>
					<ul className="d:f fd:c g:3 m:0 p:0 sst:none fs:sm">
						{tech.evidence.map((item) => (
							<EvidenceItem key={`${item.kind} ${item.text}`} {...item} />
						))}
					</ul>
				</div>
				{page && (
					<p className="m:0 fs:sm">
						<a href={page} className={LINK}>
							How many sites use {tech.name}
						</a>
					</p>
				)}
			</div>
		</Drawer>
	);
}
