import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { GIT_LOG_COMMAND, TERMINAL_COUNTDOWN_TEXT, TERMINAL_LABEL, TERMINAL_USER, UPTIME_COMMAND, TALL_SCREEN_HEIGHT, WIDE_SCREEN_WIDTH } from "../constants";
import { commits } from "../static";
import { bottom } from "../theme";
import type { Countdown } from "../type";
import { StringUtils } from "../utils";

interface ITerminalProps {
	countdown: Countdown;
}

export const Terminal = (props: ITerminalProps): React.JSX.Element => {
	const ref = useRef<HTMLDetailsElement>(null);
	const { days, hours, minutes, seconds } = props.countdown;
	const text: string = StringUtils.replace(TERMINAL_COUNTDOWN_TEXT, String(days), StringUtils.pad(hours), StringUtils.pad(minutes), StringUtils.pad(seconds));

	// open by default only on big screens, phones and laptops keep the page area larger
	useEffect(() => {
		if (ref.current) ref.current.open = window.innerWidth > WIDE_SCREEN_WIDTH && window.innerHeight >= TALL_SCREEN_HEIGHT;
	}, []);

	return (
		<motion.details className="term" ref={ref} variants={bottom}>
			<summary>
				{TERMINAL_LABEL} &nbsp;·&nbsp; {text}
			</summary>
			<div>
				<span className="p">{TERMINAL_USER}</span>:~$ {GIT_LOG_COMMAND}
				{"\n"}
				{commits.map((commit) => (
					<span key={commit.hash}>
						<span className="hs">{commit.hash}</span> {commit.message}
						{"\n"}
					</span>
				))}
				<span className="p">{TERMINAL_USER}</span>:~$ {UPTIME_COMMAND}
				{"\n"}
				{text}
				{"\n"}
				<span className="p">{TERMINAL_USER}</span>:~$ <span className="cur" />
			</div>
		</motion.details>
	);
};
