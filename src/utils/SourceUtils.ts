import { DARSHANA_HEADING, FAMILY_HEADING, INVITATION_HEADING, KSHAMA_HEADING, MOSAL_HEADING, POEM_HEADING, SOURCE_WEDDING_DATE } from "../constants";
import { allTabs, EInvitationLine, ESourceKind, ETab, EVenue } from "../enums";
import { couple, darshana, events, family, invitation, kshama, mosal, names, poem, venues } from "../static";
import type { FamilyPairs } from "../type";
import { GuestUtils } from "./GuestUtils";
import { JsonUtils } from "./JsonUtils";
import { MapUtils } from "./MapUtils";

/** Builds the "</> Source" view of every tab and highlights it (JSON / YAML / Markdown) */
export class SourceUtils {
	private constructor() {}

	public static build(tab: ETab, guest?: string): string {
		switch (tab) {
			case ETab.README:
				return [
					`# ${couple.groom} ♥ ${couple.bride}`,
					"",
					`> ${couple.title} · ${couple.date}`,
					"",
					...allTabs()
						.slice(1)
						.map((file) => `- [x] ${file}`),
					"",
					"status: ready to deploy",
				].join("\n");
			case ETab.INVITATION:
				return (
					`${INVITATION_HEADING}\n\n` +
					invitation.map((line) => (line.type === EInvitationLine.NAME ? "## " : "") + GuestUtils.apply(line.text, guest)).join("\n\n")
				);
			case ETab.SCHEDULE:
				return JsonUtils.toString(
					{
						wedding: SOURCE_WEDDING_DATE,
						events: events.map((event) => ({ name: event.name, tithi: event.tithi, date: event.date, time: event.time })),
					},
					2
				);
			case ETab.VENUES:
				return (
					"# venues.yaml\n" +
					venues
						.map(
							(venue) =>
								`${venue.id === EVenue.RESIDENCE ? "residence" : "wedding"}:\n  title: ${venue.title}\n  address: |\n${venue.lines.map((line) => "    " + line).join("\n")}\n  map: ${MapUtils.google(venue.query)}`
						)
						.join("\n")
				);
			case ETab.FAMILY:
				return `# family.md\n\n## ${FAMILY_HEADING}\n${SourceUtils.pairs(family)}\n\n## ${MOSAL_HEADING}\n${mosal.map((value) => "- " + value).join("\n")}\n\n## ${DARSHANA_HEADING}\n${SourceUtils.pairs(darshana)}`;
			default:
				return `# blessings.md\n\n## ${POEM_HEADING}\n${poem.join("\n")}\n\n${names}\n\n## ${KSHAMA_HEADING}\n${kshama}`;
		}
	}

	public static highlight(text: string, kind: ESourceKind): string {
		return text
			.split("\n")
			.map((line, index) => {
				let html: string = SourceUtils.escape(line);
				if (kind === ESourceKind.JSON) {
					html = html.replace(/("(?:[^"\\]|\\.)*")(\s*:)/g, '<i class="k">$1</i>$2').replace(/:\s("(?:[^"\\]|\\.)*")/g, ': <i class="s">$1</i>');
				} else if (kind === ESourceKind.YAML) {
					html = html.replace(/^(\s*)([\w-]+):/, '$1<i class="k">$2</i>:');
					if (/^\s*#/.test(line)) html = `<i class="c">${html}</i>`;
				} else if (/^#/.test(line)) {
					html = `<i class="h">${html}</i>`;
				} else if (/^&gt; /.test(html)) {
					html = `<i class="c">${html}</i>`;
				} else {
					html = html.replace(/^(\s*)-/, '$1<i class="kw">-</i>');
				}
				return `<span class="ln">${index + 1}</span>${html}`;
			})
			.join("\n");
	}

	private static pairs(values: FamilyPairs): string {
		return values.map((pair) => `- ${pair.first}\n  ${pair.second}`).join("\n");
	}

	private static escape(text: string): string {
		return text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
	}
}
