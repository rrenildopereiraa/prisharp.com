import { IconArrowUpRight } from "@tabler/icons-react";
import { useContext, useRef } from "react";
import type { Evidence, Found } from "@/demo";
import { useMorph } from "@/morph";
import { Logo, LogosContext } from "./logo";

// the popup's own classes, so the drawing and the popup look the same

// a raised card with a lit rim
const CARD = "bg:raised bw:1 bc:rim bs-o:key";
const TAG = "d:if ai:c h:6 px:2 fw:500 ws:nw";
export const GREY = `${TAG} bg:label/5 c:hint`;

// the logos are pictures of the product, not text to select
function Mark({ tech, size }: { tech: Found; size: string }) {
	const files = useContext(LogosContext);
	if (tech.icon in files) {
		// 2px in, as in the popup, so wide logos keep their edges
		return (
			<Logo
				name={tech.icon}
				className={`d:b fs:0 ${size} p:calc(0.125rem) us:none`}
			/>
		);
	}
	return (
		<span
			aria-hidden="true"
			className={`d:f ai:c jc:c fs:0 ${size} bg:well ff:sans fs:md c:hint us:none`}
		>
			{tech.name[0]}
		</span>
	);
}

/** A match on a card of its own: its kind, then what matched, as code. */
export function EvidenceItem({ kind, text, value }: Evidence) {
	return (
		<li className={`d:f fd:c g:2 p:3 ${CARD}`}>
			<span className="c:hint wb:ba">
				{value === undefined ? kind : `${kind} · ${value}`}
			</span>
			<code className="as:fs ff:mono fs:xs wb:ba">
				<span className="bg:accent/10 c:accent">{text}</span>
			</code>
		</li>
	);
}

/**
 * The popup's page for one technology: its name, version and category, and
 * what Prisharp found in the page to know it is there.
 */
function Detail({ tech }: { tech: Found }) {
	const site = new URL(tech.website).hostname.replace(/^www\./, "");
	const matches = tech.evidence.length;

	return (
		<div className="d:f fd:c g:2 p:3">
			<div className={`p:3 ${CARD}`}>
				<div className="d:f ai:c g:3">
					<Mark tech={tech} size="w:6 h:6" />
					<p className="fg:1 m:0 min-w:0 ff:sans fs:xl fw:500 lh:2 o:h to:e ws:nw">
						{tech.name}
					</p>
					<a
						href={tech.website}
						target="_blank"
						rel="noreferrer"
						className="d:if ai:c g:1 fs:0 fs:xs c:accent td:none h:td:u fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus"
					>
						{site}
						<IconArrowUpRight aria-hidden="true" className="w:3 h:3" />
					</a>
				</div>
				<p className="d:f fw:w ai:c g:2 m:0 mt:3 fs:xs">
					{tech.version && (
						<span
							aria-label={`Version ${tech.version}`}
							className={`${TAG} bg:accent/10 c:accent`}
						>
							v{tech.version}
						</span>
					)}
					<span className={GREY}>{tech.category}</span>
					{tech.brand && <span className={GREY}>{tech.brand}</span>}
					{tech.implies.map((id) => (
						<span key={id} className={GREY}>
							+ {id}
						</span>
					))}
				</p>
			</div>
			<p className="d:f jc:sb m:0 px:1 pt:1 fs:xs c:hint">
				<span>Found in the page</span>
				<span>{matches === 1 ? "1 match" : `${matches} matches`}</span>
			</p>
			<ul className="d:f fd:c g:2 m:0 p:0 sst:none fs:xs">
				{tech.evidence.map((item) => (
					<EvidenceItem key={`${item.kind} ${item.text}`} {...item} />
				))}
			</ul>
		</div>
	);
}

/**
 * The popup's evidence page for one technology, on its own: what Prisharp
 * looks for to know it is there. It follows the name the heading types.
 */
export function Proof({ tech }: { tech: Found }) {
	const box = useRef<HTMLElement>(null);
	const content = useRef<HTMLDivElement>(null);
	useMorph(box, content, `page:${tech.id}`);
	return (
		<section
			ref={box}
			aria-label={`How Prisharp knows ${tech.name}`}
			aria-live="polite"
			className="p:r w:88 max-w:100% max-h:100% oy:auto ob:c bg:paper c:label ff:mono fs:sm bw:1 bc:line bs-o:pop"
		>
			<div ref={content}>
				<Detail tech={tech} />
			</div>
		</section>
	);
}
