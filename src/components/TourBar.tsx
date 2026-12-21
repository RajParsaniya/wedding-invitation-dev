import { AnimatePresence, motion } from "motion/react";
import { TOUR_TEXT } from "../constants";
import { ETour } from "../enums";
import { top } from "../theme";

interface ITourBarProps {
	tour: ETour;
}

export const TourBar = (props: ITourBarProps): React.JSX.Element => {
	return (
		<AnimatePresence>
			{props.tour !== ETour.STOPPED && (
				<motion.div id="tb" variants={top} exit={{ height: 0, opacity: 0, paddingTop: 0, paddingBottom: 0 }}>
					<span>{TOUR_TEXT}</span>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
