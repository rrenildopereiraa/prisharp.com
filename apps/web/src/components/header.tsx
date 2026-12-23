import { Search } from "@/components/search";
import Button from "@/components/ui/button";
import { Mark } from "@/components/mark";
import { BROWSER, UNSUPPORTED } from "@/browser";

export function Header() {
	return (
		<header className="p:r d:f ai:c g:3 h:14 px:4 @md:h:18 @md:g:6 @md:px:8">
			<a
				href="/"
				className="d:f fg:1 @md:fb:0 ai:c g:3 c:label td:none fv:os:s fv:ow:2 fv:oo:4 fv:oc:focus"
			>
				<Mark className="h:6 w:5" />
				<span className="ff:sans fw:400 ls:2 fs:xl @md:fs:xxl">Prisharp</span>
			</a>
			<Search />
			<nav className="d:f @md:fg:1 @md:fb:0 jc:fe">
				{!UNSUPPORTED && (
					// the hero's button, which opens where to get it from; on a page
					// without one, the browsers page says the same
					<Button
						onClick={() => {
							const install = document.getElementById("install");
							if (install) install.click();
							else location.href = "/docs/browsers/";
						}}
						size="sm"
						shape="none"
						className="us:none"
					>
						Add to {BROWSER}
					</Button>
				)}
			</nav>
		</header>
	);
}
