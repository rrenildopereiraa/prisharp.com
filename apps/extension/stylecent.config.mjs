import { defineConfig } from "stylecentcss";

// The popup is drawn in prisharp.com's style: Outfit for its text, the
// site's Instrument Serif for the Prisharp logotype, Geist Mono for code,
// cool greys and the one cobalt accent, light and dark. The color names and
// values are the site's, from apps/web/stylecent.config.mjs, so a color reads
// the same in both places. The fonts ship inside the extension (see src/popup/base.css).
export default defineConfig({
	source: ["./src/**/*.{html,js}"],
	output: "./src/popup/popup.css",
	theme: {
		fonts: {
			sans: '"Outfit Variable", ui-sans-serif, system-ui, sans-serif',
			serif: '"Instrument Serif", ui-serif, Georgia, serif',
			mono: '"Geist Mono Variable", ui-monospace, Menlo, Consolas, monospace',
		},
		colors: {
			// the page behind the panel, and a row under the pointer
			paper: { light: "#f3f4f7", dark: "#0d0f14" },
			// the panel itself
			raised: { light: "#ffffff", dark: "#161921" },
			label: { light: "#101218", dark: "#eef0f5" },
			hint: { light: "#5b6070", dark: "#9aa1b2" },
			line: { light: "#e0e2e8", dark: "#1e222b" },
			rim: { light: "#c7cbd5", dark: "#2f3542" },
			well: { light: "#eaecf1", dark: "#0a0c10" },
			accent: { light: "#2b44ff", dark: "#8394ff" },
			logo: { light: "#8394ff", dark: "#b7c2ff" },
			"on-fill": { light: "#ffffff", dark: "#0d0f14" },
			// the edge of a filled key
			edge: { light: "oklch(0.18 0.008 286)", dark: "oklch(0.1 0.004 290)" },
			focus: { light: "#2b44ff", dark: "#8394ff" },
		},
		boxShadow: {
			// the raised edges of the site's buttons: a white key, a filled one
			key: "inset 0 1px 0 light-dark(oklch(1 0 0), oklch(1 0 0 / .11)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .1), oklch(0 0 0 / .45)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .4))",
			"key-fill":
				"inset 0 1px 0 light-dark(oklch(1 0 0 / .14), oklch(1 0 0 / .7)), 0 1px 0 light-dark(oklch(0.18 0.008 286 / .25), oklch(0 0 0 / 0)), 0 2px 4px -1px light-dark(oklch(0.18 0.008 286 / .2), oklch(0 0 0 / .35))",
			// the settings' switches and radios, raised like glass: a groove when off,
			// lit with a rim and a glow in the accent when on, and the switch's knob
			groove:
				"inset 0 0 0 1px light-dark(#c7cbd5, #2f3542), inset 0 0 0 2px light-dark(oklch(1 0 0 / .7), oklch(1 0 0 / .03)), inset 0 3px 5px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .5))",
			box: "inset 0 0 0 1px light-dark(#b3b8c5, #454c5c), inset 0 0 0 2px light-dark(oklch(1 0 0), oklch(1 0 0 / .04)), 0 2px 3px light-dark(oklch(0.18 0.008 286 / .08), oklch(0 0 0 / .4))",
			lit: "inset 0 0 0 1px light-dark(#1c30c9, #6a7df5), inset 0 0 0 3px oklch(1 0 0 / .28), 0 3px 8px light-dark(#2b44ff40, #8394ff59)",
			knob: "0 0 0 1px oklch(0.18 0.008 286 / .22), inset 0 0 0 2px oklch(1 0 0 / .8), inset 0 -6px 6px oklch(0.18 0.008 286 / .07), 0 2px 4px oklch(0.18 0.008 286 / .25)",
		},
		easings: {
			// the knob settles just past its place, then back
			spring: "cubic-bezier(0.3, 1.35, 0.5, 1)",
		},
		states: {
			// a setting that is on, or the choice picked
			on: "[aria-checked=true]",
		},
	},
});
