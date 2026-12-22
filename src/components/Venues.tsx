import { motion } from "motion/react";
import { DIRECTION_BUTTON, HAST_EVENT_ID, JAAN_EVENT_ID } from "../constants";
import { pop, stagger } from "../theme";
import type { MapLayout, Route, Venues as VenuesType, WeddingEvents } from "../type";
import { MapUtils } from "../utils";
import { RouteMap } from ".";

interface IVenuesProps {
	venues: VenuesType;
	events: WeddingEvents;
	route: Route;
	layout: MapLayout;
	autoRun: boolean;
	onAutoComplete: () => void;
}

export const Venues = (props: IVenuesProps): React.JSX.Element => {
	return (
		<motion.div className="stack venues" variants={stagger}>
			<RouteMap
				route={props.route}
				layout={props.layout}
				autoRun={props.autoRun}
				onAutoComplete={props.onAutoComplete}
				homeTitle={props.venues[0].title}
				partyTitle={props.venues[1].title}
				jaan={props.events.find((event) => event.id === JAAN_EVENT_ID)}
				hast={props.events.find((event) => event.id === HAST_EVENT_ID)}
			/>
			{props.venues.map((venue) => (
				<motion.div key={venue.id} className="card c" variants={pop} whileHover={{ y: -4 }}>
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
			))}
		</motion.div>
	);
};
