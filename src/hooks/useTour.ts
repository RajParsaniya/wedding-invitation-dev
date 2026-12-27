import { type RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { TOUR_DWELL, TOUR_REWIND_TIME, TOUR_SCROLL_DELAY, TOUR_SCROLL_TAIL, TOUR_START_DELAY } from "../constants";
import { ETab, ETour } from "../enums";
import { tabs } from "../static";
import { ScrollUtils } from "../utils";

interface ITourExports {
	tour: ETour;
	tourRun: number;
	isRewinding: boolean;
	onToggleTour: () => void;
	isAutoRun: boolean;
	isVenueAutoRun: boolean;
	onStop: () => void;
	onScheduleComplete: () => void;
	onVenueComplete: () => void;
}

export const useTour = (isBooted: boolean, index: number, mainRef: RefObject<HTMLElement | null>, goTo: (index: number) => void): ITourExports => {
	const [tour, setTour] = useState<ETour>(ETour.IDLE);
	const [tourRun, setTourRun] = useState<number>(0);
	const [isRewinding, setIsRewinding] = useState<boolean>(false);
	const [isVenueComplete, setIsVenueComplete] = useState<boolean>(false);
	const activeRun = useRef<{ tourRun: number; index: number } | undefined>(undefined);
	const isAutoRun: boolean = tour === ETour.RUNNING && !isRewinding && tabs[index].id === ETab.SCHEDULE;
	const isVenueAutoRun: boolean = tour === ETour.RUNNING && !isRewinding && tabs[index].id === ETab.VENUES;

	useLayoutEffect(() => {
		activeRun.current = tour === ETour.RUNNING ? { tourRun, index } : undefined;
		return () => {
			activeRun.current = undefined;
		};
	}, [tour, tourRun, index]);

	const isCurrentRun = useCallback((): boolean => activeRun.current?.tourRun === tourRun && activeRun.current.index === index, [tourRun, index]);

	const onStop = useCallback((): void => {
		activeRun.current = undefined;
		setIsRewinding(false);
		setTour(ETour.STOPPED);
	}, []);
	const onToggleTour = useCallback((): void => {
		if (tour === ETour.RUNNING) {
			onStop();
			return;
		}
		const main = mainRef.current;
		const pane = main?.querySelector<HTMLElement>("[data-tab]");
		const isAtTop: boolean = !!main && main.scrollTop <= 0 && pane?.dataset.tab === tabs[index].id && !!pane.querySelector(".pv");
		setIsVenueComplete(false);
		setIsRewinding(!isAtTop);
		setTourRun((value) => value + 1);
		setTour(ETour.RUNNING);
	}, [tour, onStop, index, mainRef]);
	const onScheduleComplete = useCallback((): void => {
		if (isAutoRun && isCurrentRun()) goTo(index + 1);
	}, [isAutoRun, isCurrentRun, goTo, index]);

	const onVenueComplete = useCallback((): void => {
		if (isVenueAutoRun && isCurrentRun()) setIsVenueComplete(true);
	}, [isVenueAutoRun, isCurrentRun]);

	useEffect(() => {
		if (!isBooted) return;
		const timer = setTimeout(() => setTour((value) => (value === ETour.IDLE ? ETour.RUNNING : value)), TOUR_START_DELAY);
		return () => clearTimeout(timer);
	}, [isBooted]);

	useEffect(() => {
		const main: HTMLElement | null = mainRef.current;
		if (tour !== ETour.RUNNING || !isRewinding || !main) return;
		const duration: number = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : TOUR_REWIND_TIME;
		return ScrollUtils.rewind(
			main,
			duration,
			() => {
				const pane = main.querySelector<HTMLElement>("[data-tab]");
				return pane?.dataset.tab === tabs[index].id && pane.dataset.tourRun === String(tourRun) && !!pane.querySelector(".pv");
			},
			() => {
				if (isCurrentRun()) setIsRewinding(false);
			}
		);
	}, [tour, isRewinding, tourRun, index, mainRef, isCurrentRun]);

	useEffect(() => {
		const main: HTMLElement | null = mainRef.current;
		if (tour !== ETour.RUNNING || isRewinding || !main || isAutoRun || (isVenueAutoRun && !isVenueComplete)) return;
		const dwell: number = TOUR_DWELL[index];
		if (!dwell) {
			const stop = setTimeout(() => {
				if (isCurrentRun()) onStop();
			}, 0);
			return () => clearTimeout(stop);
		}
		const isLast: boolean = index === tabs.length - 1;
		const canScroll = (): boolean => {
			const pane = main.querySelector<HTMLElement>("[data-tab]");
			if (pane?.dataset.tab !== tabs[index].id || pane.dataset.tourRun !== String(tourRun)) return false;
			return !isLast || pane.dataset.entered === "true";
		};

		if (isLast) {
			return ScrollUtils.animate(main, performance.now(), dwell, canScroll, () => {
				if (isCurrentRun()) setTour(ETour.COMPLETED);
			});
		}

		const delay: number = isVenueAutoRun ? 0 : TOUR_SCROLL_DELAY;
		const tail: number = TOUR_SCROLL_TAIL - TOUR_SCROLL_DELAY;
		const duration: number = dwell - delay - tail;
		const stopScroll = ScrollUtils.animate(main, performance.now() + delay, duration, canScroll);
		const next = setTimeout(() => {
			if (isCurrentRun()) goTo(index + 1);
		}, dwell);

		return () => {
			clearTimeout(next);
			stopScroll();
		};
	}, [tour, tourRun, isRewinding, index, goTo, mainRef, isAutoRun, isVenueAutoRun, isVenueComplete, isCurrentRun, onStop]);

	return { tour, tourRun, isRewinding, isAutoRun, isVenueAutoRun, onToggleTour, onStop, onScheduleComplete, onVenueComplete };
};
