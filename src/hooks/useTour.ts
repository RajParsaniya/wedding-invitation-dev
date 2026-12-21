import { type RefObject, useCallback, useEffect, useState } from "react";
import { TOUR_DWELL, TOUR_SCROLL_DELAY, TOUR_SCROLL_TAIL, TOUR_START_DELAY } from "../constants";
import { ETab, ETour } from "../enums";
import { tabs } from "../static";
import { ScrollUtils } from "../utils";

interface ITourExports {
	tour: ETour;
	isAutoRun: boolean;
	onStop: () => void;
	onScheduleComplete: () => void;
}

export const useTour = (isBooted: boolean, index: number, mainRef: RefObject<HTMLElement | null>, goTo: (index: number) => void): ITourExports => {
	const [tour, setTour] = useState<ETour>(ETour.IDLE);
	const isAutoRun: boolean = tour === ETour.RUNNING && tabs[index].id === ETab.SCHEDULE;

	const onStop = useCallback((): void => setTour(ETour.STOPPED), []);
	const onScheduleComplete = useCallback((): void => {
		if (isAutoRun) goTo(index + 1);
	}, [isAutoRun, goTo, index]);

	useEffect(() => {
		if (!isBooted) return;
		const timer = setTimeout(() => setTour((value) => (value === ETour.IDLE ? ETour.RUNNING : value)), TOUR_START_DELAY);
		return () => clearTimeout(timer);
	}, [isBooted]);

	useEffect(() => {
		const main: HTMLElement | null = mainRef.current;
		if (tour !== ETour.RUNNING || !main || isAutoRun) return;
		const dwell: number = TOUR_DWELL[index];
		if (!dwell) {
			const stop = setTimeout(() => setTour(ETour.STOPPED), 0);
			return () => clearTimeout(stop);
		}
		const next = setTimeout(() => goTo(index + 1), dwell);

		const stopScroll = ScrollUtils.animate(main, performance.now() + TOUR_SCROLL_DELAY, dwell - TOUR_SCROLL_TAIL);

		return () => {
			clearTimeout(next);
			stopScroll();
		};
	}, [tour, index, goTo, mainRef, isAutoRun]);

	return { tour, isAutoRun, onStop, onScheduleComplete };
};
