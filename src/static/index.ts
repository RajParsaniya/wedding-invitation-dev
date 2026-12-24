import { EInvitationLine, ESourceKind, ETab, EVenue } from "../enums";
import type { IBootLine, ICommit, ICouple, IFamilyPair, IInvitationLine, IMapLayout, IRoute, ITab, IVenue, IWeddingEvent } from "../interfaces";

export const tabs: Array<ITab> = [
	{ id: ETab.README, kind: ESourceKind.MARKDOWN, language: "Markdown" },
	{ id: ETab.INVITATION, kind: ESourceKind.JAVASCRIPT, language: "JavaScript" },
	{ id: ETab.SCHEDULE, kind: ESourceKind.JSON, language: "JSON" },
	{ id: ETab.VENUES, kind: ESourceKind.YAML, language: "YAML" },
	{ id: ETab.FAMILY, kind: ESourceKind.TYPESCRIPT, language: "TypeScript" },
	{ id: ETab.BLESSINGS, kind: ESourceKind.SHELL, language: "Shell Script" },
];

export const couple: ICouple = { tag: "|| શ્રી ગણેશાય નમઃ ||", title: "શુભ વિવાહ", groom: "ચિ. રાજ", bride: "ચિ. રૂચિતા", date: "૨૧ ફેબ્રુઆરી ૨૦૨૭, રવિવાર" };

export const events: Array<IWeddingEvent> = [
	{
		id: "mandap_muhurt",
		icon: "🎪",
		name: "મંડપ મુહૂર્ત",
		tithi: "સં. ૨૦૮૩ મહાસુદ-૧૫",
		date: "તા. ૨૦-૦૨-૨૦૨૭, શનિવાર",
		time: "સવારે ૮-૩૦ કલાકે",
		timestamp: "2027-02-20T08:30:00+05:30",
	},
	{
		id: "raas_garba",
		icon: "💃",
		name: "રાસ ગરબા",
		tithi: "સં. ૨૦૮૩ મહાસુદ-૧૫",
		date: "તા. ૨૦-૦૨-૨૦૨૭, શનિવાર",
		time: "રાત્રે ૯-૦૦ કલાકે",
		timestamp: "2027-02-20T21:00:00+05:30",
	},
	{
		id: "jaan_prasthan",
		icon: "🐎",
		name: "જાન પ્રસ્થાન",
		tithi: "સં. ૨૦૮૩ મહાવદ-૧",
		date: "તા. ૨૧-૦૨-૨૦૨૭, રવિવાર",
		time: "સવારે ૯-૦૦ કલાકે",
		timestamp: "2027-02-21T09:00:00+05:30",
	},
	{
		id: "hast_melap",
		icon: "💑",
		name: "હસ્ત મેળાપ",
		tithi: "સં. ૨૦૮૩ મહાવદ-૧",
		date: "તા. ૨૧-૦૨-૨૦૨૭, રવિવાર",
		time: "સવારે ૧૧-૧૫ કલાકે",
		timestamp: "2027-02-21T11:15:00+05:30",
	},
	{
		id: "swaruchi_bhojan",
		icon: "🍛",
		name: "સ્વરુચિ ભોજન",
		tithi: "સં. ૨૦૮૩ મહાવદ-૧",
		date: "તા. ૨૧-૦૨-૨૦૨૭, રવિવાર",
		time: "બપોરે ૧૨-૦૦ કલાકે",
		timestamp: "2027-02-21T12:00:00+05:30",
	},
];

export const venues: Array<IVenue> = [
	{
		id: EVenue.RESIDENCE,
		title: "શુભ નિવાસ સ્થાન",
		lines: ["શ્રી મનસુખભાઈ નાથાભાઈ પરસાણીયા", "B-1101, શિવાંતા સ્કાય, શ્રીજી બિઝનેસ હબની પાછળ,", "નરોડા દહેગામ રોડ, હંસપુરા, અમદાવાદ - 382330"],
		query: "B-1101 Shivanta Sky Naroda Dehgam Road Hansapura Ahmedabad 382330",
	},
	{
		id: EVenue.WEDDING,
		title: "શુભ લગ્ન સ્થળ",
		lines: ["ઓલ ગુજરાત રિસોર્ટ ટ્રસ્ટ", "D-54, ડાયમંડ પાર્ક, N.H. No. 8,", "GIDC નરોડા, અમદાવાદ - 382330"],
		query: "All Gujarat Resort Trust D-54 Diamond Park NH 8 GIDC Naroda Ahmedabad 382330",
	},
];

export const family: Array<IFamilyPair> = [
	{ first: "સ્વ. નાથાભાઈ જેરાજભાઈ પરસાણીયા", second: "સ્વ. દિવાળીબેન નાથાભાઈ પરસાણીયા" },
	{ first: "સ્વ. મોહનભાઈ જેરાજભાઈ પરસાણીયા", second: "સ્વ. વિજયાબેન મોહનભાઈ પરસાણીયા" },
	{ first: "શ્રી ચંદુભાઈ જેરાજભાઈ પરસાણીયા", second: "અ. સૌ. ભાનુબેન ચંદુભાઈ પરસાણીયા" },
	{ first: "શ્રી મગનભાઈ નાથાભાઈ પરસાણીયા", second: "અ. સૌ. ગીતાબેન મગનભાઈ પરસાણીયા" },
	{ first: "શ્રી કાન્તિભાઈ મોહનભાઈ પરસાણીયા", second: "સ્વ. રસીલાબેન કાન્તિભાઈ પરસાણીયા" },
	{ first: "શ્રી હરસુખભાઈ માધવજીભાઈ અઘેરા", second: "અ. સૌ. જસુબેન હરસુખભાઈ અઘેરા" },
];

export const mosal: Array<string> = ["શ્રી કનકરાય કલ્યાણજીભાઈ ભુવા", "શ્રી પ્રકાશભાઈ કલ્યાણજીભાઈ ભુવા", "શ્રી મનસુખભાઈ કલ્યાણજીભાઈ ભુવા"];

export const darshana: Array<IFamilyPair> = [
	{ first: "શ્રી ઉમેશભાઈ મગનભાઈ પરસાણીયા", second: "અ. સૌ. અલ્પાબેન ઉમેશભાઈ પરસાણીયા" },
	{ first: "શ્રી નિલેશભાઈ કાન્તિભાઈ પરસાણીયા", second: "અ. સૌ. દર્શનાબેન નિલેશભાઈ પરસાણીયા" },
	{ first: "શ્રી હોમીકુમાર વલ્લભભાઈ કનેરીયા", second: "અ. સૌ. શિલ્પાબેન હોમીકુમાર કનેરીયા" },
];

export const poem: Array<string> = ["તમે આવો તો સ્વજનોનો સાથ મળી જાય,", "તમે આવો તો અવસરનો રંગ રહી જાય,", "લગ્ન એક પરંપરા છે પણ જો તમે આવો તો", "પરંપરા પ્રસંગ બની જાય."];

export const names: string = "વિજ્ઞાશા, હેતલ, કિંજલ, એકતા, નેન્સી, પ્રિન્સ, અર્થ";

export const kshama: string = "સ્નેહી સ્વજન શ્રી, આ ડિજિટલ લગ્ન કંકોત્રીને રૂબરૂ મળ્યા તુલ્ય સમજી અમારા આંગણે આવેલા આ શુભ પ્રસંગમાં અવશ્ય પધારશો જી.";

export const invitation: Array<IInvitationLine> = [
	{ type: EInvitationLine.GUEST, text: "સ્નેહી સ્વજન શ્રી સહકુટુંબ, ......................................" },
	{
		type: EInvitationLine.PARAGRAPH,
		text: "સહર્ષ ખુશાલી સાથે જણાવવાનું કે, કુળદેવી શ્રી ઉમિયા માતાજીની અમી દ્રષ્ટિ તથા શ્રીનાથજી બાવાની અસીમ કૃપાથી તથા વડીલોના આશીર્વાદ અને સ્નેહીશ્રીઓની શુભેચ્છાના સંગમ થકી અમારે આંગણે આનંદનો અવસર આવ્યો છે.",
	},
	{ type: EInvitationLine.VILLAGE, text: "હાલ અમદાવાદ નિવાસી (મૂળ નાનડિયા)" },
	{ type: EInvitationLine.PARAGRAPH, text: "અ. સૌ. અનસુયાબેન તથા શ્રી મનસુખભાઈ નાથાભાઈ પરસાણીયાના સુપુત્ર" },
	{ type: EInvitationLine.NAME, text: "ચિ. રાજ" },
	{ type: EInvitationLine.PARAGRAPH, text: "ના શુભ લગ્ન" },
	{ type: EInvitationLine.VILLAGE, text: "હાલ અમદાવાદ નિવાસી (મૂળ ડુંગરી)" },
	{ type: EInvitationLine.PARAGRAPH, text: "અ. સૌ. રમાબેન તથા શ્રી મહેશભાઈ બાબુભાઈ ત્રાંબડિયાની સુપુત્રી" },
	{ type: EInvitationLine.NAME, text: "ચિ. રૂચિતા" },
	{
		type: EInvitationLine.PARAGRAPH,
		text: "સાથે અગ્નિદેવની સાક્ષીએ સંવત ૨૦૮૩ મહાવદ-૧, તા. ૨૧-૦૨-૨૦૨૭, રવિવારના રોજ પરમેશ્વરની સાક્ષીએ નિર્ધારિત કરવામાં આવેલ છે. આ શુભ પ્રસંગને માણવા અને નવદંપતીને આપના શુભ આશીર્વાદ આપવા અમારું સ્નેહભર્યું હાર્દિક નિમંત્રણ પાઠવીએ છીએ.",
	},
];

export const bootLines: Array<IBootLine> = [
	{ text: "$ git clone git@family:raj-ruchita/wedding.git", className: "w" },
	{ text: "Cloning into wedding... done.", className: "d" },
	{ text: "$ npm install blessings", className: "w" },
	{ text: "added 1000+ well-wishers in 3s", className: "d" },
	{ text: "$ npm run start", className: "w" },
	{ text: "✔ Compiled successfully.", className: "" },
];

export const commits: Array<ICommit> = [
	{ hash: "a7c3f91", message: "feat: Ruchita joins the family" },
	{ hash: "e41b0d2", message: "fix: bachelor mode deprecated" },
	{ hash: "9d02ab8", message: "merge: blessings from all relatives" },
];

export const route: IRoute = {
	path: "M50 176 H120 Q130 176 130 166 V120 Q130 110 140 110 H232 Q242 110 242 100 V50 Q242 40 252 40 H290",
	home: { x: 50, y: 176 },
	party: { x: 290, y: 40 },
};

export const mapLayout: IMapLayout = {
	width: 340,
	height: 240,
	xs: [20, 70, 130, 185, 242, 290, 320],
	ys: [20, 40, 75, 110, 140, 176, 210],
	highways: ["M0 110 H340"],
	arterials: ["M130 0 V240", "M242 0 V240", "M0 176 H340"],
	streets: [
		"M20 0 V240",
		"M70 0 V240",
		"M185 0 V240",
		"M290 0 V240",
		"M320 0 V240",
		"M0 20 H340",
		"M0 40 H340",
		"M0 75 H340",
		"M0 140 H340",
		"M0 210 H340",
		"M0 62 C 38 70 58 100 70 140",
		"M185 210 C 200 192 232 186 262 200 L340 190",
	],
	parks: [
		{ x: 74, y: 142, width: 52, height: 30 },
		{ x: 190, y: 144, width: 48, height: 28 },
	],
	zones: [{ x: 246, y: 4, width: 90, height: 72 }],
	ponds: [{ x: 250, y: 180, width: 36, height: 26 }],
	areas: [
		{ x: 100, y: 205, text: "હંસપુરા" },
		{ x: 158, y: 60, text: "નરોડા" },
		{ x: 292, y: 126, text: "GIDC નરોડા" },
		{ x: 290, y: 72, text: "ડાયમંડ પાર્ક" },
	],
	roadName: "નરોડા દહેગામ રોડ",
	shield: { x: 36, y: 110, text: "NH 8" },
};
