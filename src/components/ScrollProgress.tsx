import { motion, useScroll, useSpring } from "motion/react";
import { type RefObject } from "react";

interface IScrollProgressProps {
	mainRef: RefObject<HTMLElement | null>;
}

/** Thin reading-progress line that follows the scroll position of the page */
export const ScrollProgress = (props: IScrollProgressProps): React.JSX.Element => {
	const { scrollYProgress } = useScroll({ container: props.mainRef });
	const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 });

	return <motion.div className="scroll" style={{ scaleX }} />;
};
