import { motion } from "motion/react";
import { ESourceKind, ETab } from "../enums";
import { SPRING } from "../theme";
import { SourceUtils } from "../utils";

interface ISourceViewProps {
	tab: ETab;
	kind: ESourceKind;
	guest?: string;
}

export const SourceView = (props: ISourceViewProps): React.JSX.Element => {
	return (
		<motion.pre
			className="src on"
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, y: -10 }}
			transition={SPRING}
			dangerouslySetInnerHTML={{ __html: SourceUtils.highlight(SourceUtils.build(props.tab, props.guest), props.kind) }}
		/>
	);
};
