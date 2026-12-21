export interface IParticle {
	x: number;
	y: number;
	previousX: number;
	previousY: number;
	velocityX: number;
	velocityY: number;
	life: number;
	color: string;
	isRocket: boolean;
	targetY: number;
}
