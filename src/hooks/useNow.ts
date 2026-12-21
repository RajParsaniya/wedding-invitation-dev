import { useEffect, useState } from "react";

interface INowExports {
	now: number;
}

export const useNow = (interval: number = 1000): INowExports => {
	const [now, setNow] = useState<number>(() => Date.now());

	useEffect(() => {
		const timer = setInterval(() => setNow(Date.now()), interval);
		return () => clearInterval(timer);
	}, [interval]);

	return { now };
};
