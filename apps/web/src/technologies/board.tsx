import {
	createContext,
	useContext,
	useEffect,
	useRef,
	useState,
	type ComponentProps,
	type CSSProperties,
	type MouseEvent,
	type ReactNode,
} from "react";
import { DragDropProvider } from "@dnd-kit/react";
import { isSortable, useSortable } from "@dnd-kit/react/sortable";
import { IconCheck } from "@tabler/icons-react";
import { curveMonotoneX } from "@visx/curve";
import { localPoint } from "@visx/event";
import { scaleLinear } from "@visx/scale";
import { AreaClosed, LinePath } from "@visx/shape";
import { crawl, tools, type TechPage } from "virtual:catalog/pages";
import { Logo, LogosContext } from "@/components/logo";
import Button from "@/components/ui/button";
import { COMPANIES } from "./companies";
import type { Numbers, Point } from "./numbers";
import { FOCUS, useOpen } from "./sites";
import * as words from "./words";
import { number, one, percent, sitesOf, type Heading } from "./words";
import "./board.css";

const CARD = "bg:raised bw:1 bc:rim bs-o:key";
const order = (i: number) => ({ "--i": i }) as CSSProperties;
const nameOf = (id: string) => tools[id].name;

/** The technology the board is about, and its numbers. */
const Current = createContext<{ tech: TechPage; page: Numbers } | null>(null);
const useBoard = () => {
	const board = useContext(Current);
	if (!board) throw new Error("A tile is outside its board");
	return board;
};

/** A technology's logo, or its first letter when it has none. */
export function Mark({ id, className }: { id: string; className: string }) {
	const files = useContext(LogosContext);
	const { icon, name } = tools[id];
	if (icon in files)
		return <Logo name={icon} className={`d:b fs:0 ${className}`} />;
	return (
		<span
			aria-hidden="true"
			className={`d:f ai:c jc:c fs:0 bg:well c:hint ff:sans ${className}`}
		>
			{name[0]}
		</span>
	);
}

const ICONS = import.meta.glob<string>("./companies/*.png", {
	query: "?url",
	import: "default",
	eager: true,
});

/** A heading, with the names in it in the accent color. */
function marked({ title, mark: parts }: Heading) {
	const out: ReactNode[] = [];
	let from = 0;
	for (const part of parts) {
		const at = title.indexOf(part, from);
		if (at < 0) continue;
		out.push(
			title.slice(from, at),
			<span key={part} className="c:accent">
				{part}
			</span>,
		);
		from = at + part.length;
	}
	return [...out, title.slice(from)];
}

/** A tile of the board: a tray with its title, moved by its top row. */
function Tile({
	id,
	index,
	heading,
	half,
	children,
}: {
	id: string;
	index: number;
	heading: Heading;
	half?: boolean;
	children: ReactNode;
}) {
	const { title, note } = heading;
	const { ref, handleRef, isDragging } = useSortable({ id, index });
	const [seen, setSeen] = useState(false);
	const box = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const watch = new IntersectionObserver(
			([e]) => {
				if (e.isIntersecting) {
					setSeen(true);
					watch.disconnect();
				}
			},
			{ threshold: 0.2 },
		);
		if (box.current) watch.observe(box.current);
		return () => watch.disconnect();
	}, []);
	return (
		<section
			ref={ref}
			data-tile={half ? "half" : "full"}
			data-id={id}
			data-lifted={isDragging ? "" : undefined}
			aria-label={title}
		>
			<div
				ref={box}
				data-tray
				data-in={seen ? "" : undefined}
				className="d:f fd:c p:2 bg:paper bw:1 bc:rim bs-o:pop"
			>
				<div
					ref={handleRef}
					data-grab
					aria-label={`Move “${title}”`}
					className={`d:f ai:c g:4 px:3 pt:2 pb:3 us:none ${FOCUS}`}
				>
					<div className="fg:1 min-w:0">
						<h2 className="m:0 ff:sans fw:400 fs:xxl lh:3 tw:b">
							{marked(heading)}
						</h2>
						{note && <p className="m:0 fs:sm c:hint lh:5">{note}</p>}
					</div>
					<svg
						data-grip
						viewBox="0 0 20 20"
						fill="currentColor"
						aria-hidden="true"
						className="w:5 h:5 fs:0 c:hint"
					>
						<path d="M5 2h3v3H5zM12 2h3v3h-3zM5 8.500h3v3H5zM12 8.500h3v3h-3zM5 15h3v3H5zM12 15h3v3h-3z" />
					</svg>
				</div>
				<div className={`d:f fd:c fg:1 min-w:0 ct:is ${CARD}`}>{children}</div>
			</div>
		</section>
	);
}

const share = (p: Point) => (p[2] ? (100 * p[1]) / p[2] : 0);
const DASH = [undefined, undefined, "9 5", undefined, "9 5", "3 4"];
const H = 380,
	T = 20,
	B = 36;

/** Its share by popularity next to the others of its category, on one scale. */
function Ranking() {
	const { tech, page } = useBoard();
	// it has the first color, and the others theirs in order
	const list = page.peers.map((peer) => ({ ...peer, name: nameOf(peer.id) }));
	const self = list.findIndex((peer) => peer.id === tech.id);
	const tone = (i: number) => (i === self ? 0 : i < self ? i + 1 : i);
	const [at, setAt] = useState<number | null>(null);
	const open = useOpen();
	const [hover, setHover] = useState<number | null>(null);
	const near = (e: MouseEvent<SVGSVGElement>) => {
		const q = localPoint(e);
		return (
			q &&
			Math.max(
				0,
				Math.min(
					bands(self).length - 1,
					Math.round((x.invert(q.x) - 500) / 250),
				),
			)
		);
	};
	const lit = hover;
	// the area under a line belongs to the one pointed at, or to the page's own
	const filled = hover ?? self;
	const box = useRef<HTMLDivElement>(null);
	const [W, setW] = useState(1090);
	useEffect(() => {
		const watch = new ResizeObserver(([e]) =>
			setW(Math.round(e.contentRect.width)),
		);
		if (box.current) watch.observe(box.current);
		return () => watch.disconnect();
	}, []);
	const small = W < 600;
	const L = 20,
		// room for the longest name at the end of its line
		R = small
			? 40
			: Math.max(100, ...list.map(({ name }) => name.length * 6.8 + 36));
	const x = scaleLinear({ domain: [500, 9500], range: [L, W - R] });
	const bands = (i: number) => list[i].bands;
	const top = Math.max(...list.flatMap((_, i) => bands(i).map(share)));
	const y = scaleLinear({ domain: [0, top * 1.12], range: [H - B, T] });
	const ticks = y.ticks(4).filter((v) => v > 0);
	const px = (p: Point) => x(p[0]);
	const py = (p: Point) => y(share(p));
	// names at the lines' ends, moved apart where they would touch
	const ends = list
		.map((f, i) => ({ i, name: f.name, y: py(bands(i).at(-1) as Point) }))
		.sort((a, b) => b.y - a.y);
	ends.forEach((e, k) => {
		e.y = Math.min(e.y, k ? ends[k - 1].y - 17 : H - B - 2);
	});
	const color = (i: number) => `var(--c${tone(i)})`;
	const dim = (i: number) => (lit !== null && lit !== i ? 0.14 : 1);
	return (
		<>
			<div data-legend className="bbw:1 bbc:line">
				{list.map((f, i) => (
					<button
						key={f.id}
						type="button"
						onClick={() =>
							open({
								title: `${f.name}: ${sitesOf(f.count)}`,
								of: (site) => site.has(f.id),
							})
						}
						onPointerEnter={() => setHover(i)}
						onPointerLeave={() => setHover(null)}
						className={`d:f fd:c g:3 p:4 m:0 bw:0 brw:1 brc:line ta:l c:label ff:mono c:p h:bg:well/50 bg:transparent ${FOCUS}`}
					>
						<span className="d:f ai:c jc:sb g:2 w:100%">
							<Mark id={f.id} className="w:8 h:8" />
						</span>
						<span className="ff:sans fs:3xl lh:1">
							{((100 * f.count) / page.total).toFixed(1)}%
						</span>
						<span className="d:f ai:c g:2 fs:sm c:hint">
							<i
								aria-hidden="true"
								className="d:b w:2 h:2"
								style={{ background: color(i) }}
							/>
							{f.name}
						</span>
						<span data-more className="fs:xs">
							{sitesOf(f.count)}
						</span>
					</button>
				))}
			</div>
			<div ref={box} className="p:r">
				<div
					aria-hidden="true"
					data-dots
					className="p:a"
					style={{ left: L, right: R, top: T, bottom: B }}
				/>
				<svg
					viewBox={`0 0 ${W} ${H}`}
					role="img"
					aria-label={`Share of sites using each ${one(tech.category)}, from the most visited site to the 10,000th`}
					className="p:r d:b w:100% h:auto us:none c:p"
					onClick={(e) => {
						const i = near(e);
						if (i === null) return;
						const [mid, on] = bands(self)[i];
						open({
							title: `${tech.name}, sites ${number(mid - 499)} to ${number(mid + 500)}: ${sitesOf(on)}`,
							of: (site) =>
								site.has(tech.id) &&
								site.rank > mid - 500 &&
								site.rank <= mid + 500,
						});
					}}
					onPointerMove={(e) => setAt(near(e))}
					onPointerLeave={() => setAt(null)}
				>
					<defs>
						<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
							<stop offset="0" stopColor={color(filled)} stopOpacity=".26" />
							<stop offset="1" stopColor={color(filled)} stopOpacity=".02" />
						</linearGradient>
					</defs>
					<g className="c:rim">
						{[0, ...ticks].map((v) => (
							<path
								key={v}
								d={`M${L} ${y(v)}H${W - R}`}
								stroke="currentColor"
								strokeDasharray={v ? "6 6" : undefined}
							/>
						))}
					</g>
					<g className="c:hint fs:xs" fill="currentColor">
						{ticks.map((v) => (
							<text key={v} x={L + 6} y={y(v) - 7}>
								{v}%
							</text>
						))}
						<text x={L} y={H - 12}>
							Most visited
						</text>
						<text x={x(5000)} y={H - 12} textAnchor="middle">
							5,000th
						</text>
						<text x={W - R} y={H - 12} textAnchor="end">
							10,000th
						</text>
					</g>
					<g data-wipe>
						<AreaClosed
							data={bands(filled)}
							x={px}
							y={py}
							yScale={y}
							curve={curveMonotoneX}
							fill="url(#fade)"
							data-series
							opacity={1}
						/>
						{list
							.map((_, i) => i)
							.filter((i) => i !== self)
							.concat(self)
							.map((i) => (
								<LinePath
									key={i}
									data={bands(i)}
									x={px}
									y={py}
									curve={curveMonotoneX}
									stroke={color(i)}
									strokeWidth={i === self || lit === i ? 3 : 2}
									strokeDasharray={DASH[tone(i)]}
									data-series
									opacity={dim(i)}
								/>
							))}
					</g>
					{!small && (
						<g className="fs:xs">
							{ends.map((e) => (
								<g key={e.i} data-series opacity={dim(e.i)}>
									<rect
										x={W - R + 12}
										y={e.y - 4}
										width="8"
										height="8"
										fill={color(e.i)}
									/>
									<text
										x={W - R + 27}
										y={e.y + 4}
										className="c:label"
										fill="currentColor"
									>
										{e.name}
									</text>
								</g>
							))}
						</g>
					)}
					{at !== null && (
						<g className="c:label">
							<path
								d={`M${px(bands(self)[at])} ${T}V${y(0)}`}
								stroke="currentColor"
							/>
							{list.map((f, i) => (
								<rect
									key={f.id}
									x={px(bands(i)[at]) - 4}
									y={py(bands(i)[at]) - 4}
									width="8"
									height="8"
									fill={color(i)}
									stroke="light-dark(#fff,#161921)"
									strokeWidth="2"
									opacity={dim(i)}
								/>
							))}
						</g>
					)}
				</svg>
				{at !== null && (
					<div
						className="p:a pe:none p:3 fs:xs ws:nw bs-o:pop bg:raised bw:1 bc:rim"
						style={{
							top: T,
							left: px(bands(self)[at]),
							translate: at > 18 ? "calc(-100% - 14px) 0" : "14px 0",
						}}
					>
						<p className="m:0 mb:2 c:hint">
							Sites {number(bands(self)[at][0] - 499)} to{" "}
							{number(bands(self)[at][0] + 500)}
						</p>
						{list
							.map((f, i) => ({ f, i, v: share(bands(i)[at]) }))
							.sort((a, b) => b.v - a.v)
							.map(({ f, i, v }) => (
								<p key={f.id} className="d:f ai:c g:2 m:0 lh:5">
									<i className="d:b w:2 h:2" style={{ background: color(i) }} />
									<span className="fg:1">{f.name}</span>
									<b className="pl:5 fw:500">{v.toFixed(1)}%</b>
								</p>
							))}
						<p className="m:0 mt:2 c:accent">
							Click to see the {tech.name} sites
						</p>
					</div>
				)}
			</div>
		</>
	);
}

/** Its share of each domain ending, a hundred squares each. */
function Endings() {
	const open = useOpen();
	const { tech, page } = useBoard();
	return (
		<div data-endings className="p:5">
			{page.endings.map((e) => {
				const v = Math.round((100 * e.on) / e.sites);
				return (
					<button
						key={e.end}
						type="button"
						data-sites
						className={FOCUS}
						onClick={() =>
							open({
								title: `${tech.name} on .${e.end}: ${sitesOf(e.on)}`,
								of: (site) =>
									site.has(tech.id) && site.host.endsWith(`.${e.end}`),
							})
						}
					>
						<span className="d:f ai:b jc:sb mb:2 ff:sans fs:xl lh:1">
							<span>.{e.end}</span>
							<span className="c:hint">{percent(e.on, e.sites)}</span>
						</span>
						<div
							data-waffle
							role="img"
							aria-label={`${percent(e.on, e.sites)} of .${e.end} sites`}
						>
							{Array.from({ length: 100 }, (_, i) =>
								i < v ? (
									<i key={i} data-lit="" data-pop="" style={order(i)} />
								) : (
									<i key={i} data-empty="" />
								),
							)}
						</div>
						<span data-more className="d:b mt:2 fs:xs">
							{sitesOf(e.on)}
						</span>
					</button>
				);
			})}
		</div>
	);
}

const LOOKS = [
	{ look: { "data-lit": "" }, c: "c:on-fill" },
	{ look: { "data-light": "" }, c: "c:label" },
	{ look: { "data-empty": "" }, c: "c:label" },
];

/** How its sites divide by what is built on it, each block as big as its share. */
function Split() {
	const open = useOpen();
	const { tech, page } = useBoard();
	const parts = page.split ?? [];
	const [first] = parts;
	const only = parts.find((part) => part.kind === "only");
	const said = {
		with: (id: string) => ({ name: nameOf(id), of: [id], not: [] as string[] }),
		other: (id: string) => ({
			name: `Other ${nameOf(id)}`,
			of: [id],
			not: [first.id],
		}),
		only: (id: string) => ({
			name: `Only ${nameOf(id)}`,
			of: [id],
			not: [first.id],
		}),
		not: (id: string) =>
			only
				? { name: "Neither", of: [], not: [id, only.id] }
				: { name: `Not ${nameOf(id)}`, of: [], not: [id] },
	};
	return (
		<div className="d:f fd:c g:1 fg:1 min-h:80 p:5">
			{parts.map((part, i) => {
				const { look, c } = LOOKS[i === parts.length - 1 ? 2 : i];
				const { name, of, not } = said[part.kind](part.id);
				return (
					<button
						type="button"
						key={name}
						{...look}
						data-sites
						data-pop=""
						onClick={() =>
							open({
								title: `${name}: ${sitesOf(part.count)}`,
								of: (site) =>
									site.has(tech.id) &&
									of.every((id) => site.has(id)) &&
									!not.some((id) => site.has(id)),
							})
						}
						style={
							{ flex: `${part.count} 1 0`, "--i": i * 12 } as CSSProperties
						}
						className={`d:f jc:sb ai:fs min-h:14 px:4 py:3 ${c} ${FOCUS}`}
					>
						<span className="ff:sans fs:3xl lh:1">
							{percent(part.count, page.count)}
						</span>
						<span className="fs:sm lh:5 ta:r">
							{name}
							<span className="d:b fs:xs">{sitesOf(part.count)}</span>
						</span>
					</button>
				);
			})}
		</div>
	);
}

/** Fifty ticks, lit up to a share. */
const Ticks = ({ share }: { share: number }) => (
	<div data-ticks role="img" aria-label={`${Math.round(share * 100)}%`}>
		{Array.from({ length: 50 }, (_, i) =>
			i < Math.round(share * 50) ? (
				<i key={i} data-on="" data-pop="" style={order(i)} />
			) : (
				<i key={i} />
			),
		)}
	</div>
);

/** Its share of the top sites next to its share of the smaller ones. */
function Sizes() {
	const { tech, page } = useBoard();
	const rows = [
		{
			name: "Big sites",
			note: "The 10,000 most visited",
			on: page.count,
			of: page.total,
		},
		{
			name: "Small sites",
			note: "A sample from 100,001 to 1,000,000",
			on: tech.small,
			of: crawl.sample.opened,
		},
	];
	return (
		<div className="d:f fd:c jc:c g:10 fg:1 p:5">
			{rows.map((row) => (
				<div key={row.name}>
					<p className="d:f ai:b jc:sb g:3 m:0">
						<span className="ff:sans fs:xxl lh:1">{row.name}</span>
						<span className="ff:sans fs:3xl lh:1">
							{percent(row.on, row.of)}
						</span>
					</p>
					<p className="d:f fw:w jc:sb g:1 m:0 mt:2 mb:3 fs:xs c:hint lh:5">
						<span>{row.note}</span>
						<span>
							{number(row.on)} of {number(row.of)}
						</span>
					</p>
					<Ticks share={row.on / row.of} />
				</div>
			))}
		</div>
	);
}

function Also() {
	const open = useOpen();
	const { tech, page } = useBoard();
	return (
		<ul className="m:0 p:0 sst:none d:g @c:sm:gtc:2">
			{page.also.map((t) => (
				<li key={t.id} className="bbw:1 bbc:line @c:sm:brw:1 @c:sm:brc:line">
					<button
						type="button"
						data-sites
						data-row
						className={`d:f ai:c g:4 w:100% px:5 py:4 ${FOCUS}`}
						onClick={() =>
							open({
								title: `${tech.name} and ${nameOf(t.id)}: ${sitesOf(t.count)}`,
								of: (site) => site.has(tech.id) && site.has(t.id),
							})
						}
					>
						<Mark id={t.id} className="w:9 h:9" />
						<div className="fg:1 min-w:0">
							<p className="d:f ai:b fw:w g:2 m:0 mb:2">
								<span className="fs:sm">{nameOf(t.id)}</span>
								<span data-more className="fg:1 fs:xs">
									{sitesOf(t.count)}
								</span>
								<span className="ff:sans fs:xl lh:1">
									{percent(t.count, page.count)}
								</span>
							</p>
							<Ticks share={t.count / page.count} />
						</div>
					</button>
				</li>
			))}
		</ul>
	);
}

/** What well-known companies use with it. */
function Companies() {
	const { page } = useBoard();
	if (!page.companies) return null;
	const { tools: columns, sites } = page.companies;
	return (
		<div className="ox:auto">
			<table
				className="w:100% min-w:240 fs:sm"
				style={{ borderCollapse: "collapse" }}
			>
				<thead>
					<tr className="c:hint">
						<th
							scope="col"
							className="w:32 @c:md:w:60 ta:l px:5 pt:5 pb:4 va:b fw:400 fs:xs"
						>
							Company
						</th>
						{columns.map((id) => (
							<th
								key={id}
								scope="col"
								className="px:1 pt:5 pb:4 va:b fw:400 fs:xs"
							>
								<Mark id={id} className="w:8 h:8 mx:auto mb:2" />
								{nameOf(id)}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{sites.map((site) => (
						<tr key={site.host} data-row className="btw:1 btc:line">
							<th scope="row" className="px:5 h:13 ta:l fw:400">
								<span className="d:f ai:c g:3">
									<img
										src={ICONS[`./companies/${site.host}.png`]}
										alt=""
										data-company={site.host}
										className="d:b fs:0 w:6 h:6"
									/>
									<span className="ff:sans fs:xl ws:nw">
										{COMPANIES[site.host]}
									</span>
								</span>
							</th>
							{site.on.map((on, i) => (
								<td key={columns[i]} className="p:0">
									{on && (
										<IconCheck
											role="img"
											aria-label="Yes"
											stroke={2.5}
											className="d:b w:6 h:6 mx:auto c:accent"
										/>
									)}
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

/** The most visited sites that use it, and the way to all of them. */
function First() {
	const open = useOpen();
	const { tech, page } = useBoard();
	return (
		<>
			<ol data-who className="m:0 p:0 sst:none">
				{page.first.map(([host, rank]) => (
					<li
						key={host}
						data-row
						className="d:f ai:c jc:sb g:3 h:13 px:5 bbw:1 bbc:line"
					>
						<a
							href={`https://${host}`}
							target="_blank"
							rel="nofollow noreferrer"
							className={`min-w:0 o:h to:e ws:nw ff:sans fs:xl lh:2 c:label td:none h:c:accent ${FOCUS}`}
						>
							{host}
						</a>
						<span className="fs:0 fs:xs c:hint">{number(rank)}</span>
					</li>
				))}
			</ol>
			<div className="p:5">
				<Button
					shape="none"
					variant="secondary"
					className="h:10 px:4 fs:sm us:none"
					onClick={() => open(everySite(tech, page))}
				>
					See all {number(page.count)} sites
				</Button>
			</div>
		</>
	);
}

/** The list of every site that shows it. */
export const everySite = (tech: TechPage, page: Numbers) => ({
	title: `${tech.name}: ${sitesOf(page.count)}`,
	of: (site: { has: (id: string) => boolean }) => site.has(tech.id),
});

type Kind =
	| "ranking"
	| "first"
	| "endings"
	| "split"
	| "sizes"
	| "also"
	| "companies";

/** A page's tiles, in the order it starts with. */
export const tilesOf = (page: Numbers): Kind[] => [
	"ranking",
	"first",
	"endings",
	page.split ? "split" : "sizes",
	"also",
	...(page.companies ? (["companies"] as const) : []),
];

/** One order for every page: a page leaves out the tiles it doesn't have. */
const KEY = "prisharp:tiles";
function saved(tiles: Kind[]): Kind[] {
	try {
		const list: unknown = JSON.parse(localStorage.getItem(KEY) ?? "");
		if (!Array.isArray(list)) return tiles;
		const place = (tile: Kind) => {
			// the two that share a slot keep one place between them
			const at = list.indexOf(tile === "sizes" ? "split" : tile);
			return at < 0 ? list.length : at;
		};
		return [...tiles].sort((a, b) => place(a) - place(b));
	} catch {
		return tiles;
	}
}

export function Board({ tech, page }: { tech: TechPage; page: Numbers }) {
	const start = tilesOf(page);
	const [tiles, setTiles] = useState(() => saved(start));
	const [round, setRound] = useState(0);
	const keep = (list: Kind[] | null) => {
		setTiles(list ?? start);
		try {
			if (list) {
				const names = list.map((tile) => (tile === "sizes" ? "split" : tile));
				localStorage.setItem(KEY, JSON.stringify(names));
			} else localStorage.removeItem(KEY);
		} catch {}
	};
	const drop = (
		event: Parameters<
			NonNullable<ComponentProps<typeof DragDropProvider>["onDragEnd"]>
		>[0],
	) => {
		const { source } = event.operation;
		if (event.canceled || !isSortable(source)) return;
		const list = tiles.filter((id) => id !== source.id);
		list.splice(source.index, 0, source.id as Kind);
		keep(list);
	};
	const known = page.known.map((host) => COMPANIES[host]);
	const draw: Record<Kind, [heading: () => Heading, body: ReactNode]> = {
		ranking: [() => words.ranking(tech, page, nameOf), <Ranking />],
		first: [() => words.first(tech, page, known), <First />],
		endings: [() => words.endings(tech, page), <Endings />],
		split: [() => words.split(tech, page, nameOf), <Split />],
		sizes: [
			() =>
				words.sizes(
					tech,
					page.count / page.total,
					tech.small / crawl.sample.opened,
				),
			<Sizes />,
		],
		also: [() => words.also(tech, page, nameOf), <Also />],
		companies: [() => words.companies(tech), <Companies />],
	};
	return (
		<Current value={{ tech, page }}>
			<div className="d:f ai:c jc:sb g:4 mb:4 min-h:8 fs:sm c:hint lh:5">
				<span>
					Click a number to see the sites behind it. Drag a tile by its title to
					move it.
				</span>
				{tiles.join() !== start.join() && (
					<Button
						size="sm"
						shape="none"
						variant="secondary"
						className="fs:0 us:none"
						onClick={() => {
							keep(null);
							setRound(round + 1);
						}}
					>
						Reset order
					</Button>
				)}
			</div>
			<DragDropProvider key={round} onDragEnd={drop}>
				<div data-board>
					{tiles.map((id, index) => (
						<Tile
							key={id}
							id={id}
							index={index}
							heading={draw[id][0]()}
							half={id === "endings" || id === "split" || id === "sizes"}
						>
							{draw[id][1]}
						</Tile>
					))}
				</div>
			</DragDropProvider>
		</Current>
	);
}
