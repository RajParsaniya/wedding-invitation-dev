import type {
	IBootLine,
	ICommit,
	ICountdown,
	ICouple,
	IFamilyPair,
	IInvitationLine,
	IMapLabel,
	IMapLayout,
	IMapRect,
	IParticle,
	IPipeline,
	IPoint,
	IRoute,
	ITab,
	IVenue,
	IWeddingEvent,
} from "../interfaces";

export type Tab = ITab;
export type Couple = ICouple;
export type WeddingEvent = IWeddingEvent;
export type Venue = IVenue;
export type InvitationLine = IInvitationLine;
export type FamilyPair = IFamilyPair;
export type BootLine = IBootLine;
export type Commit = ICommit;
export type Countdown = ICountdown;
export type Pipeline = IPipeline;
export type Particle = IParticle;
export type Point = IPoint;
export type MapLabel = IMapLabel;
export type MapLayout = IMapLayout;
export type MapRect = IMapRect;
export type Route = IRoute;

export type Tabs = Array<Tab>;
export type WeddingEvents = Array<WeddingEvent>;
export type Venues = Array<Venue>;
export type InvitationLines = Array<InvitationLine>;
export type FamilyPairs = Array<FamilyPair>;
export type BootLines = Array<BootLine>;
export type Commits = Array<Commit>;
export type Particles = Array<Particle>;
export type MapRects = Array<MapRect>;
