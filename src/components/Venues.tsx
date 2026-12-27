import { motion, useReducedMotion } from "motion/react";
import { DIRECTION_BUTTON, HAST_EVENT_ID, JAAN_EVENT_ID } from "../constants";
import { CARD_HOVER, slowStagger } from "../theme";
import type { MapLayout, Route, Venues as VenuesType, WeddingEvents } from "../type";
import { MapUtils } from "../utils";
import { CardEntrance, RouteMap } from ".";

interface IVenuesProps {
	venues: VenuesType;
	events: WeddingEvents;
	route: Route;
	layout: MapLayout;
	autoRun: boolean;
	tourRun: number;
	onAutoComplete: () => void;
}

export const Venues = (props: IVenuesProps): React.JSX.Element => {
	const isReduced: boolean = useReducedMotion() ?? false;

	return (
		<motion.div className="stack venues" variants={slowStagger}>
			<RouteMap
				route={props.route}
				layout={props.layout}
				autoRun={props.autoRun}
				tourRun={props.tourRun}
				onAutoComplete={props.onAutoComplete}
				homeTitle={props.venues[0].title}
				partyTitle={props.venues[1].title}
				jaan={props.events.find((event) => event.id === JAAN_EVENT_ID)}
				hast={props.events.find((event) => event.id === HAST_EVENT_ID)}
			/>
			<div className="stack venue-cards">
				{props.venues.map((venue) => (
					<CardEntrance key={venue.id} className="venue-card-entry">
						<motion.div className="card c" whileHover={isReduced ? undefined : CARD_HOVER}>
							<h3>{venue.title}</h3>
							<p>
								{venue.lines.map((line, index) => (
									<span key={index}>
										{index > 0 && <br />}
										{line}
									</span>
								))}
							</p>
							<motion.a
								className="btn dir"
								whileHover={{ scale: 1.08 }}
								whileTap={{ scale: 0.94 }}
								target="_blank"
								rel="noopener noreferrer"
								href={MapUtils.directions(venue.query)}
							>
								{DIRECTION_BUTTON}
							</motion.a>
						</motion.div>
					</CardEntrance>
				))}
			</div>
		</motion.div>
	);
};
