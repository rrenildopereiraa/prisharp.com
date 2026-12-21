export default {
	id: "better-auth",
	name: "Better Auth",
	website: "https://www.better-auth.com",
	npm: "better-auth",
	category: "Authentication",
	signals: [
		// the names its client gives what it shares between tabs, and the
		// settings it reads, both kept through minification: words in a
		// script, so half the evidence
		{
			script:
				/["'`]better-auth[:.](?:broadcast-channel|message|focus-manager|online-manager)["'`]|get BETTER_AUTH_TELEMETRY\(\)/,
			label: "better-auth in its code",
			weight: 50,
		},
		// the session its client fetches, at its default base path, a path
		// any site could use: half the evidence too
		{ resource: /\/api\/auth\/get-session(?:[/?]|$)/, weight: 50 },
	],
};
