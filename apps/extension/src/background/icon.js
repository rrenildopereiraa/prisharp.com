// Draws the toolbar icon: Prisharp's mark, with a square tag over its lower
// right that holds the count, or a cross on a page that can't be read.
// Chrome's own badge is a rounded pill whose shape can't be changed, so the
// tag is drawn into the icon itself.

/** The sizes Chrome and Firefox ask for. */
const SIZES = [16, 32];

// The tag's colors, the accent from prisharp.com and a red for the cross. On
// a dark toolbar the accent is lighter, as the mark is.
const ACCENT = { light: "#2b44ff", dark: "#6a7dff" };
const RED = "#e5484d";
const TEXT = "#ffffff";
// The toolbar behind the icon, drawn as a thin edge around the tag.
const TOOLBAR = { light: "#f1f3f4", dark: "#35363a" };

let font;
/** Outfit, the popup's typeface, once: a system sans-serif if it won't load. */
function outfit() {
	font ??= (async () => {
		const fonts = globalThis.fonts ?? globalThis.document?.fonts;
		if (!fonts || typeof FontFace === "undefined") return;
		const face = new FontFace(
			"Outfit",
			`url(${chrome.runtime.getURL("assets/fonts/outfit.woff2")})`,
			{ weight: "100 900" },
		);
		fonts.add(await face.load());
	})().catch(() => {});
	return font;
}

const marks = new Map();
/** The mark for a toolbar's tone at a size, from the icons the manifest uses. */
function mark(tone, size) {
	const key = `${tone}-${size}`;
	if (!marks.has(key)) {
		const url = chrome.runtime.getURL(`assets/icons/action/${key}.png`);
		marks.set(
			key,
			fetch(url)
				.then((response) => response.blob())
				.then((blob) => createImageBitmap(blob)),
		);
	}
	return marks.get(key);
}

/** One size of the icon. */
async function draw(label, tone, size) {
	const canvas = new OffscreenCanvas(size, size);
	const ctx = canvas.getContext("2d");
	const image = await mark(tone, size);
	if (!label) {
		ctx.drawImage(image, 0, 0, size, size);
		return ctx.getImageData(0, 0, size, size);
	}
	// the mark moves up and left to make room for the tag
	ctx.drawImage(image, 0, 0, size * 0.8, size * 0.8);
	const cross = label === "x";
	const height = Math.round(size * 0.6);
	const type = Math.round(height * 0.82);
	ctx.font = `600 ${type}px Outfit, sans-serif`;
	const width = cross
		? height
		: Math.min(
				size,
				Math.max(
					height,
					Math.ceil(ctx.measureText(label).width) + Math.round(size * 0.16),
				),
			);
	const x = size - width;
	const y = size - height;
	ctx.fillStyle = TOOLBAR[tone];
	ctx.fillRect(x - 1, y - 1, width + 2, height + 2);
	ctx.fillStyle = cross ? RED : ACCENT[tone];
	ctx.fillRect(x, y, width, height);
	const middle = [x + width / 2, y + height / 2];
	if (cross) {
		const arm = type * 0.3;
		ctx.strokeStyle = TEXT;
		ctx.lineWidth = Math.max(1.5, type * 0.13);
		ctx.beginPath();
		ctx.moveTo(middle[0] - arm, middle[1] - arm);
		ctx.lineTo(middle[0] + arm, middle[1] + arm);
		ctx.moveTo(middle[0] + arm, middle[1] - arm);
		ctx.lineTo(middle[0] - arm, middle[1] + arm);
		ctx.stroke();
	} else {
		ctx.fillStyle = TEXT;
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		ctx.fillText(label, middle[0], middle[1] + type * 0.05, size);
	}
	return ctx.getImageData(0, 0, size, size);
}

/**
 * The icon for a label ("" for none, "x" for the cross) on a light or dark
 * toolbar, at every size; null where the browser can't draw it.
 */
export async function icon(label, tone) {
	if (typeof OffscreenCanvas === "undefined") return null;
	await outfit();
	const images = await Promise.all(
		SIZES.map((size) => draw(label, tone, size)),
	);
	return Object.fromEntries(SIZES.map((size, i) => [size, images[i]]));
}
