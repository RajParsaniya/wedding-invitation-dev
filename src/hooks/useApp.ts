import { type RefObject, useEffect, useState } from "react";
import { WEDDING_TIMESTAMP } from "../constants";
import { EViewMode, ESlide, ETour } from "../enums";
import { tabs } from "../static";
import type { Countdown, Tab } from "../type";
import { DateUtils } from "../utils";
import { useFireworks, useGuest, useNavigation, useNow, useTour } from ".";

interface IAppExports {
	canvasRef: RefObject<HTMLCanvasElement | null>;
	mainRef: RefObject<HTMLElement | null>;
	tabsRef: RefObject<HTMLDivElement | null>;
	now: number;
	countdown: Countdown;
	isBooted: boolean;
	index: number;
	tab: Tab;
	slide: ESlide;
	mode: EViewMode;
	tour: ETour;
	isAutoRun: boolean;
	isVenueAutoRun: boolean;
	guest?: string;
	onOpen: () => void;
	onStop: () => void;
	onScheduleComplete: () => void;
	onVenueComplete: () => void;
	onClickTab: (index: number) => void;
	onClickNext: () => void;
	onClickMode: (mode: EViewMode) => void;
}

export const useApp = (): IAppExports => {
	const [isBooted, setIsBooted] = useState<boolean>(false);

	const { now } = useNow();
	const { guest } = useGuest();
	const { canvasRef, fire } = useFireworks();
	const { index, tab, slide, mode, mainRef, tabsRef, goTo, onClickTab, onClickNext, onClickMode } = useNavigation(isBooted, fire);
	const { tour, isAutoRun, isVenueAutoRun, onStop, onScheduleComplete, onVenueComplete } = useTour(isBooted, index, mainRef, goTo);

	const countdown: Countdown = DateUtils.countdown(DateUtils.toTime(WEDDING_TIMESTAMP) - now);

	useEffect(() => {
		if (!isBooted) return;
		const onKeyDown = (event: KeyboardEvent): void => {
			if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
			const next: number = index + (event.key === "ArrowRight" ? 1 : -1);
			if (next < 0 || next >= tabs.length) return;
			onStop();
			goTo(next);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isBooted, index, goTo, onStop]);

	const onOpen = (): void => {
		setIsBooted(true);
		fire();
	};

	return {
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
	};
};
