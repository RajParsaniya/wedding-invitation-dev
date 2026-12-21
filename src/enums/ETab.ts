export enum ETab {
	README = "README.md",
	INVITATION = "invitation.md",
	SCHEDULE = "schedule.json",
	VENUES = "venues.yaml",
	FAMILY = "family.md",
	BLESSINGS = "blessings.md",
}

export const allTabs = (): Array<ETab> => {
	return Object.keys(ETab).map((_, index) => Object.values(ETab)[index]);
};
