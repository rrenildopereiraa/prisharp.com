import Button from "@/components/ui/button";
import { LISTS, RECENT, slug } from "./category";
import { categoryIcon } from "./icons";

/**
 * The recently added, then every category A to Z, each with its count in
 * grey, as a book's index lists them. The one on screen is raised in the accent.
 */
export function CategoryIndex({
	current,
	onPick,
}: {
	current: string;
	/** Called once a category is picked, as the phone's drawer closes on it. */
	onPick?: () => void;
}) {
	return (
		<ul className="m:0 p:0 sst:none d:f fd:c">
			{LISTS.map(([name, count]) => {
				const here = name === current;
				const Icon = categoryIcon(name);
				return (
					<li
						key={name}
						// a line sets it apart from the categories
						className={name === RECENT ? "pb:2 mb:2 bbw:1 bbc:line" : undefined}
					>
						<Button
							render={<a href={`#${slug(name)}`} />}
							nativeButton={false}
							variant={here ? "secondary" : "ghost"}
							size="sm"
							shape="none"
							aria-current={here ? "true" : undefined}
							onClick={onPick}
							className={`w:100% jc:sb fw:400 td:none h:bg:raised ${here ? "c:accent" : "c:label"}`}
						>
							<span className="d:f ai:c g:2">
								<Icon aria-hidden="true" className="fs:0 w:4 h:4" />
								{name}
							</span>
							<span className="c:hint">{count}</span>
						</Button>
					</li>
				);
			})}
		</ul>
	);
}
