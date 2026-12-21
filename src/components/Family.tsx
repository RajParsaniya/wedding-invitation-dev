import { motion } from "motion/react";
import { DARSHANA_HEADING, FAMILY_HEADING, MOSAL_HEADING } from "../constants";
import { item } from "../theme";
import type { FamilyPairs } from "../type";
import { FamilyList } from ".";

interface IFamilyProps {
	family: FamilyPairs;
	mosal: Array<string>;
	darshana: FamilyPairs;
}

export const Family = (props: IFamilyProps): React.JSX.Element => {
	return (
		<>
			<motion.h2 variants={item}>{FAMILY_HEADING}</motion.h2>
			<FamilyList pairs={props.family} />
			<motion.h2 variants={item}>{MOSAL_HEADING}</motion.h2>
			<motion.p className="c" variants={item}>
				{props.mosal.map((value, index) => (
					<span key={index}>
						{index > 0 && <br />}
						{value}
					</span>
				))}
			</motion.p>
			<motion.h2 variants={item}>{DARSHANA_HEADING}</motion.h2>
			<FamilyList pairs={props.darshana} />
		</>
	);
};
