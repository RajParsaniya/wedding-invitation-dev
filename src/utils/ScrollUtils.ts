export class ScrollUtils {
	private constructor() {}

	public static rewind(main: HTMLElement, duration: number, canScroll: () => boolean, onComplete: () => void): () => void {
		let frame: number = 0;
		let startedAt: number | undefined;
		let from: number = 0;
		const scroll = (time: number): void => {
			if (!canScroll()) {
				frame = requestAnimationFrame(scroll);
				return;
			}
			if (startedAt === undefined) {
				startedAt = time;
				from = main.scrollTop;
			}
			const progress: number = from <= 1 || duration <= 0 ? 1 : Math.min(1, (time - startedAt) / duration);
			main.scrollTop = from * (1 - progress * progress * (3 - 2 * progress));
			if (progress < 1) frame = requestAnimationFrame(scroll);
			else onComplete();
		};
		frame = requestAnimationFrame(scroll);
		return () => cancelAnimationFrame(frame);
	}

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
