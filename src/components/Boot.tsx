import { motion } from "motion/react";
import { OPEN_BUTTON, SKIP_BUTTON } from "../constants";
import { useBoot } from "../hooks";
import { SPRING } from "../theme";

interface IBootProps {
	onOpen: () => void;
}

export const Boot = (props: IBootProps): React.JSX.Element => {
	const { lines, progress, isReady } = useBoot();

	return (
		<motion.div id="boot" exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }} transition={{ duration: 0.5 }}>
			<button id="sk" onClick={props.onOpen}>
				{SKIP_BUTTON}
			</button>
			<div id="bl">
				{lines.map((line, index) => (
					<motion.div
						key={index}
						className={line.className}
						initial={{ opacity: 0, x: -14 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.2 }}
					>
						{line.text}
					</motion.div>
				))}
			</div>
			<div id="bar">
				<motion.i animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
			</div>
			<motion.button
				id="go"
				initial={{ opacity: 0, scale: 0.7 }}
				animate={isReady ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.7 }}
				transition={SPRING}
				whileHover={{ scale: 1.07 }}
				whileTap={{ scale: 0.94 }}
				onClick={props.onOpen}
				autoFocus
			>
				{OPEN_BUTTON}
			</motion.button>
		</motion.div>
	);
};
