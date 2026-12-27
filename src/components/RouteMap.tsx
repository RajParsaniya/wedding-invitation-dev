import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { MAP_ATTRIBUTION_TEXT, ROUTE_ARRIVED_TEXT, ROUTE_GPS_TEXT, ROUTE_PETAL_COUNT, ROUTE_TOWARDS_TEXT } from "../constants";
import { useRoute } from "../hooks";
import type { MapLayout, Route, WeddingEvent } from "../type";
import { LayoutUtils, StringUtils } from "../utils";
import { CardEntrance } from ".";

interface IRouteMapProps {
	route: Route;
	layout: MapLayout;
	autoRun: boolean;
	tourRun: number;
	onAutoComplete: () => void;
	homeTitle: string;
	partyTitle: string;
	jaan?: WeddingEvent;
	hast?: WeddingEvent;
}

const CONFETTI: Array<number> = Array.from({ length: 8 }, (_, index) => index);

const Pill = (props: { x: number; y: number; text: string; mapWidth: number }): React.JSX.Element => {
	const width: number = Math.min(props.mapWidth - 12, Math.max(70, props.text.length * 4.5 + 12));
	const x: number = Math.min(props.mapWidth - width / 2 - 6, Math.max(width / 2 + 6, props.x));
	return (
		<g transform={`translate(${x} ${props.y})`}>
			<rect className="rm-pill" x={-width / 2} y="-7.5" width={width} height="15" rx="7.5" />
			<text className="rm-pilltext" dominantBaseline="central">
				{props.text}
			</text>
		</g>
	);
};

export const RouteMap = (props: IRouteMapProps): React.JSX.Element => {
	const [isRevealed, setIsRevealed] = useState<boolean>(false);
	const isReduced: boolean | null = useReducedMotion();
	const { pathRef, solidRef, carRef, petalRefs, percent, isArrived } = useRoute(props.autoRun, isRevealed, props.tourRun);
	const { home, party } = props.route;
	const { layout, autoRun, onAutoComplete } = props;
	const buildings = useMemo(() => LayoutUtils.buildings(layout), [layout]);

	useEffect(() => {
		if (isArrived && autoRun) onAutoComplete();
	}, [isArrived, autoRun, onAutoComplete]);

	return (
		<CardEntrance className="routemap" onRevealComplete={() => setIsRevealed(true)}>
			<div className="rm-nav">
				<span className="rm-arrow">{isArrived ? "✔" : "↱"}</span>
				<div>
					<b>{StringUtils.replace(ROUTE_TOWARDS_TEXT, props.partyTitle)}</b>
					<small>{isArrived ? ROUTE_ARRIVED_TEXT : StringUtils.replace(ROUTE_GPS_TEXT, String(percent))}</small>
				</div>
			</div>
			<div className="rm-wrap">
				<svg className="rm-svg" viewBox={`0 0 ${layout.width} ${layout.height}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={`${props.homeTitle} → ${props.partyTitle}`}>
					<rect className="rm-land" width={layout.width} height={layout.height} />
					{layout.zones.map((rect, index) => (
						<rect key={index} className="rm-zone" {...rect} rx="3" />
					))}
					{layout.parks.map((rect, index) => (
						<rect key={index} className="rm-park" {...rect} rx="5" />
					))}
					{layout.ponds.map((rect, index) => (
						<rect key={index} className="rm-water" {...rect} rx="13" />
					))}
					{buildings.map((rect, index) => (
						<rect key={index} className="rm-bld" {...rect} rx="1" />
					))}

					{layout.streets.map((d, index) => (
						<path key={index} className="rm-streetcase" d={d} />
					))}
					{layout.arterials.map((d, index) => (
						<path key={index} className="rm-artcase" d={d} />
					))}
					{layout.highways.map((d, index) => (
						<path key={index} className="rm-hwycase" d={d} />
					))}
					{layout.streets.map((d, index) => (
						<path key={index} className="rm-street" d={d} />
					))}
					{layout.arterials.map((d, index) => (
						<path key={index} className="rm-art" d={d} />
					))}
					{layout.highways.map((d, index) => (
						<path key={index} className="rm-hwy" d={d} />
					))}

					<path id="rm-main-road" d={layout.arterials[2]} fill="none" />
					<text className="rm-roadname">
						<textPath href="#rm-main-road" startOffset="65%" textAnchor="middle">
							{layout.roadName}
						</textPath>
					</text>
					{layout.areas.map((area) => (
						<text key={area.text} className="rm-area" x={area.x} y={area.y} textAnchor="middle">
							{area.text}
						</text>
					))}
					<g transform={`translate(${layout.shield.x} ${layout.shield.y})`}>
						<rect className="rm-shield" x="-12" y="-6.5" width="24" height="13" rx="3" />
						<text className="rm-shieldtext" y="3">
							{layout.shield.text}
						</text>
					</g>

					<path className="rm-routecase" d={props.route.path} />
					<path className="rm-route" d={props.route.path} ref={pathRef} />
					<motion.path
						className="rm-flow"
						d={props.route.path}
						strokeDasharray="1.5 9"
						animate={isReduced ? undefined : { strokeDashoffset: [0, -21] }}
						transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
					/>
					<path className="rm-done" d={props.route.path} ref={solidRef} strokeDasharray="0 1000" />

					<g transform={`translate(${home.x} ${home.y})`}>
						<motion.circle
							className="rm-halo"
							initial={{ r: 6, opacity: 0.5 }}
							animate={{ r: 20, opacity: 0 }}
							transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
						/>
						<circle className="rm-origin" r="5.5" />
					</g>
					<Pill x={home.x} y={home.y + 17} text={props.homeTitle} mapWidth={layout.width} />

					<g transform={`translate(${party.x} ${party.y})`}>
						{isArrived && (
							<>
								<motion.circle
									className="rm-halo"
									initial={{ r: 10, opacity: 0.8 }}
									animate={{ r: 38, opacity: 0 }}
									transition={{ duration: 1.2, repeat: Infinity, ease: "easeOut" }}
								/>
								{CONFETTI.map((value) => (
									<motion.text
										key={value}
										className="rm-emoji"
										initial={{ x: 0, y: -8, opacity: 1, scale: 0.5 }}
										animate={{
											x: Math.cos((value / CONFETTI.length) * Math.PI * 2) * 26,
											y: -8 + Math.sin((value / CONFETTI.length) * Math.PI * 2) * 26,
											opacity: 0,
											scale: 1,
										}}
										transition={{ duration: 1.3, ease: "easeOut" }}
									>
										{value % 2 ? "♥" : "✨"}
									</motion.text>
								))}
							</>
						)}
						<path className="rm-pin" d="M0 0 L-7 -14 A10 10 0 1 1 7 -14 Z" />
						<circle className="rm-pinhole" cy="-20" r="6.6" />
						<motion.text
							className="rm-emoji"
							y="-17"
							style={{ transformOrigin: "center", transformBox: "fill-box" }}
							animate={{ scale: isArrived ? [1, 1.5, 1.2] : 1 }}
							transition={{ duration: 0.6 }}
						>
							🎊
						</motion.text>
					</g>
					<Pill x={party.x} y={party.y + 13} text={props.partyTitle} mapWidth={layout.width} />

					{Array.from({ length: ROUTE_PETAL_COUNT }, (_, index) => (
						<text
							key={index}
							className="rm-emoji"
							dominantBaseline="central"
							opacity="0"
							ref={(element) => {
								petalRefs.current[index] = element;
							}}
						>
							🌸
						</text>
					))}

					<g ref={carRef}>
						<path d="M11 -3 L34 -12 L34 12 L11 3 Z" fill="#ffe27a" opacity="0.3" />
						<rect x="-12" y="-6" width="24" height="12" rx="4.5" fill="#e5395a" stroke="#fff" strokeWidth="1.2" />
						<rect x="-7" y="-4.6" width="8" height="9.2" rx="2" fill="#b32246" />
						<rect x="2" y="-4.2" width="5" height="8.4" rx="1.5" fill="#bfe9ff" />
						<circle cx="9.5" cy="-3" r="1.4" fill="#ffe27a" />
						<circle cx="9.5" cy="3" r="1.4" fill="#ffe27a" />
						<circle cx="-9" cy="-1.5" r="1.2" fill="#ffb3c6" />
						<circle cx="-9" cy="1.5" r="1.2" fill="#fff" />
					</g>
				</svg>
				<div className="rm-zoom" aria-hidden="true">
					<span>+</span>
					<span>−</span>
				</div>
				<small className="rm-attr">{MAP_ATTRIBUTION_TEXT}</small>
			</div>
			{props.jaan && props.hast && (
				<div className="rm-times">
					<span>
						{props.jaan.name} · {props.jaan.time}
					</span>
					<span>
						{props.hast.name} · {props.hast.time}
					</span>
				</div>
			)}
		</CardEntrance>
	);
};
