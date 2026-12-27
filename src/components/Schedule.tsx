import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PIPELINE_LABEL, PIPELINE_NAME, SCHEDULE_HINT, STAGE_ETA_TEXT, TOUR_PIPELINE_STEP, TOUR_PIPELINE_TAIL } from "../constants";
import { usePipeline } from "../hooks";
import { item, slowStagger, SPRING } from "../theme";
import type { WeddingEvent, WeddingEvents } from "../type";
import { DateUtils, ScrollUtils, StringUtils } from "../utils";
import { StageCard } from ".";

interface IScheduleProps {
	events: WeddingEvents;
	now: number;
	autoRun: boolean;
	tourRun: number;
	onAutoComplete: () => void;
}

export const Schedule = (props: IScheduleProps): React.JSX.Element => {
	const [open, setOpen] = useState<number | undefined>(undefined);
	const { statuses, passed, startedAt, isDemo, isBusy, progressText, buttonText, onClickRun } = usePipeline(props.now, props.autoRun, props.tourRun);

	const listRef = useRef<HTMLUListElement>(null);
	const isReduced: boolean | null = useReducedMotion();

	useEffect(() => {
		const main = listRef.current?.closest("main");
		if (!props.autoRun || isReduced || !main || startedAt === undefined) return;
		return ScrollUtils.animate(main, startedAt, TOUR_PIPELINE_STEP * props.events.length);
	}, [props.autoRun, isReduced, startedAt, props.events.length]);

	useEffect(() => {
		if (!props.autoRun || !isReduced || !isBusy) return;
		listRef.current?.querySelectorAll("li")[passed]?.scrollIntoView({ behavior: "auto", block: "nearest", inline: "nearest" });
	}, [props.autoRun, isReduced, isBusy, passed]);

	useEffect(() => {
		if (!props.autoRun || !isDemo || isBusy) return;
		const timer = window.setTimeout(props.onAutoComplete, TOUR_PIPELINE_TAIL);
		return () => clearTimeout(timer);
	}, [props.autoRun, isDemo, isBusy, props.onAutoComplete]);

	const getEta = (event: WeddingEvent): string => {
		const remaining: number = DateUtils.toTime(event.timestamp) - props.now;
		if (isDemo || remaining <= 0) return "";
		return StringUtils.replace(STAGE_ETA_TEXT, String(Math.floor(remaining / 86400000)), StringUtils.pad(Math.floor((remaining % 86400000) / 3600000)));
	};

	return (
		<>
			<motion.div className="phead" variants={item}>
				<span>
					{PIPELINE_LABEL} <b>{PIPELINE_NAME}</b>
				</span>
				<motion.button className="run" disabled={isBusy} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.93 }} onClick={onClickRun}>
					{buttonText}
				</motion.button>
			</motion.div>
			<motion.div className="pgw" variants={item}>
				<div id="pg">
					<motion.i animate={{ width: `${(passed / props.events.length) * 100}%` }} transition={SPRING} />
				</div>
				<span id="pgt">{progressText}</span>
			</motion.div>
			<motion.ul ref={listRef} className="pl" variants={slowStagger}>
				{props.events.map((event, index) => (
					<StageCard
						key={event.id}
						event={event}
						index={index}
						status={statuses[index]}
						eta={getEta(event)}
						isOpen={open === index}
						onClick={() => setOpen(open === index ? undefined : index)}
					/>
				))}
			</motion.ul>
			<motion.p className="hint" variants={item}>
				{SCHEDULE_HINT}
			</motion.p>
		</>
	);
};
