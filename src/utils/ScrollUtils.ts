export class ScrollUtils {
	private constructor() {}

	public static animate(main: HTMLElement, start: number, duration: number, canScroll: () => boolean = () => true): () => void {
		let frame: number = 0;
		const scroll = (time: number): void => {
			const max: number = main.scrollHeight - main.clientHeight;
			if (time >= start && max > 30 && canScroll()) {
				const k: number = Math.min(1, Math.max(0, (time - start) / duration));
				main.scrollTop = max * k * k * (3 - 2 * k);
			}
			if (time < start + duration) frame = requestAnimationFrame(scroll);
		};
		frame = requestAnimationFrame(scroll);
		return () => cancelAnimationFrame(frame);
	}
}
