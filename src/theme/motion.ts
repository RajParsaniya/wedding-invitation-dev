import type { Variants } from "motion/react";
import { ESlide } from "../enums";

export const SPRING = { type: "spring", stiffness: 260, damping: 24 } as const;
export const SOFT_SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;
export const BOUNCE_SPRING = { type: "spring", stiffness: 220, damping: 14 } as const;

export const stagger: Variants = {
	hidden: {},
	show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
};

export const immediateStagger: Variants = {
	hidden: {},
	show: { transition: { staggerChildren: 0.06 } },
};

const CARD_STAGGER = 0.14;
const CARD_DELAY = 0.1;

export const slowStagger: Variants = {
	hidden: {},
	show: { transition: { staggerChildren: CARD_STAGGER, delayChildren: CARD_DELAY } },
};

export const CARD_HOVER = { y: -2 };
export const CARD_TAP = { scale: 0.985 };

export const item: Variants = {
	hidden: { opacity: 0, y: 18 },
	show: { opacity: 1, y: 0, transition: SPRING },
};

export const pop: Variants = {
	hidden: { opacity: 0, scale: 0.6, y: 26 },
	show: { opacity: 1, scale: 1, y: 0, transition: BOUNCE_SPRING },
};

export const fromLeft: Variants = {
	hidden: { opacity: 0, x: -34 },
	show: { opacity: 1, x: 0, transition: SPRING },
};

export const fade: Variants = {
	hidden: { opacity: 0 },
	show: { opacity: 1, transition: { duration: 0.4 } },
};

export const pane: Variants = {
	enter: (slide: ESlide) => ({ opacity: 0, x: slide === ESlide.FORWARD ? 48 : -48, scale: 0.98 }),
	center: { opacity: 1, x: 0, scale: 1, transition: { type: "spring", stiffness: 280, damping: 30 } },
	exit: (slide: ESlide) => ({ opacity: 0, x: slide === ESlide.FORWARD ? -48 : 48, scale: 0.98, transition: { duration: 0.16 } }),
};

export const windowShell: Variants = {
	hidden: { opacity: 0, scale: 0.94, y: 30 },
	show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 160, damping: 20, staggerChildren: 0.07, delayChildren: 0.1 } },
};

export const top: Variants = {
	hidden: { opacity: 0, y: -24 },
	show: { opacity: 1, y: 0, transition: SPRING },
};

export const tourBar: Variants = {
	hidden: { height: 0, opacity: 0, borderBottomWidth: 0, transition: { duration: 0.22, ease: "easeInOut" } },
	show: { height: "auto", opacity: 1, borderBottomWidth: 1, transition: { duration: 0.28, ease: "easeInOut" } },
};

export const bottom: Variants = {
	hidden: { opacity: 0, y: 24 },
	show: { opacity: 1, y: 0, transition: SPRING },
};

export const left: Variants = {
	hidden: { opacity: 0, x: -28 },
	show: { opacity: 1, x: 0, transition: SPRING },
};
