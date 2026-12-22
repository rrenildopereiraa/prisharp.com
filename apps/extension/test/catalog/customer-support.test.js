import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page } from "../helpers.js";

test("support, analytics, auth and content services, from what they load", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://client.crisp.chat/l.js",
					"https://widget.intercom.io/widget/abc123",
					"https://cloud.umami.is/script.js",
					"https://acme.eu.auth0.com/oauth/token",
					"https://cdn.sanity.io/images/abc123/production/photo-1200x800.jpg",
				],
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Auth0",
		"Crisp",
		"Intercom",
		"Sanity",
		"Umami",
	]);
});

test("self-hosted Umami and Crisp, from their globals", () => {
	const js = { "umami.track": true, CRISP_WEBSITE_ID: "abc" };
	assert.deepEqual(names(detect(page({ js }), technologies)).sort(), [
		"Crisp",
		"Umami",
	]);
});

test("support chats, from their widgets", () => {
	finds([
		{ name: "Tawk.to", page: { js: { Tawk_API: true } } },
		{
			name: "Tawk.to",
			page: {
				resources: ["https://embed.tawk.to/521727297ca1334016000005/18nms7gql"],
			},
		},
		{ name: "LiveChat", page: { js: { LiveChatWidget: true } } },
		{
			name: "LiveChat",
			page: { resources: ["https://cdn.livechatinc.com/tracking.js"] },
		},
		{ name: "Tidio", page: { js: { tidioChatApi: true } } },
		{ name: "Tidio", page: { resources: ["https://code.tidio.co/abc123.js"] } },
		{ name: "Olark", page: { js: { "olark.configure": true } } },
		{
			name: "Olark",
			page: { resources: ["https://static.olark.com/jsclient/loader.js"] },
		},
		{ name: "Gorgias", page: { js: { GorgiasChat: true } } },
		{
			name: "Gorgias",
			page: {
				resources: [
					"https://config.gorgias.chat/bundle-loader/01J5V1J9ZV18ZCZZZ6ZCFDGFE5",
				],
			},
		},
		{ name: "Zoho SalesIQ", page: { js: { "$zoho.salesiq": true } } },
		{
			name: "Zoho SalesIQ",
			page: { resources: ["https://salesiq.zohopublic.com/widget?wc=siq71b2"] },
		},
		{ name: "Chatwoot", page: { js: { chatwootSDK: true } } },
		{
			name: "Chatwoot",
			page: { resources: ["https://app.chatwoot.com/packs/js/sdk.js"] },
		},
		{ name: "Smartsupp", page: { js: { "_smartsupp.key": "b52835d3" } } },
		{
			name: "Smartsupp",
			page: { resources: ["https://www.smartsuppchat.com/loader.js?"] },
		},
		{ name: "JivoChat", page: { js: { jivo_api: true } } },
		{
			name: "JivoChat",
			page: { resources: ["https://code.jivosite.com/widget/abc"] },
		},
		{ name: "Featurebase", page: { js: { Featurebase: true } } },
		{
			name: "Featurebase",
			page: { resources: ["https://do.featurebase.app/js/sdk.js"] },
		},
		{ name: "HubSpot Chat", page: { js: { HubSpotConversations: true } } },
		{
			name: "HubSpot Chat",
			page: {
				resources: ["https://js.usemessages.com/conversations-embed.js"],
			},
		},
	]);
});

test("Drift, from its chat widget", () => {
	finds([
		{
			name: "Drift",
			page: {
				resources: [
					"https://js.driftt.com/include/1796121900000/99n26rrufgk6.js",
				],
			},
		},
		{ name: "Drift", page: { js: { "drift.embedId": "99n26rrufgk6" } } },
	]);
	// a global named drift that no Drift widget set
	const found = names(detect(page({ js: { drift: true } }), technologies));
	assert.ok(!found.includes("Drift"));
});

test("2 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Ada",
			page: { resources: ["https://static.ada.support/embed2.js"] },
		},
		{
			name: "Freshchat",
			page: { resources: ["https://wchat.freshchat.com/js/widget.js"] },
		},
	]);
});

test("Kapa.ai and Chatbase, from the widgets they load", () => {
	finds([
		{
			name: "Kapa.ai",
			page: { resources: ["https://widget.kapa.ai/kapa-widget.bundle.js"] },
		},
		{ name: "Kapa.ai", page: { js: { "Kapa.setSourceGroupIDs": true } } },
		{
			name: "Chatbase",
			page: { resources: ["https://www.chatbase.co/embed.min.js"] },
		},
	]);
});

test("a policy that allows Kapa.ai, or Chatbase's own pages, is neither", () => {
	const found = names(
		detect(
			page({
				headers: {
					"content-security-policy": "script-src https://widget.kapa.ai",
				},
				resources: ["https://www.chatbase.co/pricing"],
			}),
			technologies,
		),
	);
	assert.deepEqual(found, []);
});
