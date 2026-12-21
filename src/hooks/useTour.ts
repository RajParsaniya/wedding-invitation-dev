import { type RefObject, useCallback, useEffect, useState } from "react";
import { TOUR_DWELL, TOUR_PIPELINE_DELAY, TOUR_SCROLL_DELAY, TOUR_SCROLL_TAIL, TOUR_START_DELAY } from "../constants";
import { ETab, ETour } from "../enums";
import { tabs } from "../static";

interface ITourExports {
	tour: ETour;
	isAutoRun: boolean;
	onStop: () => void;
}

/** Plays through the tabs once on its own. Any user interaction stops it for good. */
export const useTour = (isBooted: boolean, index: number, mainRef: RefObject<HTMLElement | null>, goTo: (index: number) => void): ITourExports => {
	const [tour, setTour] = useState<ETour>(ETour.IDLE);
	const [isAutoRun, setIsAutoRun] = useState<boolean>(false);

	const onStop = useCallback((): void => setTour(ETour.STOPPED), []);

	useEffect(() => {
		if (!isBooted) return;
		const timer = setTimeout(() => setTour((value) => (value === ETour.IDLE ? ETour.RUNNING : value)), TOUR_START_DELAY);
		return () => clearTimeout(timer);
	}, [isBooted]);

	useEffect(() => {
		const main: HTMLElement | null = mainRef.current;
		if (tour !== ETour.RUNNING || !main) return;
		const dwell: number = TOUR_DWELL[index];
		if (!dwell) {
			const stop = setTimeout(() => setTour(ETour.STOPPED), 0);
			return () => clearTimeout(stop);
		}
		const next = setTimeout(() => goTo(index + 1), dwell);
		const pipeline = tabs[index].id === ETab.SCHEDULE ? setTimeout(() => setIsAutoRun(true), TOUR_PIPELINE_DELAY) : undefined;

		// gentle auto-scroll for long pages
		const start: number = performance.now() + TOUR_SCROLL_DELAY;
		const duration: number = dwell - TOUR_SCROLL_TAIL;
		let frame: number = 0;
		const scroll = (time: number): void => {
			const max: number = main.scrollHeight - main.clientHeight;
			if (max > 30) {
				const k: number = Math.min(1, Math.max(0, (time - start) / duration));
				main.scrollTop = max * k * k * (3 - 2 * k);
			}
			if (time < start + duration) frame = requestAnimationFrame(scroll);
		};
		frame = requestAnimationFrame(scroll);

		return () => {
			clearTimeout(next);
			clearTimeout(pipeline);
			cancelAnimationFrame(frame);
		};
	}, [tour, index, goTo, mainRef]);

	return { tour, isAutoRun, onStop };
};
