export default {
	id: "datatables",
	name: "DataTables",
	website: "https://datatables.net",
	npm: "datatables.net",
	category: "UI widget",
	signals: [
		{
			resource:
				/\/\/cdn\.datatables\.net\/|\/(?:jquery\.)?datatables(?:\.\w+)?(?:\.min)?\.(?:js|css)/i,
		},
		{ js: "DataTable.ext" },
	],
};
