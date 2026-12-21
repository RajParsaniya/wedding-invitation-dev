export class JsonUtils {
	private constructor() {}

	public static toString<T>(obj: T, space?: number): string {
		return JSON.stringify(obj, null, space);
	}

	public static toObject<T>(str: string): T {
		return JSON.parse(str) as T;
	}
}
