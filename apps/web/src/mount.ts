import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";

/**
 * Draws a page in the browser, in place of the text its HTML came with, and
 * returns it, so the build can write that text (see prerender.tsx).
 */
export const mount = (page: ReactNode) => {
	if (!import.meta.env.SSR) {
		createRoot(document.getElementById("root") as HTMLElement).render(page);
	}
	return page;
};
