import { test } from "vite-plus/test";
import { finds } from "../helpers.js";

test("Rspack from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([{ name: "Rspack", page: { jsPrefix: ["rspackChunk"] } }]);
});
