import { type RefObject, useCallback, useEffect, useRef, useState } from "react";
import { ESlide, EViewMode } from "../enums";
import { tabs } from "../static";
import type { Tab } from "../type";

interface INavigationExports {
	index: number;
	tab: Tab;
	slide: ESlide;
	mode: EViewMode;
	mainRef: RefObject<HTMLElement | null>;
	tabsRef: RefObject<HTMLDivElement | null>;
	goTo: (index: number) => void;
	onClickTab: (index: number) => void;
	onClickNext: () => void;
	onClickMode: (mode: EViewMode) => void;
}

export const useNavigation = (isBooted: boolean, onChange: () => void): INavigationExports => {
	const [index, setIndex] = useState<number>(0);
	const [slide, setSlide] = useState<ESlide>(ESlide.FORWARD);
	const [mode, setMode] = useState<EViewMode>(EViewMode.PREVIEW);

	const mainRef = useRef<HTMLElement>(null);
	const tabsRef = useRef<HTMLDivElement>(null);

	const goTo = useCallback(
		(value: number): void => {
			setSlide(value >= index ? ESlide.FORWARD : ESlide.BACKWARD);
			setIndex(value);
			onChange();
			const main = mainRef.current;
			if (value === index && main?.querySelector<HTMLElement>("[data-tab]")?.dataset.tab === tabs[value].id) main.scrollTop = 0;
		},
		[index, onChange]
	);

	useEffect(() => {
		(tabsRef.current?.children[index] as HTMLElement | undefined)?.scrollIntoView({ inline: "center", block: "nearest" });
	}, [index, isBooted]);

	const onClickTab = (value: number): void => goTo(value);
	const onClickNext = (): void => goTo(index + 1);
	const onClickMode = (value: EViewMode): void => {
		if (value === mode) return;
		setMode(value);
		if (value === EViewMode.PREVIEW) onChange();
	};

	return { index, tab: tabs[index], slide, mode, mainRef, tabsRef, goTo, onClickTab, onClickNext, onClickMode };
};
