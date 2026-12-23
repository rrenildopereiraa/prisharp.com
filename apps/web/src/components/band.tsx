import type { ReactNode } from "react";

/**
 * One band of the page: a hairline across the whole width under it, and on
 * wider screens two more down the sides of the column.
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
			</div>
		</div>
	);
}
