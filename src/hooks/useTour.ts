import { type RefObject, useCallback, useEffect, useState } from "react";
import { TOUR_DWELL, TOUR_SCROLL_DELAY, TOUR_SCROLL_TAIL, TOUR_START_DELAY } from "../constants";
import { ETab, ETour } from "../enums";
import { tabs } from "../static";
import { ScrollUtils } from "../utils";

interface ITourExports {
	tour: ETour;
	isAutoRun: boolean;
	isVenueAutoRun: boolean;
	onStop: () => void;
	onScheduleComplete: () => void;
	onVenueComplete: () => void;
}

export const useTour = (isBooted: boolean, index: number, mainRef: RefObject<HTMLElement | null>, goTo: (index: number) => void): ITourExports => {
	const [tour, setTour] = useState<ETour>(ETour.IDLE);
	const [isVenueComplete, setIsVenueComplete] = useState<boolean>(false);
	const isAutoRun: boolean = tour === ETour.RUNNING && tabs[index].id === ETab.SCHEDULE;
	const isVenueAutoRun: boolean = tour === ETour.RUNNING && tabs[index].id === ETab.VENUES;

	const onStop = useCallback((): void => setTour(ETour.STOPPED), []);
	const onScheduleComplete = useCallback((): void => {
		if (isAutoRun) goTo(index + 1);
	}, [isAutoRun, goTo, index]);

	const onVenueComplete = useCallback((): void => {
		if (isVenueAutoRun) setIsVenueComplete(true);
	}, [isVenueAutoRun]);

	useEffect(() => {
		if (!isBooted) return;
		const timer = setTimeout(() => setTour((value) => (value === ETour.IDLE ? ETour.RUNNING : value)), TOUR_START_DELAY);
		return () => clearTimeout(timer);
	}, [isBooted]);

	useEffect(() => {
		const main: HTMLElement | null = mainRef.current;
		if (tour !== ETour.RUNNING || !main || isAutoRun || (isVenueAutoRun && !isVenueComplete)) return;
		const dwell: number = TOUR_DWELL[index];
		if (!dwell) {
			const stop = setTimeout(() => setTour(ETour.STOPPED), 0);
			return () => clearTimeout(stop);
		}
		const isLast: boolean = index === tabs.length - 1;
		const canScroll = (): boolean => {
			const pane = main.querySelector<HTMLElement>("[data-tab]");
			if (pane?.dataset.tab !== tabs[index].id) return false;
			return !isLast || (pane.dataset.entered === "true" && !main.parentElement?.querySelector("#tb"));
		};

		if (isLast) {
			return ScrollUtils.animate(main, performance.now(), dwell, canScroll, () => setTour(ETour.COMPLETED));
		}

		const delay: number = isVenueAutoRun ? 0 : TOUR_SCROLL_DELAY;
		const tail: number = TOUR_SCROLL_TAIL - TOUR_SCROLL_DELAY;
		const duration: number = dwell - delay - tail;
		const stopScroll = ScrollUtils.animate(main, performance.now() + delay, duration, canScroll);
		const next = setTimeout(() => goTo(index + 1), dwell);

		return () => {
			clearTimeout(next);
			stopScroll();
		};
	}, [tour, index, goTo, mainRef, isAutoRun, isVenueAutoRun, isVenueComplete]);

	return { tour, isAutoRun, isVenueAutoRun, onStop, onScheduleComplete, onVenueComplete };
};
