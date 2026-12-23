type Read = { texts: string[]; at: number };

/**
 * A fingerprint as the text it matches, one line for each of its choices:
 * `cdn\.a\.com\/|b\.js` as "cdn.a.com/" and "b.js". A part that can be many
 * things, such as a version, is "…", and an optional part is left out.
 */
export function examples(pattern: RegExp): string[] {
	const { source } = pattern;

	// one text, up to the group's end; inside a group only its first choice
	const choices = (start: number): Read => {
		const texts = [""];
		let at = start;
		while (at < source.length && source[at] !== ")") {
			if (source[at] === "|") {
				texts.push("");
				at += 1;
				continue;
			}
			const part = piece(at);
			at = part.at;
			texts[texts.length - 1] += part.texts[0];
		}
		return { texts, at };
	};

	// one character, class or group, with how often it repeats
	const piece = (start: number): Read => {
		let at = start + 1;
		let text = source[start];
		let many = false;
		if (text === "^" || text === "$") return { texts: [""], at };
		if (text === "(") {
			const ahead = /^\((?:\?[=!]|\?<[=!])/.test(source.slice(start));
			const open = source.slice(start).match(/^\((?:\?(?:[:=!]|<[=!]))?/);
			const inner = choices(start + (open?.[0].length ?? 1));
			at = inner.at + 1;
			text = ahead ? "" : inner.texts[0];
			if (ahead) return { texts: [""], at };
		} else if (text === "[") {
			while (source[at] !== "]") at += source[at] === "\\" ? 2 : 1;
			const inside = source.slice(start + 1, at);
			at += 1;
			// a quote of either kind is a quote
			many = !/^["']+$/.test(inside);
			text = many ? "…" : '"';
		} else if (text === "\\") {
			const letter = source[at];
			at += 1;
			if (letter === "b" || letter === "B") return { texts: [""], at };
			if (letter === "s") text = " ";
			else if (/[dwDWS]/.test(letter)) {
				text = "…";
				many = true;
			} else text = letter;
		} else if (text === ".") {
			text = "…";
			many = true;
		}
		const times = source.slice(at).match(/^(?:[*+?]|\{[\d,]+\})\??/)?.[0];
		if (times) at += times.length;
		if (times?.startsWith("?") || (times?.startsWith("*") && !many)) text = "";
		return { texts: [text], at };
	};

	const tidy = (text: string) =>
		text
			.replace(/…(?:[.…]*…)+/g, "…")
			.replace(/^…|[?\s]+$/g, "")
			.trim();
	return [...new Set(choices(0).texts.map(tidy))].filter(Boolean);
}
