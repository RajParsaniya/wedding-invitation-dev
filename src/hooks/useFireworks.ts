import { type RefObject, useCallback, useRef } from "react";
import { FIREWORKS_COOLDOWN } from "../constants";
import { colors, ROCKET_COLOR } from "../theme";
import type { Particles } from "../type";

interface IFireworksExports {
	canvasRef: RefObject<HTMLCanvasElement | null>;
	fire: () => void;
}

interface IFireworksState {
	particles: Particles;
	frame: number;
	last: number;
}

/** One rocket -> one burst of sparks per call, drawn on a full-screen canvas */
export const useFireworks = (): IFireworksExports => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const state = useRef<IFireworksState>({ particles: [], frame: 0, last: 0 });

	const fire = useCallback((): void => {
		const canvas: HTMLCanvasElement | null = canvasRef.current;
		const context: CanvasRenderingContext2D | null | undefined = canvas?.getContext("2d");
		if (!canvas || !context || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const current: IFireworksState = state.current;
		const now: number = Date.now();
		if (now - current.last < FIREWORKS_COOLDOWN) return;
		current.last = now;
		cancelAnimationFrame(current.frame);
		current.particles = [];

		const ratio: number = Math.min(window.devicePixelRatio || 1, 2);
		const width: number = window.innerWidth;
		const height: number = window.innerHeight;
		canvas.width = width * ratio;
		canvas.height = height * ratio;
		context.setTransform(ratio, 0, 0, ratio, 0, 0);

		const x: number = width * (0.3 + 0.4 * Math.random());
		const targetY: number = height * (0.2 + 0.2 * Math.random());
		current.particles.push({
			x,
			y: height,
			previousX: x,
			previousY: height,
			velocityX: 0,
			velocityY: -(height - targetY) / 30,
			life: 0,
			color: ROCKET_COLOR,
			isRocket: true,
			targetY,
		});

		const burst = (x: number, y: number): void => {
			const first: string = colors.fireworks[Math.floor(Math.random() * colors.fireworks.length)];
			const second: string = colors.fireworks[Math.floor(Math.random() * colors.fireworks.length)];
			for (let k = 0; k < 72; k++) {
				const angle: number = (Math.PI * 2 * k) / 72 + Math.random() * 0.15;
				const speed: number = (k % 2 ? 2.2 : 4.2) + Math.random() * 1.2;
				current.particles.push({
					x,
					y,
					previousX: x,
					previousY: y,
					velocityX: Math.cos(angle) * speed,
					velocityY: Math.sin(angle) * speed,
					life: 55 + Math.random() * 25,
					color: k % 3 ? first : second,
					isRocket: false,
					targetY: 0,
				});
			}
		};

		const draw = (): void => {
			context.clearRect(0, 0, width, height);
			for (let i = current.particles.length - 1; i >= 0; i--) {
				const p = current.particles[i];
				p.previousX = p.x;
				p.previousY = p.y;
				if (p.isRocket) {
					p.y += p.velocityY;
					if (p.y <= p.targetY) {
						current.particles.splice(i, 1);
						burst(p.x, p.y);
						continue;
					}
					context.globalAlpha = 1;
					context.lineWidth = 2.5;
				} else {
					p.velocityX *= 0.985;
					p.velocityY = p.velocityY * 0.985 + 0.045;
					p.x += p.velocityX;
					p.y += p.velocityY;
					if (--p.life <= 0) {
						current.particles.splice(i, 1);
						continue;
					}
					context.globalAlpha = Math.min(1, p.life / 30);
					context.lineWidth = 2;
				}
				context.strokeStyle = p.color;
				context.beginPath();
				context.moveTo(p.previousX, p.previousY);
				context.lineTo(p.x, p.y);
				context.stroke();
			}
			context.globalAlpha = 1;
			if (current.particles.length) {
				current.frame = requestAnimationFrame(draw);
			} else {
				current.frame = 0;
				context.clearRect(0, 0, width, height);
			}
		};
		current.frame = requestAnimationFrame(draw);
	}, []);

	return { canvasRef, fire };
};
