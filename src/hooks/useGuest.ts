import { useEffect, useState } from "react";
import { GuestUtils } from "../utils";

interface IGuestExports {
	guest?: string;
}

export const useGuest = (): IGuestExports => {
	const [guest, setGuest] = useState<string | undefined>(() => GuestUtils.fromLocation());

	useEffect(() => {
		const onHashChange = (): void => setGuest(GuestUtils.fromLocation());
		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);

	return { guest };
};
