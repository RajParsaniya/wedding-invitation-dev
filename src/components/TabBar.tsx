import { motion } from "motion/react";
import { type RefObject } from "react";
import { SOFT_SPRING, top } from "../theme";
import type { Tabs } from "../type";
import { FileIcon } from ".";

interface ITabBarProps {
	tabs: Tabs;
	index: number;
	tabsRef: RefObject<HTMLDivElement | null>;
	onClickTab: (index: number) => void;
}

export const TabBar = ({ tabs, index: activeIndex, tabsRef, onClickTab }: ITabBarProps): React.JSX.Element => {
	return (
		<motion.div className="tabs" role="tablist" ref={tabsRef} variants={top}>
			{tabs.map((tab, index) => (
				<motion.button
					key={tab.id}
					className="tab"
					role="tab"
					aria-selected={index === activeIndex}
					whileTap={{ scale: 0.93 }}
					onClick={() => onClickTab(index)}
				>
					<FileIcon kind={tab.kind} />
					{tab.id}
					{index === activeIndex && <motion.i layoutId="tab-indicator" className="ind" transition={SOFT_SPRING} />}
				</motion.button>
			))}
		</motion.div>
	);
};
