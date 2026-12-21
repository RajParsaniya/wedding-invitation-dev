import { motion } from "motion/react";
import { KSHAMA_HEADING, POEM_HEADING } from "../constants";
import { item, pop, stagger } from "../theme";

interface IBlessingsProps {
	poem: Array<string>;
	names: string;
	kshama: string;
}

export const Blessings = (props: IBlessingsProps): React.JSX.Element => {
	return (
		<>
			<motion.h2 variants={item}>{POEM_HEADING}</motion.h2>
			<motion.p className="poem" variants={stagger}>
				{props.poem.map((line, index) => (
					<motion.span key={index} style={{ display: "block" }} variants={item}>
						{line}
					</motion.span>
				))}
			</motion.p>
			<motion.p className="nms" variants={pop}>
				{props.names}
			</motion.p>
			<motion.h2 variants={item}>{KSHAMA_HEADING}</motion.h2>
			<motion.p className="mu c" variants={item}>
				{props.kshama}
			</motion.p>
		</>
	);
};
