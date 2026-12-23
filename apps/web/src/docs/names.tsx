import { Fragment } from "react";
import { catalog } from "virtual:catalog/docs";
import { CATEGORIES, slug } from "./category";
import { Heading, LINK, Text } from "./layout";

/**
 * Every technology by name, under its category: what the technologies page
 * says before its JavaScript runs, and to a reader that never runs it.
 */
export function Names() {
	return (
		<div className="d:f fd:c g:6">
			{CATEGORIES.map(([category]) => (
				<section key={category} id={slug(category)} className="d:f fd:c g:2">
					<Heading>{category}</Heading>
					<Text>
						{catalog
							.filter((tech) => tech.category === category)
							.sort((a, b) =>
								a.name.localeCompare(b.name, "en", { sensitivity: "base" }),
							)
							.map((tech, index) => (
								<Fragment key={tech.id}>
									{index > 0 && ", "}
									{tech.page ? (
										<a href={`/technologies/${tech.id}/`} className={LINK}>
											{tech.name}
										</a>
									) : (
										tech.name
									)}
								</Fragment>
							))}
					</Text>
				</section>
			))}
		</div>
	);
}
