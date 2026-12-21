import { motion } from "motion/react";
import { WORKSPACE_TITLE } from "../constants";
import { top } from "../theme";

export const TitleBar = (): React.JSX.Element => {
	return (
		<motion.div className="ttl" variants={top}>
			<motion.i whileHover={{ scale: 1.5 }} />
			<motion.i whileHover={{ scale: 1.5 }} />
			<motion.i whileHover={{ scale: 1.5 }} />
			<span>{WORKSPACE_TITLE}</span>
		</motion.div>
	);
};
