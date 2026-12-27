import { useCallback, useEffect, useRef, useState } from "react";
import {
	STAGE_DEMO_STEP,
	TOUR_PIPELINE_DELAY,
	TOUR_PIPELINE_STEP,
	STAGES_PASSED_TEXT,
	ALL_PASSED_TEXT,
	WEDDING_DAY_PASSED_LIMIT,
	RUN_PIPELINE_BUTTON,
	RUNNING_PIPELINE_BUTTON,
	RESET_PIPELINE_BUTTON,
} from "../constants";
import { EStageStatus } from "../enums";
import { events } from "../static";
import type { Pipeline } from "../type";
import { DateUtils, StringUtils } from "../utils";

interface IPipelineExports {
	statuses: Array<EStageStatus>;
	passed: number;
	startedAt?: number;
	isDemo: boolean;
	isBusy: boolean;
	progressText: string;
	buttonText: string;
	onClickRun: () => void;
}

export const usePipeline = (now: number, autoRun: boolean, tourRun: number): IPipelineExports => {
	const [pipeline, setPipeline] = useState<Pipeline | undefined>(undefined);
	const timer = useRef<number>(0);

	useEffect(() => () => clearTimeout(timer.current), [tourRun]);

	const runPipeline = useCallback((delay: number, run: number, isAutoRun: boolean): void => {
		clearTimeout(timer.current);
		const startedAt: number = performance.now();
		setPipeline({ startedAt, tourRun: run, isAutoRun, finished: 0, isDone: false });
		const step = (): void => {
			const finished: number = Math.min(events.length, Math.floor((performance.now() - startedAt) / delay));
			const isDone: boolean = finished >= events.length;
			setPipeline({ startedAt, tourRun: run, isAutoRun, finished, isDone });
			if (!isDone) timer.current = window.setTimeout(step, Math.max(1, startedAt + (finished + 1) * delay - performance.now()));
		};
		timer.current = window.setTimeout(step, delay);
	}, []);

	const activePipeline: Pipeline | undefined = pipeline?.tourRun === tourRun && (!autoRun || pipeline.isAutoRun) ? pipeline : undefined;
	const isPaused: boolean = !!activePipeline?.isAutoRun && !autoRun && !activePipeline.isDone;

	useEffect(() => {
		if (isPaused) clearTimeout(timer.current);
	}, [isPaused]);

	const onClickRun = useCallback((): void => {
		if (activePipeline?.isDone || isPaused) {
			setPipeline(undefined);
			return;
		}
		if (!activePipeline) runPipeline(STAGE_DEMO_STEP, tourRun, false);
	}, [activePipeline, runPipeline, isPaused, tourRun]);

	useEffect(() => {
		if (!autoRun) return;
		const start = window.setTimeout(() => runPipeline(TOUR_PIPELINE_STEP, tourRun, true), TOUR_PIPELINE_DELAY);
		return () => {
			clearTimeout(start);
			clearTimeout(timer.current);
		};
	}, [autoRun, tourRun, runPipeline]);

	const statuses: Array<EStageStatus> = events.map((event, index) => {
		if (activePipeline) {
			return index < activePipeline.finished
				? EStageStatus.PASSED
				: index === activePipeline.finished && !activePipeline.isDone
					? EStageStatus.RUNNING
					: EStageStatus.SCHEDULED;
		}
		const time: number = DateUtils.toTime(event.timestamp);
		return now < time ? EStageStatus.SCHEDULED : now < time + WEDDING_DAY_PASSED_LIMIT ? EStageStatus.RUNNING : EStageStatus.PASSED;
	});
	const passed: number = statuses.filter((status) => status === EStageStatus.PASSED).length;
	const total: string = String(events.length);
	const progressText: string = activePipeline?.isDone
		? StringUtils.replace(ALL_PASSED_TEXT, total, total)
		: StringUtils.replace(STAGES_PASSED_TEXT, String(passed), total);
	const buttonText: string = !activePipeline ? RUN_PIPELINE_BUTTON : activePipeline.isDone || isPaused ? RESET_PIPELINE_BUTTON : RUNNING_PIPELINE_BUTTON;

	return { statuses, passed, startedAt: activePipeline?.startedAt, isDemo: activePipeline !== undefined, isBusy: activePipeline !== undefined && !activePipeline.isDone && !isPaused, progressText, buttonText, onClickRun };
};
