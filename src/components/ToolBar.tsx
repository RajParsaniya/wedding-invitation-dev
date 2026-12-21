import { motion } from "motion/react";
import { BREADCRUMB_TEXT, PREVIEW_BUTTON, SOURCE_BUTTON } from "../constants";
import { EViewMode } from "../enums";
import { SOFT_SPRING, top } from "../theme";

interface IToolBarProps {
	mode: EViewMode;
	onClickMode: (mode: EViewMode) => void;
}

export const ToolBar = (props: IToolBarProps): React.JSX.Element => {
	const modes: Array<{ mode: EViewMode; label: string }> = [
		{ mode: EViewMode.PREVIEW, label: PREVIEW_BUTTON },
		{ mode: EViewMode.SOURCE, label: SOURCE_BUTTON },
	];

	return (
		<motion.div className="bar" variants={top}>
			<span>{BREADCRUMB_TEXT}</span>
			<div className="seg">
				{modes.map((item) => (
					<motion.button
						key={item.mode}
						aria-pressed={props.mode === item.mode}
						whileTap={{ scale: 0.92 }}
						onClick={() => props.onClickMode(item.mode)}
					>
						{props.mode === item.mode && <motion.i layoutId="mode-pill" className="pill" transition={SOFT_SPRING} />}
						<span>{item.label}</span>
					</motion.button>
				))}
			</div>
		</motion.div>
	);
};
