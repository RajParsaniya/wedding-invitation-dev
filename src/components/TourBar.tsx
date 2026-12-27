import { AnimatePresence, motion } from "motion/react";
import { TOUR_TEXT } from "../constants";
import { ETour } from "../enums";
import { top } from "../theme";

interface ITourBarProps {
	tour: ETour;
	isLastTab: boolean;
}

export const TourBar = (props: ITourBarProps): React.JSX.Element => {
	return (
		<AnimatePresence>
			{!props.isLastTab && (props.tour === ETour.IDLE || props.tour === ETour.RUNNING) && (
				<motion.div
					id="tb"
					variants={top}
					exit={{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0, borderBottomWidth: 0, transition: { duration: 0.22, ease: "easeInOut" } }}
				>
					<span>{TOUR_TEXT}</span>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
