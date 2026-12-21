export class StringUtils {
	private constructor() {}

	public static replace(text: string, ...params: string[]): string {
		let message: string = text;
		params.forEach((value, index) => (message = message.replace(new RegExp(`\\{${index}\\}`, "ig"), value)));
		return message;
	}

	public static pad(value: number, length: number = 2): string {
		return String(value).padStart(length, "0");
	}

	public static toGujaratiDigits(text: string): string {
		return text.replace(/[0-9]/g, (digit) => "૦૧૨૩૪૫૬૭૮૯"[Number(digit)]);
	}
}
