import type { FamilyPairs } from "../type";

interface IFamilyListProps {
	pairs: FamilyPairs;
}

export const FamilyList = (props: IFamilyListProps): React.JSX.Element => {
	return (
		<>
			{props.pairs.map((pair) => (
				<div key={pair.first} className="family-member">
					<b>{pair.first}</b>
					<span>{pair.second}</span>
				</div>
			))}
		</>
	);
};
