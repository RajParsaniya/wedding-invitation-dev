import { AnimatePresence, motion } from "motion/react";
import { MUSIC_SOURCE } from "../constants";
import { ETab, ETour } from "../enums";
import { useApp, useMusic } from "../hooks";
import { tabs } from "../static";
import { fade, windowShell } from "../theme";
import { Boot, Explorer, Fireworks, Pane, Petals, ScrollProgress, StatusBar, TabBar, Terminal, TitleBar, ToolBar, TourBar } from ".";

export const App = (): React.JSX.Element => {
	const {
		canvasRef,
		mainRef,
		tabsRef,
		now,
		countdown,
		isBooted,
		index,
		tab,
		slide,
		mode,
		tour,
		isAutoRun,
		isVenueAutoRun,
		guest,
		onOpen,
		onStop,
		onScheduleComplete,
		onVenueComplete,
		onClickTab,
		onClickNext,
		onClickMode,
	} = useApp();

	const { audioRef, isMusicPlaying, onStartMusic, onToggleMusic, onMusicPlay, onMusicPause } = useMusic();

	const onOpenWorkspace = (): void => {
		onStartMusic();
		onOpen();
	};

	return (
		<>
			<audio
				ref={audioRef}
				src={MUSIC_SOURCE}
				loop
				preload="auto"
				onPlay={onMusicPlay}
				onPause={onMusicPause}
				onError={onMusicPause}
			/>
			<Fireworks canvasRef={canvasRef} />
			<AnimatePresence>{!isBooted && <Boot key="boot" onOpen={onOpenWorkspace} />}</AnimatePresence>
			{isBooted && (
				<motion.div
					className="win"
					variants={windowShell}
					initial="hidden"
					animate="show"
					onPointerDownCapture={onStop}
					onKeyDownCapture={onStop}
					onWheel={onStop}
					onTouchStart={onStop}
				>
					<Petals />
					<TitleBar />
					<div className="body">
						<Explorer tabs={tabs} index={index} onClickTab={onClickTab} />
						<div className="editor">
							<TabBar tabs={tabs} index={index} tabsRef={tabsRef} onClickTab={onClickTab} />
							<ToolBar mode={mode} onClickMode={onClickMode} />
							<TourBar tour={tour} isLastTab={tab.id === ETab.BLESSINGS} />
							<ScrollProgress key={tab.id} mainRef={mainRef} tab={tab.id} isHidden={tour === ETour.COMPLETED} />
							<motion.main ref={mainRef} variants={fade} data-auto-tour={tour === ETour.RUNNING || undefined}>
								<AnimatePresence mode="wait" custom={slide}>
									<Pane
										key={index}
										tab={tab}
										next={tabs[index + 1]}
										slide={slide}
										mode={mode}
										now={now}
										countdown={countdown}
										isAutoRun={isAutoRun}
										isVenueAutoRun={isVenueAutoRun}
										onScheduleComplete={onScheduleComplete}
										onVenueComplete={onVenueComplete}
										guest={guest}
										onClickNext={onClickNext}
									/>
								</AnimatePresence>
							</motion.main>
							<Terminal countdown={countdown} />
						</div>
					</div>
					<StatusBar language={tab.language} isMusicPlaying={isMusicPlaying} onToggleMusic={onToggleMusic} />
				</motion.div>
			)}
		</>
	);
};
