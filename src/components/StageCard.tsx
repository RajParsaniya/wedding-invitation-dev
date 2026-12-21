import { motion } from "motion/react";
import { STAGE_LOG_TEXT } from "../constants";
import { EStageStatus } from "../enums";
import { fromLeft, SPRING } from "../theme";
import type { WeddingEvent } from "../type";
import { StringUtils } from "../utils";
import { StageLog } from ".";

interface IStageCardProps {
	event: WeddingEvent;
	index: number;
	status: EStageStatus;
	eta: string;
	isOpen: boolean;
	onClick: () => void;
}

export const StageCard = (props: IStageCardProps): React.JSX.Element => {
	const chip: string = props.status === EStageStatus.PASSED ? "ok" : props.status === EStageStatus.RUNNING ? "r" : "q";
	const icon: string = props.status === EStageStatus.PASSED ? "✔" : props.status === EStageStatus.RUNNING ? "◉" : "●";
	const log: string = StringUtils.replace(STAGE_LOG_TEXT, props.event.id, props.event.date, props.event.tithi, props.event.time, props.status);

	return (
		<motion.li className="st" variants={fromLeft}>
			<motion.span
				className="node"
				initial={{ scale: 0, rotate: -90 }}
				animate={{ scale: 1, rotate: 0, y: [0, -4, 0] }}
				transition={{
					scale: { type: "spring", delay: 0.3 + props.index * 0.14 },
					rotate: { type: "spring", delay: 0.3 + props.index * 0.14 },
					y: { repeat: Infinity, duration: 3 + props.index * 0.3, ease: "easeInOut" },
				}}
				whileHover={{ scale: 1.25, rotate: 12 }}
			>
				{props.event.icon}
			</motion.span>
			<motion.div
				className="card"
				role="button"
				tabIndex={0}
				aria-expanded={props.isOpen}
				whileHover={{ y: -2 }}
				whileTap={{ scale: 0.985 }}
				onClick={props.onClick}
				onKeyDown={(event) => {
					if (event.key === "Enter" || event.key === " ") {
						event.preventDefault();
						props.onClick();
					}
				}}
			>
				<div className="row">
					<h3>{props.event.name}</h3>
					<span className="tt">{props.event.time}</span>
				</div>
				<p className="mu">
					{props.event.date} · {props.event.tithi}
				</p>
				<div className="meta">
					<motion.span
						key={props.status}
						className={`chip ${chip}`}
						initial={{ scale: 0.5, opacity: 0 }}
						animate={{ scale: 1, opacity: 1 }}
						transition={SPRING}
					>
						{icon} {props.status}
					</motion.span>
					<span className="eta">{props.eta}</span>
					<motion.span className="ch" animate={{ rotate: props.isOpen ? 180 : 0 }}>
						▾
					</motion.span>
				</div>
				<StageLog text={log} isOpen={props.isOpen} />
			</motion.div>
		</motion.li>
	);
};
