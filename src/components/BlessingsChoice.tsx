import { motion } from "motion/react";
import { useRef, useState } from "react";
import { BLESSINGS_NO, BLESSINGS_YES } from "../constants";

interface IBlessingsChoiceProps {
	isReduced: boolean;
	thanksId: string;
	onAcknowledge: () => void;
}

const DODGE_DURATION: number = 0.45;

export const BlessingsChoice = (props: IBlessingsChoiceProps): React.JSX.Element => {
	const [isAway, setIsAway] = useState<boolean>(false);
	const isDodgingRef = useRef<boolean>(false);

	const onDodge = (): void => {
		if (isDodgingRef.current) return;
		isDodgingRef.current = !props.isReduced;
		setIsAway((value) => !value);
	};

	return (
		<div className="blessings-choices" role="group" aria-label="આમંત્રણ સ્વીકૃતિ">
			<motion.button
				type="button"
				className="blessings-action blessings-yes"
				aria-controls={props.thanksId}
				whileHover={props.isReduced ? undefined : { scale: 1.06, y: -2 }}
				whileTap={props.isReduced ? undefined : { scale: 0.95 }}
				onClick={props.onAcknowledge}
			>
				{BLESSINGS_YES}
			</motion.button>
			<span className="blessings-action blessings-no-size" aria-hidden="true">
				{BLESSINGS_NO}
			</span>
			<motion.div
				className="blessings-no-slider"
				initial={false}
				animate={{ x: isAway ? "100%" : "0%" }}
				transition={{ duration: props.isReduced ? 0 : DODGE_DURATION, ease: "easeInOut" }}
				onAnimationComplete={() => {
					isDodgingRef.current = false;
				}}
			>
				<button
					type="button"
					className="blessings-action blessings-no"
					onPointerEnter={(event) => {
						if (event.pointerType === "mouse") onDodge();
					}}
					onPointerDown={onDodge}
					onClick={(event) => {
						if (event.detail === 0) onDodge();
					}}
				>
					{BLESSINGS_NO}
				</button>
			</motion.div>
		</div>
	);
};
