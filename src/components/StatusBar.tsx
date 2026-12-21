import { motion } from "motion/react";
import { STATUS_LANGUAGE_TEXT, STATUS_TEXT } from "../constants";
import { bottom } from "../theme";
import { StringUtils } from "../utils";

interface IStatusBarProps {
	language: string;
}

export const StatusBar = (props: IStatusBarProps): React.JSX.Element => {
	return (
		<motion.div className="sb" variants={bottom}>
			<span>{STATUS_TEXT}</span>
			<motion.span key={props.language} className="r" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
				{StringUtils.replace(STATUS_LANGUAGE_TEXT, props.language)}
			</motion.span>
		</motion.div>
	);
};
