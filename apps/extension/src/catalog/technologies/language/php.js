export default {
	// What the server reports in `x-powered-by`, which can be out of date or
	// left behind by a proxy. PHP behind a WordPress site that doesn't say so
	// is not shown. VK's KPHP compiler sends `KPHP/…`, which is not PHP.
	id: "php",
	name: "PHP",
	website: "https://www.php.net",
	category: "Language",
	note: "What the server reports",
	signals: [{ header: ["x-powered-by", /(?:^|[\s,])PHP\/(\d+(?:\.\d+)*)/] }],
};
