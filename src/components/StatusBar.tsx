import { motion } from "motion/react";
import { MUSIC_LABEL, MUSIC_PAUSE_BUTTON, MUSIC_PLAY_BUTTON, STATUS_LANGUAGE_TEXT, STATUS_TEXT } from "../constants";
import { bottom } from "../theme";
import { StringUtils } from "../utils";

interface IStatusBarProps {
	language: string;
	isMusicPlaying: boolean;
	onToggleMusic: () => void;
}

export const StatusBar = (props: IStatusBarProps): React.JSX.Element => {
	return (
		<motion.div className="sb" variants={bottom}>
			<span className="sb-text">{STATUS_TEXT}</span>
			<div className="sb-controls">
				<motion.span key={props.language} className="r" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
					{StringUtils.replace(STATUS_LANGUAGE_TEXT, props.language)}
				</motion.span>
				<button
					type="button"
					className="music-toggle"
					aria-label={MUSIC_LABEL}
					aria-pressed={props.isMusicPlaying}
					title={props.isMusicPlaying ? MUSIC_PAUSE_BUTTON : MUSIC_PLAY_BUTTON}
					onClick={props.onToggleMusic}
				>
					<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
						<path d="M11 5 6 9H3v6h3l5 4z" />
						{props.isMusicPlaying ? <path d="M15 9a4 4 0 0 1 0 6m3-9a8 8 0 0 1 0 12" /> : <path d="m16 9 6 6m0-6-6 6" />}
					</svg>
				</button>
			</div>
		</motion.div>
	);
};
