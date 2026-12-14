export default {
	id: "lightgallery",
	name: "lightGallery",
	website: "https://www.lightgalleryjs.com",
	npm: "lightgallery",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/lightgallery(?:\.js)?(?:@[\d.]+)?\/|\/lightgallery(?:\.min)?\.(?:js|css)/,
		},
		{ js: "lightGallery" },
	],
};
