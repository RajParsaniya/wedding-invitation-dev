import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { BLESSINGS_THANKS, BLESSINGS_THANKS_MESSAGE, KSHAMA_HEADING, POEM_HEADING } from "../constants";
import { item, stagger } from "../theme";
import { BlessingsChoice } from "./BlessingsChoice";

interface IBlessingsProps {
	poem: Array<string>;
	names: string;
	kshama: string;
}

export const Blessings = (props: IBlessingsProps): React.JSX.Element => {
	const [isAcknowledged, setIsAcknowledged] = useState<boolean>(false);
	const isReduced: boolean = useReducedMotion() ?? false;
	const tahukoId: string = useId();
	const kshamaId: string = useId();
	const thanksId: string = useId();
	const thanksRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const thanks: HTMLDivElement | null = thanksRef.current;
		if (!isAcknowledged || !thanks) return;
		thanks.scrollIntoView({ behavior: isReduced ? "auto" : "smooth", block: "nearest" });
	}, [isAcknowledged, isReduced]);

	return (
		<motion.div className="blessings" variants={stagger}>
			<section className="blessings-tahuko" aria-labelledby={tahukoId}>
				<motion.h2 id={tahukoId} className="blessings-heading" variants={item}>
					{POEM_HEADING}
				</motion.h2>
				{props.poem.map((line) => (
					<motion.p key={line} className="blessings-line" variants={item}>
						{line}
					</motion.p>
				))}
				<motion.p className="nms blessings-names" variants={item}>
					{props.names}
				</motion.p>
			</section>
			<section className="blessings-invitation" aria-labelledby={kshamaId}>
				<motion.h2 id={kshamaId} className="blessings-heading blessings-separated-heading" variants={item}>
					{KSHAMA_HEADING}
				</motion.h2>
				<motion.p className="blessings-line blessings-invitation-message" variants={item}>
					{props.kshama}
				</motion.p>
				<motion.div className="blessings-response" variants={item}>
					{!isAcknowledged && <BlessingsChoice isReduced={isReduced} thanksId={thanksId} onAcknowledge={() => setIsAcknowledged(true)} />}
					<div id={thanksId} role="status" aria-live="polite">
						{isAcknowledged && (
							<motion.div
								ref={thanksRef}
								className="blessings-thanks"
								variants={stagger}
								initial={isReduced ? false : "hidden"}
								animate="show"
							>
								<motion.h2 variants={item}>{BLESSINGS_THANKS}</motion.h2>
								<motion.p variants={item}>{BLESSINGS_THANKS_MESSAGE}</motion.p>
							</motion.div>
						)}
					</div>
				</motion.div>
			</section>
		</motion.div>
	);
};
