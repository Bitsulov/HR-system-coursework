import type { FormType } from "shared/lib/types";

export function registerBtnHandler(e: React.MouseEvent, setForm: React.Dispatch<React.SetStateAction<FormType>>) {
	
	setForm("login");
}
