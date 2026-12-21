import { GUEST_NAME_MAX_LENGTH, GUEST_QUERY_KEY } from "../constants";
import { Base64Utils } from "./Base64Utils";

export class GuestUtils {
	private constructor() {}

	public static fromLocation(): string | undefined {
		const value: string = (new URLSearchParams(window.location.search).get(GUEST_QUERY_KEY) ?? "").replace(/ /g, "+");
		return GuestUtils.parse(value);
	}

	public static parse(value: string): string | undefined {
		let text: string;
		try {
			text = decodeURIComponent(value);
		} catch {
			return undefined;
		}
		const name: string | undefined = Base64Utils.decode(text)?.replace(/\s+/g, " ").trim();
		if (!name || name.length > GUEST_NAME_MAX_LENGTH) return undefined;
		return /^[\p{L}\p{M}\p{N} .,'’&()-]+$/u.test(name) && /\p{L}/u.test(name) ? name : undefined;
	}

	public static apply(text: string, guest?: string): string {
		return guest ? text.replace(/\.{3,}$/, guest) : text;
	}
}
