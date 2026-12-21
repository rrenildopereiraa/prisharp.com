export default {
	id: "trpc",
	name: "tRPC",
	website: "https://trpc.io",
	npm: "@trpc/client",
	category: "JS library",
	signals: [
		// the batched calls its client makes: /trpc/<procedure>?batch=1&input=
		{ resource: /\/trpc\/[\w.,]+\?batch=1&input=/ },
		// the name its client gives its errors: words in a script, so half
		// the evidence
		{
			script:
				/\.name\s*=\s*["'`]TRPCClientError["'`]|["'`]TRPCClientError["'`]\s*===|===\s*["'`]TRPCClientError["'`]/,
			label: "TRPCClientError in its code",
			weight: 50,
		},
	],
};
