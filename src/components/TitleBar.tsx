import { motion } from "motion/react";
import { TOUR_PAUSE_BUTTON, TOUR_PLAY_BUTTON, WORKSPACE_TITLE } from "../constants";
import { top } from "../theme";

interface ITitleBarProps {
	isTourRunning: boolean;
	onToggleTour: () => void;
}

export const TitleBar = (props: ITitleBarProps): React.JSX.Element => {
	const label: string = props.isTourRunning ? TOUR_PAUSE_BUTTON : TOUR_PLAY_BUTTON;
	return (
		<motion.div className="ttl" variants={top}>
			<motion.i whileHover={{ scale: 1.5 }} />
			<motion.i whileHover={{ scale: 1.5 }} />
			<motion.i whileHover={{ scale: 1.5 }} />
			<span>{WORKSPACE_TITLE}</span>
			<button type="button" className="tour-toggle" aria-label={label} title={label} onClick={props.onToggleTour}>
				<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					{props.isTourRunning ? <path d="M7 5h3v14H7zM14 5h3v14h-3z" /> : <path d="m8 5 11 7-11 7z" />}
				</svg>
			</button>
		</motion.div>
	);
};
