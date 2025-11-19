import type { SetStateAction } from "react";

export function sendRequestHandler(e: React.MouseEvent, setIsRequested: React.Dispatch<SetStateAction<boolean>>) {
	setIsRequested(true);
}
