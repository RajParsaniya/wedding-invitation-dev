import { useEffect, useState } from "react";
import { BOOT_CHAR_DELAY, BOOT_LINE_DELAY } from "../constants";
import { bootLines } from "../static";
import type { BootLines } from "../type";

interface IBootExports {
	lines: BootLines;
	progress: number;
	isReady: boolean;
}

/** Types the boot-screen terminal lines one by one */
export const useBoot = (): IBootExports => {
	const [lines, setLines] = useState<BootLines>([]);
	const [isReady, setIsReady] = useState<boolean>(false);

	useEffect(() => {
		let isDead: boolean = false;
		let line: number = 0;
		const timers: Array<number> = [];

		const typeLine = (): void => {
			if (isDead) return;
			if (line >= bootLines.length) {
				setIsReady(true);
				return;
			}
			const { text, className } = bootLines[line];
			let length: number = 0;
			setLines((value) => [...value, { text: "", className }]);
			const typeChar = (): void => {
				if (isDead) return;
				length++;
				setLines((value) => value.map((item, index) => (index === value.length - 1 ? { text: text.slice(0, length), className } : item)));
				if (length < text.length) {
					timers.push(window.setTimeout(typeChar, BOOT_CHAR_DELAY));
				} else {
					line++;
					timers.push(window.setTimeout(typeLine, BOOT_LINE_DELAY));
				}
			};
			typeChar();
		};

		timers.push(window.setTimeout(typeLine, 0));
		return () => {
			isDead = true;
			timers.forEach(clearTimeout);
		};
	}, []);

	const progress: number = isReady ? 100 : Math.round((Math.max(0, lines.length - 1) / bootLines.length) * 100);
	return { lines, progress, isReady };
};
