import { useEffect, useState } from "react";
import { TYPEWRITER_DELAY, TYPEWRITER_STEP } from "../constants";

interface ITypewriterExports {
	typed: string;
}

/** Types `text` out while `isActive`, returns an empty string otherwise */
export const useTypewriter = (text: string, isActive: boolean): ITypewriterExports => {
	const [typed, setTyped] = useState<string>("");

	useEffect(() => {
		if (!isActive) {
			const reset = setTimeout(() => setTyped(""), 0);
			return () => clearTimeout(reset);
		}
		let length: number = 0;
		const timer = setInterval(() => {
			length += TYPEWRITER_STEP;
			setTyped(text.slice(0, length));
			if (length >= text.length) clearInterval(timer);
		}, TYPEWRITER_DELAY);
		return () => clearInterval(timer);
	}, [text, isActive]);

	return { typed: isActive ? typed : "" };
};
