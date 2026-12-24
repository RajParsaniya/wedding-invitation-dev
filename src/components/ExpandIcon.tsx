import { motion } from "motion/react";

interface IExpandIconProps {
	isOpen: boolean;
}

export const ExpandIcon = (props: IExpandIconProps): React.JSX.Element => {
	return (
		<motion.span className="ch" aria-hidden="true" animate={{ rotate: props.isOpen ? 180 : 0 }}>
			▾
		</motion.span>
	);
};
