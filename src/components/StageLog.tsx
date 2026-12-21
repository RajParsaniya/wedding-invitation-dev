import { AnimatePresence, motion } from "motion/react";
import { useTypewriter } from "../hooks";

interface IStageLogProps {
	text: string;
	isOpen: boolean;
}

export const StageLog = (props: IStageLogProps): React.JSX.Element => {
	const { typed } = useTypewriter(props.text, props.isOpen);

	return (
		<AnimatePresence initial={false}>
			{props.isOpen && (
				<motion.div
					className="log"
					initial={{ height: 0, opacity: 0 }}
					animate={{ height: "auto", opacity: 1 }}
					exit={{ height: 0, opacity: 0 }}
					transition={{ duration: 0.3 }}
				>
					<pre>{typed}</pre>
				</motion.div>
			)}
		</AnimatePresence>
	);
};
