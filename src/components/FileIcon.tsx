import { ESourceKind } from "../enums";

interface IFileIconProps {
	kind: ESourceKind;
}

const icons: Record<ESourceKind, string> = {
	[ESourceKind.MARKDOWN]: "MD",
	[ESourceKind.JAVASCRIPT]: "JS",
	[ESourceKind.JSON]: "{}",
	[ESourceKind.YAML]: "Y",
	[ESourceKind.TYPESCRIPT]: "TS",
	[ESourceKind.SHELL]: ">_",
};

export const FileIcon = (props: IFileIconProps): React.JSX.Element => {
	return (
		<span className={`file-kind file-kind-${props.kind}`} aria-hidden="true">
			{icons[props.kind]}
		</span>
	);
};
