import type { Countdown } from "../type";

export class DateUtils {
	private constructor() {}

	public static toTime(value: string): number {
		return new Date(value).getTime();
	}

	public static countdown(milliseconds: number): Countdown {
		const total: number = Math.max(0, Math.floor(milliseconds / 1000));
		return {
			days: Math.floor(total / 86400),
			hours: Math.floor((total % 86400) / 3600),
			minutes: Math.floor((total % 3600) / 60),
			seconds: total % 60,
		};
	}
}
