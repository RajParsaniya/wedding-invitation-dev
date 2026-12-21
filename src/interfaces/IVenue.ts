import { EVenue } from "../enums";

export interface IVenue {
	id: EVenue;
	title: string;
	lines: Array<string>;
	query: string;
}
