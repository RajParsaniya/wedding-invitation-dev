import { GUEST_NAME_MAX_LENGTH, GUEST_QUERY_KEY } from "../constants";
import { Base64Utils } from "./Base64Utils";

/** Reads the guest name that is Base64 encoded in the url query: ?to=TWFuc3VraGJoYWkgUGFyc2FuaXlh */
export class GuestUtils {
	private constructor() {}

	public static fromLocation(): string | undefined {
		// a "+" in a query string is read as a space, give it back
		const value: string = (new URLSearchParams(window.location.search).get(GUEST_QUERY_KEY) ?? "").replace(/ /g, "+");
		return GuestUtils.parse(value);
	}

	/** Decodes the value and accepts it only when it looks like a person name (letters, spaces, . , ' & ( ) -) */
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

	/** Replaces the dotted blank at the end of the text with the name */
	public static apply(text: string, guest?: string): string {
		return guest ? text.replace(/\.{3,}$/, guest) : text;
	}
}
