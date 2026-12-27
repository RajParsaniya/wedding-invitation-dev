import { AnimatePresence, motion } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { NEXT_BUTTON } from "../constants";
import { ESlide, ETab, EViewMode } from "../enums";
import { couple, darshana, events, family, invitation, kshama, mapLayout, mosal, names, poem, route, venues } from "../static";
import { immediateStagger, item, pane, stagger } from "../theme";
import type { Countdown, Tab } from "../type";
import { StringUtils } from "../utils";
import { Blessings, Family, Invitation, Readme, Schedule, SourceView, Venues } from ".";

interface IPaneProps {
	tab: Tab;
	tourRun: number;
	next?: Tab;
	slide: ESlide;
	mode: EViewMode;
	now: number;
	countdown: Countdown;
	isAutoRun: boolean;
	isVenueAutoRun: boolean;
	onScheduleComplete: () => void;
	onVenueComplete: () => void;
	guest?: string;
	onClickNext: () => void;
}

export const Pane = (props: IPaneProps): React.JSX.Element => {
	const paneRef = useRef<HTMLElement>(null);
	const [isEntered, setIsEntered] = useState<boolean>(false);

	useLayoutEffect(() => {
		const main = paneRef.current?.closest("main");
		if (main) main.scrollTop = 0;
	}, [props.tab.id]);

	const getPreview = (): React.JSX.Element => {
		switch (props.tab.id) {
			case ETab.README:
				return <Readme couple={couple} countdown={props.countdown} />;
			case ETab.INVITATION:
				return <Invitation lines={invitation} guest={props.guest} />;
			case ETab.SCHEDULE:
				return <Schedule events={events} now={props.now} tourRun={props.tourRun} autoRun={props.isAutoRun} onAutoComplete={props.onScheduleComplete} />;
			case ETab.VENUES:
				return (
					<Venues venues={venues} events={events} route={route} layout={mapLayout} tourRun={props.tourRun} autoRun={props.isVenueAutoRun} onAutoComplete={props.onVenueComplete} />
				);
			case ETab.FAMILY:
				return <Family family={family} mosal={mosal} darshana={darshana} />;
			default:
				return <Blessings poem={poem} names={names} kshama={kshama} />;
		}
	};

	return (
		<motion.section
			ref={paneRef}
			className="pane"
			data-tab={props.tab.id}
			data-tour-run={props.tourRun}
			data-entered={isEntered || undefined}
			custom={props.slide}
			variants={pane}
			initial="enter"
			animate="center"
			exit="exit"
			onAnimationComplete={(definition) => {
				if (props.tab.id === ETab.BLESSINGS && definition === "center") setIsEntered(true);
			}}
		>
			<AnimatePresence mode="wait">
				{props.mode === EViewMode.SOURCE ? (
					<SourceView key="source" tab={props.tab.id} kind={props.tab.kind} guest={props.guest} />
				) : (
					<motion.div key="preview" className="pv" variants={props.tab.id === ETab.BLESSINGS ? immediateStagger : stagger} initial="hidden" animate="show" exit={{ opacity: 0 }}>
						{getPreview()}
						{props.next && (
							<motion.button className="nx" variants={item} whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }} onClick={props.onClickNext}>
								<motion.span
									style={{ display: "inline-block" }}
									animate={{ x: [0, 5, 0] }}
									transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
								>
									{StringUtils.replace(NEXT_BUTTON, props.next.id)}
								</motion.span>
							</motion.button>
						)}
					</motion.div>
				)}
			</AnimatePresence>
		</motion.section>
	);
};
