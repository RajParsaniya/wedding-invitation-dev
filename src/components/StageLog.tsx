import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { STAGE_LOG_COMMAND } from "../constants";
import { EStageStatus } from "../enums";
import { useTypewriter } from "../hooks";
import { SOFT_SPRING } from "../theme";
import type { WeddingEvent } from "../type";
import { StringUtils } from "../utils";

interface IStageLogProps {
	event: WeddingEvent;
	stageNumber: number;
	status: EStageStatus;
	isOpen: boolean;
}

interface IStageLogContentProps {
	event: WeddingEvent;
	stageNumber: number;
	status: EStageStatus;
	isReduced: boolean;
}

const StageLogContent = (props: IStageLogContentProps): React.JSX.Element => {
	const command: string = StringUtils.replace(STAGE_LOG_COMMAND, String(props.stageNumber));
	const { typed } = useTypewriter(command, !props.isReduced);
	const isPassed: boolean = props.status === EStageStatus.PASSED;
	const details = [
		{ label: "તારીખ", value: props.event.date.replace(/^તા\.\s*/, "") },
		{ label: "તિથિ", value: props.event.tithi.replace(/^સં\.\s*/, "") },
		{ label: "સમય", value: props.event.time },
	];

	return (
		<motion.div
			className="log-panel"
			initial={props.isReduced ? false : { clipPath: "inset(0 0 100% 0 round 8px)", scale: 0.96, opacity: 0 }}
			animate={{ clipPath: "inset(0 0 0% 0 round 8px)", scale: 1, opacity: 1 }}
			exit={{ clipPath: "inset(0 0 100% 0 round 8px)", scale: 0.97, opacity: 0 }}
			transition={{ duration: props.isReduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
		>
			<div className="log-command">
				<div className="log-prompt" aria-label={command}>
					<span className="log-command-size" aria-hidden="true">{command}</span>
					<span aria-hidden="true">{props.isReduced ? command : typed}</span>
				</div>
				<motion.span
					key={isPassed ? "passed" : "pending"}
					className={`log-exit${isPassed ? " ok" : ""}`}
					initial={props.isReduced ? false : { opacity: 0, y: -4 }}
					animate={{ opacity: 1, y: 0 }}
					transition={props.isReduced ? { duration: 0 } : SOFT_SPRING}
				>
					exit code: {isPassed ? "0 ✓" : "—"}
				</motion.span>
			</div>
			<dl className="log-details">
				{details.map((detail, index) => (
					<motion.div
						key={detail.label}
						className="log-detail"
						initial={props.isReduced ? false : { opacity: 0, x: -12 }}
						animate={{ opacity: 1, x: 0 }}
						transition={props.isReduced ? { duration: 0 } : { ...SOFT_SPRING, delay: 0.12 + index * 0.085 }}
					>
						<dt>{detail.label}</dt>
						<dd>{detail.value}</dd>
					</motion.div>
				))}
			</dl>
		</motion.div>
	);
};

export const StageLog = (props: IStageLogProps): React.JSX.Element => {
	const isReduced: boolean = useReducedMotion() ?? false;

	return (
		<AnimatePresence initial={false}>
			{props.isOpen && (
				<motion.div
					className="log"
					initial={{ height: 0, opacity: 0 }}
					animate={{ height: "auto", opacity: 1 }}
					exit={{ height: 0, opacity: 0 }}
					transition={isReduced ? { duration: 0 } : { ...SOFT_SPRING, opacity: { duration: 0.25 } }}
				>
					<StageLogContent event={props.event} stageNumber={props.stageNumber} status={props.status} isReduced={isReduced} />
				</motion.div>
			)}
		</AnimatePresence>
	);
};
