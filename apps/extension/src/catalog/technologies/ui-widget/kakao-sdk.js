export default {
	id: "kakao-sdk",
	name: "Kakao SDK for JavaScript",
	website: "https://developers.kakao.com",
	category: "UI widget",
	// for Kakao Login and sharing to KakaoTalk
	signals: [
		{
			resource:
				/\/\/(?:t1\.kakaocdn\.net\/kakao_js_sdk|developers\.kakao\.com\/sdk\/js)\//,
		},
		{ js: "Kakao.VERSION" },
	],
};
