import { APPLE_DIRECTIONS_URL, GOOGLE_DIRECTIONS_URL } from "../constants";
import { StringUtils } from "./StringUtils";

export class MapUtils {
	private constructor() {}

	public static isApple(): boolean {
		return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
	}

	public static google(query: string): string {
		return StringUtils.replace(GOOGLE_DIRECTIONS_URL, encodeURIComponent(query));
	}

	public static apple(query: string): string {
		return StringUtils.replace(APPLE_DIRECTIONS_URL, encodeURIComponent(query));
	}

	/** Apple Maps on iPhone / iPad, Google Maps everywhere else (opens the app on Android) */
	public static directions(query: string): string {
		return MapUtils.isApple() ? MapUtils.apple(query) : MapUtils.google(query);
	}
}
