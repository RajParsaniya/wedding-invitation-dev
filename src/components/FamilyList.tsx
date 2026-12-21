import { motion } from "motion/react";
import { item } from "../theme";
import type { FamilyPairs } from "../type";

interface IFamilyListProps {
	pairs: FamilyPairs;
}

export const FamilyList = (props: IFamilyListProps): React.JSX.Element => {
	return (
		<>
			{props.pairs.map((pair) => (
				<motion.div key={pair.first} className="cpl" variants={item} whileHover={{ x: 6 }}>
					<b>{pair.first}</b>
					<span>{pair.second}</span>
				</motion.div>
			))}
		</>
	);
};
