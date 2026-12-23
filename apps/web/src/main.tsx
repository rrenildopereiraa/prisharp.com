import { StrictMode } from "react";
import { TooltipProvider } from "@/components/tooltip";
import { mount } from "@/mount";
import "./styles.css";
import { App } from "./app";

export const page = mount(
	<StrictMode>
		<TooltipProvider>
			<App />
		</TooltipProvider>
	</StrictMode>,
);
