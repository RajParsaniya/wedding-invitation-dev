import type { IMapLabel } from "./IMapLabel";
import type { IMapRect } from "./IMapRect";

export interface IMapLayout {
	width: number;
	height: number;
	xs: Array<number>;
	ys: Array<number>;
	highways: Array<string>;
	arterials: Array<string>;
	streets: Array<string>;
	parks: Array<IMapRect>;
	zones: Array<IMapRect>;
	ponds: Array<IMapRect>;
	areas: Array<IMapLabel>;
	roadName: string;
	shield: IMapLabel;
}
