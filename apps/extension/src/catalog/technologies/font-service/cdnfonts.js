export default {
	id: "cdnfonts",
	name: "CDNFonts",
	website: "https://www.cdnfonts.com",
	category: "Font service",
	// its fonts and their stylesheets, less the copy of Font Awesome it serves
	signals: [
		{ resource: /\/\/fonts\.cdnfonts\.com\/(?:css\/(?!font-?awesome)|s\/)/ },
	],
};
