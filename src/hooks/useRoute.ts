import { useAnimationFrame, useReducedMotion } from "motion/react";
import { type MutableRefObject, type RefObject, useRef, useState } from "react";
import { ROUTE_DRIVE_TIME, ROUTE_PAUSE_TIME, ROUTE_PETAL_GAP } from "../constants";

interface IRouteExports {
	pathRef: RefObject<SVGPathElement | null>;
	solidRef: RefObject<SVGPathElement | null>;
	carRef: RefObject<SVGGElement | null>;
	petalRefs: MutableRefObject<Array<SVGTextElement | null>>;
	percent: number;
	isArrived: boolean;
}

export const useRoute = (autoRun: boolean, isRevealed: boolean, tourRun: number): IRouteExports => {
	const run = useRef<{ tourRun?: number; startedAt?: number }>({});
	const pathRef = useRef<SVGPathElement>(null);
	const solidRef = useRef<SVGPathElement>(null);
	const carRef = useRef<SVGGElement>(null);
	const petalRefs = useRef<Array<SVGTextElement | null>>([]);
	const [progressState, setProgressState] = useState<{ percent: number; isArrived: boolean; tourRun?: number }>({ percent: 0, isArrived: false });
	const isReduced: boolean | null = useReducedMotion();

	useAnimationFrame((time) => {
		if (autoRun && run.current.tourRun !== tourRun) run.current = { tourRun };
		const isSingleRun: boolean = run.current.tourRun !== undefined;
		if (isSingleRun && !autoRun) return;
		const path = pathRef.current;
		const solid = solidRef.current;
		const car = carRef.current;
		if (!path || !solid || !car) return;

		if (isRevealed && run.current.startedAt === undefined) run.current.startedAt = time;
		const routeTime: number = run.current.startedAt === undefined ? 0 : time - run.current.startedAt;
		const cycle: number = ROUTE_DRIVE_TIME + ROUTE_PAUSE_TIME;
		const elapsed: number = isReduced ? ROUTE_DRIVE_TIME : isSingleRun ? Math.min(routeTime, ROUTE_DRIVE_TIME) : routeTime % cycle;
		const raw: number = Math.min(1, elapsed / ROUTE_DRIVE_TIME);
		const progress: number = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
		const total: number = path.getTotalLength();
		const distance: number = progress * total;
		const point: DOMPoint = path.getPointAtLength(distance);
		const ahead: DOMPoint = path.getPointAtLength(Math.min(total, distance + 2));
		const angle: number = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;

		car.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
		car.setAttribute("opacity", !isReduced && elapsed > cycle - 450 ? "0" : "1");
		solid.setAttribute("stroke-dasharray", `${distance} ${total}`);
		petalRefs.current.forEach((petal, index) => {
			if (!petal) return;
			const behind: DOMPoint = path.getPointAtLength(Math.max(0, distance - (index + 1) * ROUTE_PETAL_GAP));
			petal.setAttribute("transform", `translate(${behind.x} ${behind.y})`);
			petal.setAttribute("opacity", progress > 0.02 && progress < 0.97 ? String(0.85 - index * 0.25) : "0");
		});

		const next: number = Math.round(progress * 100);
		const currentRun: number | undefined = run.current.tourRun;
		const arrived: boolean = raw >= 1;
		setProgressState((value) => value.percent === next && value.isArrived === arrived && value.tourRun === currentRun ? value : { percent: next, isArrived: arrived, tourRun: currentRun });
	});

	const isCurrentRun: boolean = !autoRun || progressState.tourRun === tourRun;
	return { pathRef, solidRef, carRef, petalRefs, percent: isCurrentRun ? progressState.percent : 0, isArrived: isCurrentRun && progressState.isArrived };
};
