export class ScrollUtils {
	private constructor() {}

	public static animate(
		main: HTMLElement,
		start: number,
		duration: number,
		canScroll: () => boolean = () => true,
		onComplete?: () => void
	): () => void {
		let frame: number = 0;
		let readyStart: number | undefined;
		const end: number = start + duration;

		const scroll = (time: number): void => {
			if (canScroll()) {
				readyStart ??= Math.min(end, Math.max(start, time));
				if (time >= readyStart) {
					const max: number = Math.max(0, main.scrollHeight - main.clientHeight);
					const k: number = time >= end ? 1 : (time - readyStart) / (end - readyStart);
					if (max > 0) main.scrollTop = max * k * k * (3 - 2 * k);
				}
			}
			if (time < end || readyStart === undefined) frame = requestAnimationFrame(scroll);
			else onComplete?.();
		};
		frame = requestAnimationFrame(scroll);
		return () => cancelAnimationFrame(frame);
	}
}
