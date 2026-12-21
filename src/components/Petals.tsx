import { motion } from "motion/react";
import { PETAL_COUNT, PETAL_ICONS } from "../constants";

const petals = Array.from({ length: PETAL_COUNT }, (_, index) => ({
	id: index,
	icon: PETAL_ICONS[index % PETAL_ICONS.length],
	left: (index * 37) % 100,
	size: 14 + ((index * 5) % 12),
	duration: 14 + ((index * 3) % 9),
	delay: (index * 1.7) % 8,
}));

/** Flowers and sparkles drifting up behind the page */
export const Petals = (): React.JSX.Element => {
	return (
		<div className="petals" aria-hidden="true">
			{petals.map((petal) => (
				<motion.span
					key={petal.id}
					className="petal"
					style={{ left: `${petal.left}%`, fontSize: `${petal.size / 16}rem` }}
					initial={{ y: "110vh", opacity: 0 }}
					animate={{ y: "-12vh", x: [0, 24, -24, 12], rotate: 360, opacity: [0, 0.55, 0.55, 0] }}
					transition={{ duration: petal.duration, delay: petal.delay, repeat: Infinity, ease: "linear" }}
				>
					{petal.icon}
				</motion.span>
			))}
		</div>
	);
};
