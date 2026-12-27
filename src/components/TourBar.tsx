import { AnimatePresence, motion } from "motion/react";
import { TOUR_TEXT } from "../constants";
import { ETour } from "../enums";
import { tourBar } from "../theme";

interface ITourBarProps {
	tour: ETour;
	isRewinding: boolean;
}

export const TourBar = (props: ITourBarProps): React.JSX.Element | null => {
	if (props.isRewinding) return null;

	return (
		<AnimatePresence>
			{(props.tour === ETour.IDLE || props.tour === ETour.RUNNING) && (
				<motion.div id="tb" variants={tourBar} initial="hidden" animate="show" exit="hidden">
					<span>{TOUR_TEXT}</span>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
