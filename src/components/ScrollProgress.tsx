import { motion, useMotionValue, useSpring } from "motion/react";
import { type RefObject, useEffect } from "react";
import { ETab } from "../enums";

interface IScrollProgressProps {
	mainRef: RefObject<HTMLElement | null>;
	tab: ETab;
	isHidden: boolean;
}

export const ScrollProgress = (props: IScrollProgressProps): React.JSX.Element => {
	const progress = useMotionValue(0);
	const scaleX = useSpring(progress, { stiffness: 220, damping: 30, restDelta: 0.001 });

	useEffect(() => {
		progress.jump(0);
		scaleX.jump(0);
		const main: HTMLElement | null = props.mainRef.current;
		if (!main || props.isHidden) return;

		let pane: HTMLElement | null = null;
		let previousScrollTop: number = main.scrollTop;

		const updateProgress = (): void => {
			if (main.querySelector<HTMLElement>("[data-tab]")?.dataset.tab !== props.tab) return;
			const scrollTop: number = main.scrollTop;
			if (scrollTop === previousScrollTop && progress.get() === 0) return;
			previousScrollTop = scrollTop;

			const max: number = main.scrollHeight - main.clientHeight;
			const value: number = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0;
			if (value === 0) {
				progress.jump(0);
				scaleX.jump(0);
			} else {
				progress.set(value);
			}
		};

		const resize = new ResizeObserver(updateProgress);
		const observePane = (): void => {
			const next: HTMLElement | null = main.querySelector<HTMLElement>("[data-tab]");
			if (pane === next) return;
			if (pane) resize.unobserve(pane);
			pane = next;
			if (pane?.dataset.tab === props.tab) resize.observe(pane);
		};
		const mutation = new MutationObserver(observePane);

		main.addEventListener("scroll", updateProgress, { passive: true });
		resize.observe(main);
		mutation.observe(main, { childList: true });
		observePane();

		return () => {
			main.removeEventListener("scroll", updateProgress);
			mutation.disconnect();
			resize.disconnect();
		};
	}, [props.mainRef, props.tab, props.isHidden, progress, scaleX]);

	return <motion.div className="scroll" style={{ scaleX: props.isHidden ? 0 : scaleX }} />;
};
