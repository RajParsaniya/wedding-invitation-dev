import { DARSHANA_HEADING, FAMILY_HEADING, INVITATION_HEADING, KSHAMA_HEADING, MOSAL_HEADING, POEM_HEADING, SOURCE_WEDDING_DATE } from "../constants";
import { allTabs, EInvitationLine, ESourceKind, ETab, EVenue } from "../enums";
import { couple, darshana, events, family, invitation, kshama, mosal, names, poem, venues } from "../static";
import type { FamilyPairs } from "../type";
import { GuestUtils } from "./GuestUtils";
import { JsonUtils } from "./JsonUtils";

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
								`${venue.id === EVenue.RESIDENCE ? "residence" : "wedding"}:\n  title: ${venue.title}\n  address: |\n${venue.lines.map((line) => "    " + line).join("\n")}`
						)
						.join("\n")
				);
			case ETab.FAMILY:
				return [
					"type FamilyPair = {",
					"  first: string;",
					"  second: string;",
					"};",
					"",
					`// ${FAMILY_HEADING}`,
					"export const family: FamilyPair[] = [",
					SourceUtils.pairs(family),
					"];",
					"",
					`// ${MOSAL_HEADING}`,
					"export const mosal: string[] = [",
					...mosal.map((value) => `  ${JsonUtils.toString(value)},`),
					"];",
					"",
					`// ${DARSHANA_HEADING}`,
					"export const darshana: FamilyPair[] = [",
					SourceUtils.pairs(darshana),
					"];",
				].join("\n");
			default:
				return [
					"#!/usr/bin/env bash",
					"set -e",
					"",
					SourceUtils.shellPrint(POEM_HEADING),
					...poem.map(SourceUtils.shellPrint),
					"",
					SourceUtils.shellPrint(names),
					"",
					SourceUtils.shellPrint(KSHAMA_HEADING),
					SourceUtils.shellPrint(kshama),
					"",
					"exit 0",
				].join("\n");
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
				} else if (kind === ESourceKind.TYPESCRIPT || kind === ESourceKind.SHELL) {
					html = SourceUtils.highlightCode(line, kind);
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
		return values.map((pair) => `  { first: ${JsonUtils.toString(pair.first)}, second: ${JsonUtils.toString(pair.second)} },`).join("\n");
	}

	private static shellPrint(value: string): string {
		return `printf '%s\\n' '${value.replace(/'/g, "'\\''")}'`;
	}

	private static highlightCode(line: string, kind: ESourceKind): string {
		if (/^\s*(?:\/\/|#)/.test(line)) return `<i class="c">${SourceUtils.escape(line)}</i>`;

		const isShell: boolean = kind === ESourceKind.SHELL;
		const keywords: RegExp = isShell ? /^(?:printf|set|exit)$/ : /^(?:type|export|const|string)$/;
		const tokens: RegExp = isShell
			? /('(?:[^']*)'|"(?:[^"\\]|\\.)*"|\b(?:printf|set|exit)\b|\b\d+\b)/g
			: /("(?:[^"\\]|\\.)*"|\b(?:type|export|const|string)\b|\b\w+(?=\s*:))/g;
		return line
			.split(tokens)
			.map((token, index) => {
				const escaped: string = SourceUtils.escape(token);
				if (index % 2 === 0) return escaped;
				const className: string = /^["']/.test(token) ? "s" : keywords.test(token) ? "kw" : /^\d+$/.test(token) ? "n" : "k";
				return `<i class="${className}">${escaped}</i>`;
			})
			.join("");
	}

	private static escape(text: string): string {
		return text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
	}
}
