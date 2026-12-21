import { motion } from "motion/react";
import { EXPLORER_BRANCH, EXPLORER_ROOT, EXPLORER_TITLE } from "../constants";
import { left, SOFT_SPRING } from "../theme";
import type { Tabs } from "../type";

interface IExplorerProps {
	tabs: Tabs;
	index: number;
	onClickTab: (index: number) => void;
}

/** File tree of the workspace, visible on laptop / desktop screens */
export const Explorer = (props: IExplorerProps): React.JSX.Element => {
	return (
		<motion.aside className="explorer" variants={left}>
			<div className="ex-head">{EXPLORER_TITLE}</div>
			<div className="ex-root">{EXPLORER_ROOT}</div>
			{props.tabs.map((tab, index) => (
				<motion.button
					key={tab.id}
					className="ex-file"
					aria-current={index === props.index}
					whileHover={{ x: 4 }}
					whileTap={{ scale: 0.97 }}
					onClick={() => props.onClickTab(index)}
				>
					{index === props.index && <motion.i layoutId="explorer-active" className="ex-bar" transition={SOFT_SPRING} />}
					<i className={`ic ic${index}`} />
					{tab.id}
				</motion.button>
			))}
			<div className="ex-foot">{EXPLORER_BRANCH}</div>
		</motion.aside>
	);
};
