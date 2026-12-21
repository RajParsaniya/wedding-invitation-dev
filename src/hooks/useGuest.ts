import { useState } from "react";
import { GuestUtils } from "../utils";

interface IGuestExports {
	guest?: string;
}

/** Name of the invited guest, decoded from ?to= in the url (undefined when the url has no name) */
export const useGuest = (): IGuestExports => {
	const [guest] = useState<string | undefined>(() => GuestUtils.fromLocation());

	return { guest };
};
