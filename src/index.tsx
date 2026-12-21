import { MotionConfig } from "motion/react";
import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./components";

ReactDOM.createRoot(document.getElementById("root")!).render(
	<React.StrictMode>
		<MotionConfig reducedMotion="user">
			<App />
		</MotionConfig>
	</React.StrictMode>
);
