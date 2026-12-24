import { Input } from "@base-ui/react/input";
import {
	IconArrowDown,
	IconArrowRight,
	IconArrowUp,
	IconSearch,
	IconX,
} from "@tabler/icons-react";
import { useHotkey } from "@tanstack/react-hotkeys";
import {
	type KeyboardEvent,
	type MouseEvent,
	useContext,
	useEffect,
	useId,
	useMemo,
	useRef,
	useState,
} from "react";
import { flushSync } from "react-dom";
import { count } from "virtual:catalog";
import Button from "@/components/ui/button";
import { FOCUS, INPUT_TEXT } from "@/components/ui/style";
import { predict } from "@/docs/search";
import { DarkContext } from "@/theme";
import type { Item } from "./search-items";

// what it finds carries every technology, so it loads only once it's near
const load = () => import("./search-items");
type Found = Awaited<ReturnType<typeof load>>;

/** ⌘ on a Mac, Ctrl elsewhere, as the field shows the shortcut. */
const MAC = /Mac|iPhone|iPad/.test(navigator.platform);

// the box and the text over it share their size, border and padding. The
// text over it draws what was typed as well as the prediction, so the two line
// up exactly; the box itself only draws its caret, selection and placeholder.
const BOX = `w:100% h:11 bw:1 pl:10 pr:3 ${INPUT_TEXT}`;

const KEY = "d:if ai:c h:5 px:1 bw:1 bc:rim bg:paper c:label fs:xs";

/** Keeps the caret in the field while something under it is pressed. */
const hold = (event: MouseEvent) => event.preventDefault();

/** The mark of what is predicted: a logo, else its letter, or an icon. */
function Mark({ item, logosOf }: { item: Item; logosOf: Found["logosOf"] }) {
	const dark = useContext(DarkContext);
	const [logos, setLogos] = useState<Record<string, string>>();
	const category = "logo" in item.mark ? item.mark.category : undefined;
	useEffect(() => {
		if (category === undefined) return;
		let current = true;
		setLogos(undefined);
		void logosOf(category).then((files) => current && setLogos(files));
		return () => {
			current = false;
		};
	}, [category, logosOf]);
	if ("icon" in item.mark) return <item.mark.icon className="w:4 h:4" />;
	// blank until they arrive, so no letter flashes first
	if (!logos) return null;
	const { logo } = item.mark;
	const file = (dark && logos[`${logo}-dark`]) || logos[logo];
	return file ? (
		<img src={file} alt="" draggable={false} data-logo className="w:5 h:5" />
	) : (
		<span className="d:f ai:c jc:c w:5 h:5 bg:well fs:sm fw:500">
			{item.name[0]}
		</span>
	);
}

/**
 * The site's search, in the header: it finishes the name being typed in grey.
 * Tab, the right arrow or Enter opens it, and the up and down arrows go
 * through the other names that match: technologies, categories and the docs'
 * pages. ⌘K (Ctrl+K off a Mac) goes to it. On a phone a button opens it
 * across the header.
 */
export function Search() {
	const id = useId();
	const input = useRef<HTMLInputElement>(null);
	const [found, setFound] = useState<Found>();
	const [value, setValue] = useState("");
	const [index, setIndex] = useState(0);
	const [focused, setFocused] = useState(false);
	// whether a phone shows the field over its header
	const [wide, setWide] = useState(false);

	const near = () => void load().then(setFound);
	const matches = useMemo(
		() => (found ? predict(found.items, value) : []),
		[found, value],
	);
	const shown = matches[index];

	const type = (next: string) => {
		setValue(next);
		setIndex(0);
	};
	const step = (by: number) =>
		setIndex((current) => (current + by + matches.length) % matches.length);
	const start = () => {
		// drawn before it takes the focus, which a phone only allows during the tap
		flushSync(() => setWide(true));
		input.current?.focus();
	};
	const leave = () => {
		type("");
		setWide(false);
		input.current?.blur();
	};
	const open = () => {
		if (!shown) return;
		leave();
		shown.tech.open();
	};

	useHotkey(
		"Mod+K",
		() => {
			// a drawer or a dialog over the page keeps the focus to itself
			if (document.querySelector("[role=dialog][data-open]")) return;
			start();
			input.current?.select();
		},
		{ ignoreInputs: false },
	);

	const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
		const field = event.currentTarget;
		const atEnd = field.selectionStart === field.value.length;
		if (event.key === "Escape") {
			event.preventDefault();
			if (value === "") leave();
			else type("");
		} else if (!shown) {
			return;
		} else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
			event.preventDefault();
			step(event.key === "ArrowDown" ? 1 : -1);
		} else if (
			(event.key === "Tab" && !event.shiftKey) ||
			(event.key === "ArrowRight" && atEnd) ||
			// Enter also ends a word in an input method, such as a Japanese one
			(event.key === "Enter" && !event.nativeEvent.isComposing)
		) {
			event.preventDefault();
			open();
		}
	};

	const asked = value.trim() !== "";
	return (
		<>
			<Button
				variant="secondary"
				size="sm"
				shape="none"
				aria-label="Search"
				onPointerEnter={near}
				onClick={start}
				className="fs:0 h:8 w:8 px:0 c:hint h:c:label @md:d:none"
			>
				<IconSearch aria-hidden="true" className="w:4 h:4" />
			</Button>
			<search
				className={`${wide ? "p:a i:0 zi:20 d:f bg:paper px:4" : "d:none"} ai:c g:3 fs:0 @md:d:f @md:p:r @md:i:auto @md:px:0 @md:w:72 @lg:w:120`}
			>
				<div className="p:r d:f ai:c fg:1 min-w:0">
					<span
						aria-hidden="true"
						className="p:a l:3 zi:10 d:f ai:c jc:c w:5 h:5 c:hint pe:none"
					>
						{shown && found ? (
							<Mark item={shown.tech} logosOf={found.logosOf} />
						) : (
							<IconSearch className="w:4 h:4" />
						)}
					</span>
					<Input
						ref={input}
						type="text"
						enterKeyHint="go"
						aria-label="Search"
						aria-keyshortcuts={MAC ? "Meta+K" : "Control+K"}
						aria-describedby={asked ? id : undefined}
						value={value}
						onValueChange={type}
						onKeyDown={onKeyDown}
						onPointerEnter={near}
						onFocus={() => {
							near();
							setFocused(true);
						}}
						onBlur={() => setFocused(false)}
						placeholder={`Search ${count} technologies`}
						autoComplete="off"
						spellCheck={false}
						className={`${BOX} ${FOCUS} bg:field bs-o:key bc:rim c:transparent cc:label p::c:hint`}
					/>
					<span
						aria-hidden="true"
						className={`${BOX} p:a t:0 l:0 d:f ai:c bc:transparent ws:p o:h pe:none`}
					>
						<span className="c:label">{value}</span>
						{shown && (
							<span className="c:hint">
								{shown.rest ?? (
									<>
										{"  "}
										<IconArrowRight className="d:ib w:3 h:3 va:m" />
										{` ${shown.tech.name}`}
									</>
								)}
							</span>
						)}
					</span>
					{!asked && (
						<kbd
							aria-hidden="true"
							className="d:none p:a r:4 c:hint ff:mono fs:xs pe:none @lg:d:i @pc:d:none"
						>
							{MAC ? "⌘K" : "Ctrl K"}
						</kbd>
					)}
					{/* what is predicted, and what the keys do; a tap does the same */}
					{asked && focused && (
						<div className="p:a l:0 r:0 t:calc(100%+0.25rem) zi:20 d:f bw:1 bc:rim bg:raised bs-o:pop fs:sm">
							{shown ? (
								<>
									<button
										type="button"
										tabIndex={-1}
										onMouseDown={hold}
										onClick={open}
										className="d:f ai:c g:2 fg:1 min-w:0 m:0 py:2 px:3 bw:0 bg:transparent c:label ff:mono fs:sm ta:l c:p h:c:accent"
									>
										<kbd aria-hidden="true" className={`${KEY} @pc:d:none`}>
											Tab
										</kbd>
										<span className="min-w:0 ow:bw">
											{shown.tech.name}
											<span className="d:b c:hint fs:xs">
												{shown.tech.kind}
											</span>
										</span>
									</button>
									{matches.length > 1 && (
										<span className="d:f ai:c g:1 px:3 c:hint fs:xs ws:nw">
											<span className="pr:1">
												{index + 1} of {matches.length}
											</span>
											{[
												{ label: "Previous", by: -1, Arrow: IconArrowUp },
												{ label: "Next", by: 1, Arrow: IconArrowDown },
											].map(({ label, by, Arrow }) => (
												<button
													key={label}
													type="button"
													tabIndex={-1}
													aria-label={label}
													onMouseDown={hold}
													onClick={() => step(by)}
													className={`${KEY} m:0 c:p h:c:accent @pc:h:8 @pc:px:2`}
												>
													<Arrow aria-hidden="true" className="w:3 h:3" />
												</button>
											))}
										</span>
									)}
								</>
							) : (
								<p className="m:0 py:2 px:3 c:hint">
									{found
										? "Nothing by that name. Prisharp may not detect it yet."
										: "Loading technologies…"}
								</p>
							)}
						</div>
					)}
					{/* for a screen reader, which can't see the grey text */}
					<p
						id={id}
						aria-live="polite"
						className="p:a m:0 w:calc(1px) h:calc(1px) o:h ws:nw"
					>
						{asked && found
							? shown
								? `Tab opens ${shown.tech.name}, ${shown.tech.kind}. ${index + 1} of ${matches.length}.`
								: "Nothing by that name."
							: ""}
					</p>
				</div>
				<Button
					variant="secondary"
					size="sm"
					shape="none"
					aria-label="Close search"
					onClick={leave}
					className="fs:0 h:11 w:11 px:0 @md:d:none"
				>
					<IconX aria-hidden="true" className="w:4 h:4" />
				</Button>
			</search>
		</>
	);
}
