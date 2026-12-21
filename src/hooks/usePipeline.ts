import { useCallback, useEffect, useRef, useState } from "react";
import {
	STAGE_DEMO_STEP,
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
	isDemo: boolean;
	isBusy: boolean;
	progressText: string;
	buttonText: string;
	onClickRun: () => void;
}

/** Real status of every stage comes from the clock; "Run pipeline" plays a demo run */
export const usePipeline = (now: number, autoRun: boolean): IPipelineExports => {
	const [pipeline, setPipeline] = useState<Pipeline | undefined>(undefined);
	const timer = useRef<number>(0);
	const isStarted = useRef<boolean>(false);

	useEffect(() => () => clearTimeout(timer.current), []);

	const onClickRun = useCallback((): void => {
		if (pipeline?.isDone) {
			setPipeline(undefined);
			return;
		}
		if (pipeline) return;
		let finished: number = 0;
		setPipeline({ finished, isDone: false });
		const step = (): void => {
			finished++;
			const isDone: boolean = finished >= events.length;
			setPipeline({ finished, isDone });
			if (!isDone) timer.current = window.setTimeout(step, STAGE_DEMO_STEP);
		};
		timer.current = window.setTimeout(step, STAGE_DEMO_STEP);
	}, [pipeline]);

	useEffect(() => {
		if (autoRun && !isStarted.current) {
			isStarted.current = true;
			onClickRun();
		}
	}, [autoRun, onClickRun]);

	const statuses: Array<EStageStatus> = events.map((event, index) => {
		if (pipeline) {
			return index < pipeline.finished
				? EStageStatus.PASSED
				: index === pipeline.finished && !pipeline.isDone
					? EStageStatus.RUNNING
					: EStageStatus.SCHEDULED;
		}
		const time: number = DateUtils.toTime(event.timestamp);
		return now < time ? EStageStatus.SCHEDULED : now < time + WEDDING_DAY_PASSED_LIMIT ? EStageStatus.RUNNING : EStageStatus.PASSED;
	});
	const passed: number = statuses.filter((status) => status === EStageStatus.PASSED).length;
	const total: string = String(events.length);
	const progressText: string = pipeline?.isDone
		? StringUtils.replace(ALL_PASSED_TEXT, total, total)
		: StringUtils.replace(STAGES_PASSED_TEXT, String(passed), total);
	const buttonText: string = !pipeline ? RUN_PIPELINE_BUTTON : pipeline.isDone ? RESET_PIPELINE_BUTTON : RUNNING_PIPELINE_BUTTON;

	return { statuses, passed, isDemo: pipeline !== undefined, isBusy: pipeline !== undefined && !pipeline.isDone, progressText, buttonText, onClickRun };
};
