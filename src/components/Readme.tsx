import { AnimatePresence, motion } from "motion/react";
import {
	BADGE_BLESSINGS,
	BADGE_BUILD,
	BADGE_DATE,
	BADGE_DEPLOY,
	BADGE_PASSING,
	BADGE_PERCENT,
	DAYS_LABEL,
	FOOTER_TEXT,
	GITHUB_URL,
	HOURS_LABEL,
	MINUTES_LABEL,
	README_HINT,
	SECONDS_LABEL,
	WITH_TEXT,
} from "../constants";
import { item, pop, stagger } from "../theme";
import type { Countdown, Couple } from "../type";
import { StringUtils } from "../utils";

interface IReadmeProps {
	couple: Couple;
	countdown: Countdown;
}

/** One countdown box, the digits flip every time the value changes */
const CountdownBox = (props: { value: number; label: string }): React.JSX.Element => {
	const text: string = StringUtils.toGujaratiDigits(StringUtils.pad(props.value));

	return (
		<motion.div variants={pop}>
			<span className="flip">
				<AnimatePresence mode="popLayout" initial={false}>
					<motion.b
						key={text}
						initial={{ y: "-100%", opacity: 0 }}
						animate={{ y: 0, opacity: 1 }}
						exit={{ y: "100%", opacity: 0 }}
						transition={{ duration: 0.25 }}
					>
						{text}
					</motion.b>
				</AnimatePresence>
			</span>
			<small>{props.label}</small>
		</motion.div>
	);
};

export const Readme = (props: IReadmeProps): React.JSX.Element => {
	return (
		<motion.div className="hero" variants={stagger}>
			<motion.div className="tag" variants={item}>
				{props.couple.tag}
			</motion.div>
			<motion.p className="mu" variants={item}>
				{props.couple.title}
			</motion.p>
			<motion.h1 variants={pop}>{props.couple.groom}</motion.h1>
			<motion.div className="sg" variants={item}>
				<motion.span
					style={{ display: "inline-block" }}
					animate={{ scale: [1, 1.25, 1] }}
					transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
				>
					{WITH_TEXT}
				</motion.span>
			</motion.div>
			<motion.h1 variants={pop}>{props.couple.bride}</motion.h1>
			<motion.div className="dt" variants={item}>
				{props.couple.date}
			</motion.div>
			<motion.div className="bd" variants={stagger}>
				<motion.span variants={pop}>
					<i>{BADGE_BUILD}</i>
					<b className="g">{BADGE_PASSING}</b>
				</motion.span>
				<motion.span variants={pop}>
					<i>{BADGE_BLESSINGS}</i>
					<b>{BADGE_PERCENT}</b>
				</motion.span>
				<motion.span variants={pop}>
					<i>{BADGE_DEPLOY}</i>
					<b>{BADGE_DATE}</b>
				</motion.span>
			</motion.div>
			<motion.div className="cd" variants={stagger}>
				<CountdownBox value={props.countdown.days} label={DAYS_LABEL} />
				<CountdownBox value={props.countdown.hours} label={HOURS_LABEL} />
				<CountdownBox value={props.countdown.minutes} label={MINUTES_LABEL} />
				<CountdownBox value={props.countdown.seconds} label={SECONDS_LABEL} />
			</motion.div>
			<motion.p className="hint" variants={item}>
				<motion.span style={{ display: "inline-block" }} animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
					{README_HINT}
				</motion.span>
			</motion.p>
			<motion.a className="credit" variants={item} whileHover={{ scale: 1.08, x: 4 }} target="_blank" rel="noopener noreferrer" href={GITHUB_URL}>
				{FOOTER_TEXT}
			</motion.a>
		</motion.div>
	);
};
