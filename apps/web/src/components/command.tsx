import { lazy, Suspense, useState } from "react";
import { IconSearch } from "@tabler/icons-react";
import { count } from "virtual:catalog";
import { useHotkey } from "@tanstack/react-hotkeys";
import Button from "@/components/ui/button";
import Dialog from "@/components/ui/dialog";

// the list carries every technology, so it loads only when the menu is near
const load = () => import("./command-list");
const CommandList = lazy(() =>
	load().then((module) => ({ default: module.CommandList })),
);

/** ⌘ on a Mac, Ctrl elsewhere, as the trigger shows the shortcut. */
const MAC = /Mac|iPhone|iPad/.test(navigator.platform);

/**
 * The search over the docs' pages, the categories and every technology,
 * opened by its button in the header or by ⌘K (Ctrl+K off a Mac).
 */
export function Command() {
	const [open, setOpen] = useState(false);
	useHotkey(
		"Mod+K",
		() => {
			void load();
			setOpen((current) => !current);
		},
		{ ignoreInputs: false },
	);
	return (
		<>
			<Button
				variant="secondary"
				size="sm"
				shape="none"
				aria-label="Search"
				aria-keyshortcuts={MAC ? "Meta+K" : "Control+K"}
				onPointerEnter={load}
				onFocus={load}
				onClick={() => setOpen(true)}
				className="fs:0 g:3 h:8 w:8 px:0 us:none c:hint h:c:label @md:jc:fs @md:h:11 @md:w:72 @md:px:4 @lg:w:120"
			>
				<IconSearch aria-hidden="true" className="fs:0 w:4 h:4" />
				<span aria-hidden="true" className="d:none @md:d:b fg:1 ta:l fs:sm">
					Search {count} technologies
				</span>
				<kbd
					aria-hidden="true"
					className="d:none ff:mono fs:xs @lg:d:i @pc:d:none"
				>
					{MAC ? "⌘K" : "Ctrl K"}
				</kbd>
			</Button>
			<Dialog title="Search" open={open} onOpenChange={setOpen} shape="none">
				{open && (
					<Suspense
						fallback={<p className="m:0 fs:sm c:hint">Loading technologies…</p>}
					>
						<CommandList onDone={() => setOpen(false)} />
					</Suspense>
				)}
			</Dialog>
		</>
	);
}
