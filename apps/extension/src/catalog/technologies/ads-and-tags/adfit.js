export default {
	id: "adfit",
	name: "AdFit",
	website: "https://adfit.kakao.com",
	category: "Ads & tags",
	signals: [
		{ resource: /\/\/t1\.daumcdn\.net\/kas\/static\// },
		{ js: "adfit.setKakaoAccountId" },
	],
};
