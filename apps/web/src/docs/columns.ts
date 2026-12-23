import { useSyncExternalStore } from "react";

const WIDE = "(min-width: 64rem)";
const MIDDLE = "(min-width: 40rem)";

const read = () =>
	matchMedia(WIDE).matches ? 3 : matchMedia(MIDDLE).matches ? 2 : 1;

const subscribe = (changed: () => void) => {
	const queries = [matchMedia(WIDE), matchMedia(MIDDLE)];
	for (const query of queries) query.addEventListener("change", changed);
	return () => {
		for (const query of queries) query.removeEventListener("change", changed);
	};
};

/** How many columns the list of technologies has: three, two, or a phone's one. */
export const useColumns = () => useSyncExternalStore(subscribe, read, () => 1);
