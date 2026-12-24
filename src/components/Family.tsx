import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import { DARSHANA_HEADING, FAMILY_HEADING, FAMILY_HIGHLIGHT_START, FAMILY_HIGHLIGHT_STEP, MOSAL_HEADING } from "../constants";
import { CARD_HOVER, CARD_TAP, slowStagger, SOFT_SPRING } from "../theme";
import type { FamilyPairs } from "../type";
import { CardEntrance, ExpandIcon, FamilyList } from ".";

interface IFamilyProps {
	family: FamilyPairs;
	mosal: Array<string>;
	darshana: FamilyPairs;
	autoRun: boolean;
}

interface IFamilySectionProps {
	title: string;
	highlightAt: number;
	autoRun: boolean;
	isHighlighted: boolean;
	onHighlight: (title: string) => void;
	children: ReactNode;
}

const FamilySection = (props: IFamilySectionProps): React.JSX.Element => {
	const id: string = useId();
	const cardRef = useRef<HTMLElement>(null);
	const isInView: boolean = useInView(cardRef, { once: true, amount: 0.1 });
	const [isOpen, setIsOpen] = useState<boolean>(true);
	const isReduced: boolean = useReducedMotion() ?? false;
	const { autoRun, highlightAt, title, onHighlight } = props;

	useEffect(() => {
		if (!isInView || !autoRun) return;
		const timer = window.setTimeout(() => onHighlight(title), Math.max(0, highlightAt - performance.now()));
		return () => clearTimeout(timer);
	}, [isInView, autoRun, highlightAt, title, onHighlight]);

	return (
		<CardEntrance className="family-card-entry">
			<motion.section
				ref={cardRef}
				className={`family-branch${props.isHighlighted ? " is-tour-highlight" : ""}`}
				animate={isReduced ? undefined : { y: props.isHighlighted ? -2 : 0 }}
				whileHover={isReduced ? undefined : CARD_HOVER}
				whileTap={isReduced ? undefined : CARD_TAP}
			>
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
	const [startAt] = useState<number>(() => performance.now() + FAMILY_HIGHLIGHT_START);
	const [activeTitle, setActiveTitle] = useState<string>();
	const isHighlighted = (title: string): boolean => props.autoRun && activeTitle === title;

	return (
		<motion.div className="family-graph" variants={slowStagger}>
			<FamilySection title={FAMILY_HEADING} highlightAt={startAt} autoRun={props.autoRun} isHighlighted={isHighlighted(FAMILY_HEADING)} onHighlight={setActiveTitle}>
				<FamilyList pairs={props.family} />
			</FamilySection>
			<FamilySection title={MOSAL_HEADING} highlightAt={startAt + FAMILY_HIGHLIGHT_STEP} autoRun={props.autoRun} isHighlighted={isHighlighted(MOSAL_HEADING)} onHighlight={setActiveTitle}>
				<div className="family-member family-member-single">
					{props.mosal.map((value) => (
						<span key={value}>{value}</span>
					))}
				</div>
			</FamilySection>
			<FamilySection title={DARSHANA_HEADING} highlightAt={startAt + FAMILY_HIGHLIGHT_STEP * 2} autoRun={props.autoRun} isHighlighted={isHighlighted(DARSHANA_HEADING)} onHighlight={setActiveTitle}>
				<FamilyList pairs={props.darshana} />
			</FamilySection>
		</motion.div>
	);
};
