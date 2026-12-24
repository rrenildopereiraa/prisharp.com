import { useLayoutEffect } from "react";

// a right-hand drawer that keeps to the page's lines: it starts on the column's
// right one when the space beside the column is as wide as the drawer needs. On
// a narrower screen it covers part of the column.
/** For evidence, whose traces are long. */
export const FRAMED = "w:max(24rem,var(--beside-column,0px)) max-w:100%";
/** For a list of sites, with the logos beside each. */
export const FRAMED_LIST = "w:max(35rem,var(--beside-column,0px)) max-w:100%";
// under the drawer's own top border, so its line lands on the header's
/** The drawer's title bar, whose line carries on the header's. */
export const FRAMED_BAR = "min-h:max(3.5rem,var(--header-line,0px))";

/**
 * Tells an open drawer where the page's lines are: how far down the screen the
 * header's is, none once the page has scrolled past it, and how much room there
 * is from the column's right one to the screen's edge, the line included.
 */
export function useLines(container: HTMLElement | null, open: boolean) {
	useLayoutEffect(() => {
		const header = container?.querySelector("header");
		if (!container || !header || !open) return;
		const measure = () => {
			// the header fills the column up to its lines
			const { bottom, right } = header.getBoundingClientRect();
			const beside = container.getBoundingClientRect().right - right;
			container.style.setProperty("--header-line", `${Math.max(0, bottom)}px`);
			container.style.setProperty("--beside-column", `${beside}px`);
		};
		measure();
		addEventListener("resize", measure);
		return () => removeEventListener("resize", measure);
	}, [container, open]);
}
