import type { MapLayout, MapRect, MapRects } from "../type";

/** Fills the empty city blocks of the map layout with deterministic building footprints */
export class LayoutUtils {
	private constructor() {}

	public static buildings(layout: MapLayout): MapRects {
		const random: () => number = LayoutUtils.random(7);
		const xs: Array<number> = [0, ...layout.xs, layout.width];
		const ys: Array<number> = [0, ...layout.ys, layout.height];
		const blocked: MapRects = [...layout.parks, ...layout.zones, ...layout.ponds];
		const result: MapRects = [];

		for (let i = 0; i < xs.length - 1; i++) {
			for (let j = 0; j < ys.length - 1; j++) {
				const cell: MapRect = { x: xs[i] + 7, y: ys[j] + 7, width: xs[i + 1] - xs[i] - 14, height: ys[j + 1] - ys[j] - 14 };
				if (cell.width < 10 || cell.height < 8 || blocked.some((rect) => LayoutUtils.intersects(cell, rect))) continue;
				const columns: number = Math.max(1, Math.floor(cell.width / 15));
				const rows: number = Math.max(1, Math.floor(cell.height / 12));
				for (let column = 0; column < columns; column++) {
					for (let row = 0; row < rows; row++) {
						const width: number = (cell.width / columns) * (0.55 + random() * 0.3);
						const height: number = (cell.height / rows) * (0.55 + random() * 0.3);
						result.push({ x: cell.x + (column * cell.width) / columns + 1, y: cell.y + (row * cell.height) / rows + 1, width, height });
					}
				}
			}
		}
		return result;
	}

	private static intersects(a: MapRect, b: MapRect): boolean {
		return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
	}

	private static random(seed: number): () => number {
		let value: number = seed;
		return () => {
			value = (value + 0x6d2b79f5) | 0;
			let t: number = Math.imul(value ^ (value >>> 15), 1 | value);
			t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
			return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
		};
	}
}
