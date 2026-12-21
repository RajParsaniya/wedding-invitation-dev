import { useState } from "react";
import { GuestUtils } from "../utils";

interface IGuestExports {
	guest?: string;
}

export const useGuest = (): IGuestExports => {
	const [guest] = useState<string | undefined>(() => GuestUtils.fromLocation());

	return { guest };
};
