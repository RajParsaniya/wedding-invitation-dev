import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type ReactNode, useId, useState } from "react";
import { DARSHANA_HEADING, FAMILY_HEADING, MOSAL_HEADING } from "../constants";
import { CARD_HOVER, CARD_TAP, slowStagger, SOFT_SPRING } from "../theme";
import type { FamilyPairs } from "../type";
import { CardEntrance, ExpandIcon, FamilyList } from ".";

interface IFamilyProps {
	family: FamilyPairs;
	mosal: Array<string>;
	darshana: FamilyPairs;
}

interface IFamilySectionProps {
	title: string;
	children: ReactNode;
}

const FamilySection = (props: IFamilySectionProps): React.JSX.Element => {
	const id: string = useId();
	const [isOpen, setIsOpen] = useState<boolean>(true);
	const isReduced: boolean = useReducedMotion() ?? false;

	return (
		<CardEntrance className="family-card-entry">
			<motion.section className="family-branch" whileHover={isReduced ? undefined : CARD_HOVER} whileTap={isReduced ? undefined : CARD_TAP}>
				<h2 className="family-branch-heading">
					<button type="button" aria-label={props.title} aria-expanded={isOpen} aria-controls={id} className="family-branch-toggle" onClick={() => setIsOpen((value) => !value)}>
						<span className="family-declaration">
							<span className="family-keyword">export const</span>{" "}
							<span className="family-branch-title">{props.title}</span>{" "}
							<span className="family-brace">{isOpen ? "= {" : "= { … }"}</span>
						</span>
						<ExpandIcon isOpen={isOpen} />
					</button>
				</h2>
				<AnimatePresence initial={false}>
					{isOpen && (
						<motion.div
							id={id}
							className="family-branch-content"
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={isReduced ? { duration: 0 } : { ...SOFT_SPRING, opacity: { duration: 0.2 } }}
						>
							<div className="family-grid">{props.children}</div>
							<span className="family-brace family-closing-brace" aria-hidden="true">{"}"}</span>
						</motion.div>
					)}
				</AnimatePresence>
			</motion.section>
		</CardEntrance>
	);
};

export const Family = (props: IFamilyProps): React.JSX.Element => {
	return (
		<motion.div className="family-graph" variants={slowStagger}>
			<FamilySection title={FAMILY_HEADING}>
				<FamilyList pairs={props.family} />
			</FamilySection>
			<FamilySection title={MOSAL_HEADING}>
				<div className="family-member family-member-single">
					{props.mosal.map((value) => (
						<span key={value}>{value}</span>
					))}
				</div>
			</FamilySection>
			<FamilySection title={DARSHANA_HEADING}>
				<FamilyList pairs={props.darshana} />
			</FamilySection>
		</motion.div>
	);
};
