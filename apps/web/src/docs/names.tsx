import { catalog } from "virtual:catalog/docs";
import { CATEGORIES, slug } from "./category";
import { Heading, Text } from "./layout";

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
							.map((tech) => tech.name)
							.sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base" }))
							.join(", ")}
					</Text>
				</section>
			))}
		</div>
	);
}
