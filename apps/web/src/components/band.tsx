import type { ReactNode } from "react";

/**
 * A small diamond where two hairlines of the frame meet. It is 7px, an odd
 * size, so its middle pixel sits on the 1px lines; an even one can't center on
 * them. It reaches outside the column, so it shows only once there is room on
 * either side, and sits over the next band's hairline.
 */
function Diamond({ side }: { side: "l" | "r" }) {
	return (
		<svg
			aria-hidden="true"
			width="7"
			height="7"
			viewBox="0 0 7 7"
			className={`d:none p:a b:-1 zi:10 c:rim @xl:d:b ${side === "l" ? "l:-1" : "r:-1"}`}
		>
			<path d="M3.5 0 7 3.5 3.5 7 0 3.5z" fill="currentColor" />
		</svg>
	);
}

/**
 * One band of the page: a hairline across the whole width under it, and on
 * wider screens two more down the sides of the column, with a diamond at the corners.
 */
export function Band({
	children,
	className = "",
	grow = false,
	last = false,
}: {
	children: ReactNode;
	className?: string;
	/** Takes the height left over, so the page fits the screen. */
	grow?: boolean;
	/** The bottom band: no hairline under it. */
	last?: boolean;
}) {
	return (
		<div
			className={`${last ? "" : "bbw:1 bbc:line"} ${grow ? "d:f fd:c fg:1 min-h:0" : ""}`}
		>
			<div
				className={`p:r w:100% max-w:260 mx:auto @md:blw:1 @md:brw:1 @md:blc:line @md:brc:line ${grow ? "fg:1 min-h:0" : ""} ${className}`}
			>
				{children}
				{!last && <Diamond side="l" />}
				{!last && <Diamond side="r" />}
			</div>
		</div>
	);
}
