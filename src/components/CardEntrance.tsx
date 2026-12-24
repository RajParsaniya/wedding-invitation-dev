import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { fromLeft } from "../theme";

interface ICardEntranceProps {
	className: string;
	children: ReactNode;
	onRevealComplete?: () => void;
}

export const CardEntrance = (props: ICardEntranceProps): React.JSX.Element => {
	const isReduced: boolean = useReducedMotion() ?? false;

	return (
		<motion.div
			className={props.className}
			variants={isReduced ? undefined : fromLeft}
			onAnimationComplete={(definition) => {
				if (definition === "show") props.onRevealComplete?.();
			}}
		>
			{props.children}
		</motion.div>
	);
};
