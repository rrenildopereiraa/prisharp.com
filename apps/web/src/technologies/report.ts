import { REPO } from "@/links";

/** The form to report something wrong with a technology, with its name in it. */
export const reportOf = (name: string) =>
	`${REPO}/issues/new?${new URLSearchParams({
		template: "wrong.yml",
		title: `${name}: `,
		technology: name,
	}).toString()}`;
