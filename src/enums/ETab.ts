export enum ETab {
	README = "README.md",
	INVITATION = "invitation.js",
	SCHEDULE = "schedule.json",
	VENUES = "venues.yaml",
	FAMILY = "family.ts",
	BLESSINGS = "blessings.sh",
}

export const allTabs = (): Array<ETab> => {
	return Object.keys(ETab).map((_, index) => Object.values(ETab)[index]);
};
