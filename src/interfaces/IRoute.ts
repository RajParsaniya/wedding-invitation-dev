import type { IPoint } from "./IPoint";

export interface IRoute {
	path: string;
	home: IPoint;
	party: IPoint;
}
