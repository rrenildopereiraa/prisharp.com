import { expect, it } from "vite-plus/test";
import { predict } from "@/docs/search";
import { items } from "./search-items";

const first = (query: string) => {
	const item = predict(items, query)[0]?.tech;
	return item && [item.name, item.kind];
};

it("predicts technologies, best known first, then categories and the docs", () => {
	expect(first("sh")).toEqual(["Shopify", "E-commerce"]);
	expect(first("nextjs")).toEqual(["Next.js", "App framework"]);
	expect(first("css fr")?.[0]).toBe("CSS framework");
	expect(first("permis")).toEqual(["Permissions", "Docs"]);
	expect(first("no such thing")).toBeUndefined();
});
