export class Base64Utils {
	private constructor() {}

	/** UTF-8 safe, URL safe (no + / =) so it can be used in a path, a hash or a query string */
	public static encode(text: string): string {
		let binary: string = "";
		new TextEncoder().encode(text).forEach((byte) => (binary += String.fromCharCode(byte)));
		return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	}

	/** Returns undefined when the value is not valid Base64 / valid UTF-8 text */
	public static decode(value: string): string | undefined {
		if (!/^[A-Za-z0-9\-_+/]+={0,2}$/.test(value)) return undefined;
		try {
			const base64: string = value.replace(/-/g, "+").replace(/_/g, "/");
			const binary: string = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, "="));
			return new TextDecoder("utf-8", { fatal: true }).decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
		} catch {
			return undefined;
		}
	}
}
