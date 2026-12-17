// The brand page. Its logo files live in public/brand/ and are served at
// /brand/<file>. The images and videos once listed on /media/ live in the
// prisharp/ folder of github.com/rrenildopereiraa/media, and vercel.json passes
// prisharp.com/media/<file> on to it, so the links in posts keep working.

import {
	StrictMode,
	useState,
	type CSSProperties,
	type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import Button from "@/components/ui/button";
import { Band } from "@/components/band";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { TooltipProvider } from "@/components/tooltip";
import "./styles.css";

/** A logo drawn twice, once for light backgrounds and once for dark. */
interface Artwork {
	title: string;
	text: string;
	/** The file name in public/brand/, without "-on-light" and the extension. */
	file: string;
	/** The preview's height. */
	size: string;
}

const ARTWORK: Artwork[] = [
	{
		title: "Logo",
		text: "The mark and the name. Use it where Prisharp is introduced.",
		file: "prisharp-logo",
		size: "h:10 @md:h:14",
	},
	{
		title: "Mark",
		text: "The mark alone, where the name is already written beside it.",
		file: "prisharp-mark",
		size: "h:14 @md:h:20",
	},
];

// The values are the site's, from stylecent.config.mjs.
const COLORS = [
	{
		name: "Accent",
		use: "Links, buttons and the main action",
		light: "#2b44ff",
		dark: "#8394ff",
	},
	{
		name: "Mark",
		use: "The mark, with its lower half at 60% opacity",
		light: "#8394ff",
		dark: "#b7c2ff",
	},
	{
		name: "Text",
		use: "The name and the text",
		light: "#101218",
		dark: "#eef0f5",
	},
	{
		name: "Hint",
		use: "Secondary text",
		light: "#5b6070",
		dark: "#9aa1b2",
	},
	{
		name: "Paper",
		use: "The background",
		light: "#f3f4f7",
		dark: "#0d0f14",
	},
];

const FONTS = [
	{
		name: "Instrument Serif",
		use: "The name in the logo, and the headings on prisharp.com",
		href: "https://fonts.google.com/specimen/Instrument+Serif",
		className: "ff:sans fs:3xl lh:1",
	},
	{
		name: "Geist Mono",
		use: "The text on prisharp.com, and code in the extension",
		href: "https://fonts.google.com/specimen/Geist+Mono",
		className: "ff:mono fs:xl lh:1",
	},
	{
		name: "Outfit",
		use: "The text in the extension's popup",
		href: "https://fonts.google.com/specimen/Outfit",
		className: "ff:outfit fs:xl lh:1",
	},
];

const LINK = "c:label td:u h:c:accent fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";

/** Saves a file, rather than opening it. */
function Download({ href, label }: { href: string; label: string }) {
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			render={<a href={href} download />}
			nativeButton={false}
		>
			{label}
		</Button>
	);
}

/** Copies a value, and says so for a moment. */
function Copy({ value }: { value: string }) {
	const [done, setDone] = useState(false);
	return (
		<Button
			variant="secondary"
			size="sm"
			shape="none"
			aria-label={`Copy ${value}`}
			onClick={() => {
				void navigator.clipboard.writeText(value).then(() => {
					setDone(true);
					setTimeout(() => setDone(false), 1500);
				});
			}}
		>
			<span className="ff:mono">{done ? "Copied" : value}</span>
		</Button>
	);
}

function Section({
	title,
	text,
	children,
}: {
	title: string;
	text: ReactNode;
	children?: ReactNode;
}) {
	return (
		<section className="d:f fd:c g:6">
			<header className="d:f fd:c g:2">
				<h2 className="m:0 ff:mono fs:md fw:500">{title}</h2>
				<p className="m:0 fs:sm c:hint lh:5 max-w:160">{text}</p>
			</header>
			{children}
		</section>
	);
}

const TILES = {
	light: "bg:white",
	dark: "bg:black",
} as const;

/** One version of a logo on its own background, with its two files. */
function Tile({
	file,
	theme,
	size,
}: {
	file: string;
	theme: keyof typeof TILES;
	size: string;
}) {
	const name = `/brand/${file}-on-${theme}`;
	return (
		<figure className="d:f fd:c m:0 bw:1 bc:line">
			<div className={`d:f ai:c jc:c h:48 p:8 @md:h:56 ${TILES[theme]}`}>
				<img src={`${name}.svg`} alt="" className={`d:b w:auto ${size}`} />
			</div>
			<figcaption className="d:f ai:c jc:sb g:3 p:3 btw:1 btc:line">
				<span className="fs:sm c:hint">
					On {theme === "light" ? "light" : "dark"}
				</span>
				<span className="d:f g:2">
					<Download href={`${name}.svg`} label="SVG" />
					<Download href={`${name}.png`} label="PNG" />
				</span>
			</figcaption>
		</figure>
	);
}

const ROW =
	"d:f fd:c g:3 py:5 bbw:1 bbc:line @md:fd:r @md:ai:c @md:jc:sb @md:g:8";

function BrandPage() {
	return (
		<div className="d:f fd:c min-h:dvh bg:paper c:label ff:mono fs:md s::bg:accent/25 s::c:label">
			<Band>
				<Header />
			</Band>
			<main className="d:f fd:c fg:1">
				<Band grow>
					<article className="d:f fd:c g:14 py:10 px:4 @md:py:14 @md:px:8">
						<header className="d:f fd:c g:3 max-w:160">
							<h1 className="m:0 ff:sans fw:400 fs:4xl @md:fs:5xl lh:1">
								Brand
							</h1>
							<p className="m:0 fs:sm c:hint lh:5">
								Prisharp's logo, colors and fonts, free to use in a post, an
								article or a talk. Please keep the logo's colors and
								proportions.
							</p>
						</header>

						{ARTWORK.map((art) => (
							<Section key={art.file} title={art.title} text={art.text}>
								<div className="d:g gtc:1 g:4 @md:gtc:2">
									<Tile file={art.file} theme="light" size={art.size} />
									<Tile file={art.file} theme="dark" size={art.size} />
								</div>
							</Section>
						))}

						<Section
							title="Icon"
							text="The mark on its own square, as browsers show it in a tab and phones on a home screen."
						>
							<figure className="d:f fd:c m:0 bw:1 bc:line @md:w:fc">
								<div className="d:f ai:c jc:c g:8 p:8 bg:raised">
									<img
										src="/apple-touch-icon.png"
										alt=""
										className="d:b w:20 h:20"
									/>
									<img src="/icon.png" alt="" className="d:b w:8 h:8" />
								</div>
								<figcaption className="d:f ai:c jc:sb g:3 p:3 btw:1 btc:line">
									<span className="fs:sm c:hint">Square</span>
									<span className="d:f g:2">
										<Download href="/icon.svg" label="SVG" />
										<Download href="/apple-touch-icon.png" label="PNG" />
									</span>
								</figcaption>
							</figure>
						</Section>

						<Section
							title="Colors"
							text="Each color has a value for light backgrounds and one for dark. Click a value to copy it."
						>
							<ul className="m:0 p:0 lst:none btw:1 btc:line">
								{COLORS.map((color) => (
									<li key={color.name} className={ROW}>
										<div className="d:f ai:c g:4 min-w:0">
											<span
												aria-hidden="true"
												className="d:f fs:0 w:12 h:12 bw:1 bc:line"
											>
												<span
													className="d:b w:50% bg:var(--light)"
													style={{ "--light": color.light } as CSSProperties}
												/>
												<span
													className="d:b w:50% bg:var(--dark)"
													style={{ "--dark": color.dark } as CSSProperties}
												/>
											</span>
											<div className="d:f fd:c g:1">
												<span className="ff:sans fs:xxl lh:1">
													{color.name}
												</span>
												<span className="fs:sm c:hint">{color.use}</span>
											</div>
										</div>
										<div className="d:f ai:c g:2">
											<span className="w:12 fs:sm c:hint">Light</span>
											<Copy value={color.light} />
											<span className="w:12 ml:2 fs:sm c:hint">Dark</span>
											<Copy value={color.dark} />
										</div>
									</li>
								))}
							</ul>
						</Section>

						<Section title="Name" text="How to write it in a sentence.">
							<div className="d:f fd:c g:4 max-w:160 fs:sm lh:5">
								<p className="m:0">
									<span className="ff:sans fs:3xl lh:1">Prisharp</span>
								</p>
								<p className="m:0 c:hint">
									One word, with only the P in capitals: Prisharp. Not PriSharp,
									Pri-sharp or PRISHARP. The website is written in lowercase:
									prisharp.com.
								</p>
							</div>
						</Section>

						<Section
							title="Fonts"
							text="All three are free, under the SIL Open Font License."
						>
							<ul className="m:0 p:0 lst:none btw:1 btc:line">
								{FONTS.map((font) => (
									<li key={font.name} className={ROW}>
										<div className="d:f fd:c g:2 min-w:0">
											<span className={font.className}>{font.name}</span>
											<span className="fs:sm c:hint">{font.use}</span>
										</div>
										<a href={font.href} className={`fs:sm ${LINK}`}>
											Google Fonts
										</a>
									</li>
								))}
							</ul>
						</Section>
					</article>
				</Band>
			</main>
			<Band last>
				<Footer />
			</Band>
		</div>
	);
}

createRoot(document.getElementById("root") as HTMLElement).render(
	<StrictMode>
		<TooltipProvider>
			<BrandPage />
		</TooltipProvider>
	</StrictMode>,
);
