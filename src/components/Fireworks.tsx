import { type RefObject } from "react";

interface IFireworksProps {
	canvasRef: RefObject<HTMLCanvasElement | null>;
}

export const Fireworks = ({ canvasRef }: IFireworksProps): React.JSX.Element => {
	return <canvas id="fx" ref={canvasRef} aria-hidden="true" />;
};
