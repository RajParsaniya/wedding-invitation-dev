import { motion } from "motion/react";
import { EInvitationLine } from "../enums";
import { item, pop, SPRING, stagger } from "../theme";
import type { InvitationLines } from "../type";

interface IInvitationProps {
	lines: InvitationLines;
	guest?: string;
}

export const Invitation = (props: IInvitationProps): React.JSX.Element => {
	return (
		<motion.div className="doc inv" variants={stagger}>
			{props.lines.map((line, index) => {
				switch (line.type) {
					case EInvitationLine.GUEST:
						// the guest name (from the url) is written on the dotted line, without a name the dots stay
						return (
							<motion.div key={index} className="guest" variants={item}>
								{props.guest ? line.text.replace(/\.{3,}$/, "") : line.text}
								{props.guest && (
									<motion.span
										className="guest-name"
										initial={{ opacity: 0, y: 8, scale: 0.9 }}
										animate={{ opacity: 1, y: 0, scale: 1 }}
										transition={{ ...SPRING, delay: 0.7 }}
									>
										{props.guest}
									</motion.span>
								)}
							</motion.div>
						);
					case EInvitationLine.NAME:
						return (
							<motion.div key={index} className="nm" variants={pop}>
								{line.text}
							</motion.div>
						);
					case EInvitationLine.VILLAGE:
						return (
							<motion.p key={index} className="vil" variants={item}>
								{line.text}
							</motion.p>
						);
					default:
						return (
							<motion.p key={index} variants={item}>
								{line.text}
							</motion.p>
						);
				}
			})}
		</motion.div>
	);
};
