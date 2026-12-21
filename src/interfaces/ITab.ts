import { ESourceKind, ETab } from "../enums";

export interface ITab {
	id: ETab;
	kind: ESourceKind;
	language: string;
}
