import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { Skeleton } from "skullet/react";
import {
	catalog,
	categories,
	logoLoaders,
	recentLogos,
	store,
} from "virtual:catalog/docs";
import { LogosContext } from "@/components/logo";
import { rank } from "@/famous";
import Button from "@/components/ui/button";
import Drawer from "@/components/ui/drawer";
import type { Found } from "@/demo";
import { REPO } from "@/links";
import { DarkContext } from "@/theme";
import { RECENT, show, useCategory } from "./category";
import { useColumns } from "./columns";
import { EvidenceDrawer } from "./evidence";
import { CategoryIndex } from "./index-list";
import { LINK, Text } from "./layout";
import { Predict } from "./predict";
import { screenRows } from "./skeleton";

type Tech = (typeof catalog)[number];

const REQUEST = `${REPO}/issues/new?template=technology.yml`;

/** A technology as the popup's evidence page reads it. Weak traces say so. */
const found = (tech: Tech): Found => ({
	...tech,
	icon: tech.icon ?? tech.id,
	evidence: tech.evidence.map(({ kind, text, weak }) => ({
		kind,
		text,
		value: weak ? "counts half" : undefined,
	})),
});

/** A technology's logo, in its dark variant on a dark page, else its letter. */
function Logo({
	tech,
	ready,
	big = false,
}: {
	tech: Tech;
	ready: boolean;
	/** As the drawer draws it, over the evidence. */
	big?: boolean;
}) {
	const dark = useContext(DarkContext);
	const logos = useContext(LogosContext);
	const icon = tech.icon ?? tech.id;
	const file = dark && `${icon}-dark` in logos ? `${icon}-dark` : icon;
	const size = big ? 48 : 24;
	const box = big ? "w:12 h:12 fs:0" : "w:6 h:6 fs:0";
	// a blank square until the category's logos arrive, so no letter flashes
	// first; the list draws it as a skeleton
	if (!ready) return <span aria-hidden="true" className={`${box} bg:well`} />;
	if (!(file in logos)) {
		return (
			<span
				aria-hidden="true"
				className={`${box} d:f ai:c jc:c bg:well c:hint fs:sm fw:500`}
			>
				{tech.name[0]}
			</span>
		);
	}
	return (
		<img
			src={logos[file]}
			alt=""
			width={size}
			height={size}
			loading="lazy"
			draggable={false}
			data-logo
			className={box}
		/>
	);
}

/**
 * Each category's logos, loaded the first time it comes near the screen or
 * one of its technologies is picked, and every loaded one merged into one map.
 */
function useLogos() {
	const [logos, setLogos] = useState<Record<string, string>>({});
	const [ready, setReady] = useState<Set<string>>(() => new Set());
	const asked = useRef(new Set<string>());
	const load = useCallback((category: string) => {
		if (asked.current.has(category)) return;
		asked.current.add(category);
		const files =
			category === RECENT
				? recentLogos
				: logoLoaders[categories.indexOf(category)];
		void files().then((files) => {
			setLogos((current) => ({ ...current, ...files }));
			setReady((current) => new Set(current).add(category));
		});
	}, []);
	return { logos, ready, load };
}

/** A–Z, as people look a name up, ignoring case. */
const byName = (a: Tech, b: Tech) =>
	a.name.localeCompare(b.name, "en", { sensitivity: "base" });

/** Every technology, best known first, as the search predicts them. */
const BY_FAME = [...catalog].sort((a, b) => rank(a.id) - rank(b.id));

// the Add to Chrome dialog's dots: blue for what the latest release added,
// red for what only the dev build has. The rest say nothing: everyone has it.
const NEW_DOT = "bg:blue";
const DEV_DOT = "bg:red";

/** The mark of one that just arrived, or hasn't reached the stores yet. */
const since = (tech: Tech): [color: string, text: string] | undefined => {
	if (!tech.since) return [DEV_DOT, "Dev only"];
	if (tech.since === store) return [NEW_DOT, "Newly added"];
};

const Square = ({ color }: { color: string }) => (
	<span aria-hidden="true" className={`d:ib w:2 h:2 fs:0 ${color}`} />
);

/** Its mark, in words where the list has one column and the room for them. */
function Since({ tech }: { tech: Tech }) {
	const mark = since(tech);
	if (!mark) return null;
	const [color, text] = mark;
	return (
		<span title={text} className="d:if ai:c g:2 fs:0 c:hint">
			<Square color={color} />
			<span className="@sm:d:none">{text}</span>
		</span>
	);
}

/** What the marks in a list say, over its columns. */
function Key({ list }: { list: Tech[] }) {
	const marks = new Map(
		list.flatMap((tech) => {
			const mark = since(tech);
			return mark ? [mark] : [];
		}),
	);
	return (
		<p className="d:none g:4 m:0 fs:xs c:hint @sm:d:f">
			{[...marks].map(([color, text]) => (
				<span key={color} className="d:if ai:c g:2">
					<Square color={color} />
					{text}
				</span>
			))}
		</p>
	);
}

/** The technology the address names, `?t=cmdk`, if it names one. */
const asked = () => {
	const id = new URLSearchParams(location.search).get("t");
	return catalog.find((tech) => tech.id === id);
};

/** A list's technologies, A to Z: a category's, or those in no release yet. */
const listOf = (list: string) =>
	catalog
		.filter((tech) => (list === RECENT ? !tech.since : tech.category === list))
		.sort(byName);

export function Technologies() {
	const { logos, ready, load } = useLogos();
	const category = useCategory();
	const [picked, setPicked] = useState<Tech>(
		() => asked() ?? listOf(category)[0],
	);
	// the phone's index, in a drawer of its own
	const [index, setIndex] = useState(false);
	// drawers open inside the docs, so they take its font and colors
	const [page, setPage] = useState<HTMLElement | null>(null);
	useEffect(
		() => setPage(document.querySelector<HTMLElement>("[data-docs]")),
		[],
	);

	// the list shows one category; the search finds a technology in any
	const shown = listOf(category);
	// a new technology's logo comes with its category's or the recently added's
	const drawn = (tech: Tech) =>
		ready.has(tech.category) || (!tech.since && ready.has(RECENT));

	// only the logos of what is on screen
	useEffect(() => load(category), [category, load]);

	// the evidence opens in a drawer over the list, and at once if the address
	// names a technology
	const [sheet, setSheet] = useState(() => asked() !== undefined);
	const pick = (tech: Tech) => {
		setPicked(tech);
		setSheet(true);
	};

	// the ⌘K search names a technology in the address, `?t=cmdk`; it opens
	// that one's evidence whenever the address names a different one
	const named = useRef(new URLSearchParams(location.search).get("t"));
	useEffect(() => {
		const follow = () => {
			const id = new URLSearchParams(location.search).get("t");
			if (id === named.current) return;
			named.current = id;
			const tech = asked();
			if (tech) pick(tech);
			else setSheet(false);
		};
		addEventListener("popstate", follow);
		return () => removeEventListener("popstate", follow);
	});

	// closed, the address no longer names it, so searching for it again opens it
	const close = () => {
		setSheet(false);
		if (named.current === null) return;
		named.current = null;
		history.replaceState(history.state, "", location.pathname + location.hash);
	};

	// a prediction moves to its technology's category and opens its evidence
	const open = (tech: Tech) => {
		show(tech.category);
		pick(tech);
	};
	const predicted = useCallback((tech: Tech) => load(tech.category), [load]);

	// the list and the evidence card are a skeleton until their logos are in.
	// Until then the list has only the rows that fit on the screen: the
	// skeleton is measured from them, and the rest is below the fold anyway.
	// The rest come in once the reveal is over, so skullet, which measures what
	// it reveals, never measures them either
	const listed = ready.has(category);
	const waited = useRef(new Set<string>());
	if (!listed) waited.current.add(category);
	const [revealed, setRevealed] = useState<string | null>(null);
	// wider screens have more columns, A to Z down the first and on in the next
	const columns = useColumns();
	const full = Math.ceil(shown.length / columns);
	const partial = waited.current.has(category) && revealed !== category;
	const tall = partial ? Math.min(full, screenRows()) : full;
	const rows = Array.from({ length: columns }, (_, column) =>
		shown.slice(column * full, column * full + tall),
	).flat();
	return (
		<LogosContext.Provider value={logos}>
			<>
				{page && (
					<EvidenceDrawer
						tech={found(picked)}
						page={picked.page}
						logo={<Logo tech={picked} ready={drawn(picked)} big />}
						phone={columns === 1}
						container={page}
						open={sheet}
						onOpenChange={(next) => (next ? setSheet(true) : close())}
					/>
				)}

				<div className="d:f fd:c g:6">
					<Predict
						list={BY_FAME}
						label="Search"
						placeholder={`${catalog.length} technologies`}
						logo={(tech) => <Logo tech={tech} ready={drawn(tech)} />}
						onPredict={predicted}
						onPick={open}
					/>

					<div className="d:f ai:c jc:sb g:3">
						{/* the page's heading names the category */}
						<p className="m:0 fs:md c:hint">
							{shown.length === 1
								? "1 technology"
								: `${shown.length} technologies`}
						</p>
						{category !== RECENT && <Key list={shown} />}
						{/* on wider screens the index is in the side menu */}
						<Drawer
							container={page}
							trigger="Categories"
							open={index}
							onOpenChange={setIndex}
							side="bottom"
							handle
							size="sm"
							shape="none"
							title="Categories"
							closeLabel="Close"
							className="@md:d:none"
						>
							<CategoryIndex
								current={category}
								onPick={() => setIndex(false)}
							/>
						</Drawer>
					</div>

					<Skeleton
						loading={!listed}
						label={`Loading ${category}`}
						onReveal={() => setRevealed(category)}
					>
						<ul
							className="m:0 p:0 sst:none d:f fd:c @sm:d:g @sm:gtc:2 @sm:gaf:c @sm:cg:4 @lg:gtc:3"
							style={{ gridTemplateRows: `repeat(${tall}, auto)` }}
						>
							{rows.map((tech) => {
								const here = sheet && tech.id === picked.id;
								return (
									<li key={tech.id}>
										<Button
											variant={here ? "secondary" : "ghost"}
											size="sm"
											shape="none"
											aria-haspopup="dialog"
											aria-expanded={here}
											onClick={() => pick(tech)}
											className={`w:100% h:auto min-h:14 py:2 g:2 jc:sb ta:l ws:n fw:400 h:bg:raised @sm:px:2 ${here ? "c:accent" : ""}`}
										>
											<span className="d:f ai:c g:3 min-w:0">
												<Logo tech={tech} ready={drawn(tech)} />
												<span className="fs:sm min-w:0 ow:bw">
													{tech.name}
													{/* all of these are dev only, so each says its category */}
													{category === RECENT && (
														<span className="d:b fs:xs c:hint">
															{tech.category}
														</span>
													)}
												</span>
											</span>
											{category !== RECENT && <Since tech={tech} />}
										</Button>
									</li>
								);
							})}
						</ul>
					</Skeleton>

					<Text>
						Missing one?{" "}
						<a href={REQUEST} className={LINK}>
							Request a technology
						</a>
						. The{" "}
						<a href="/technologies/" className={LINK}>
							most used ones
						</a>{" "}
						have a page of their own, with the sites that use them.
					</Text>
				</div>
			</>
		</LogosContext.Provider>
	);
}
