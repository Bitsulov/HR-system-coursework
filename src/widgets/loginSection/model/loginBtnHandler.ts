import type { FormType } from "shared/lib/types";

export function loginBtnHandler(e: React.MouseEvent, setForm: React.Dispatch<React.SetStateAction<FormType>>) {
	setForm("register");
}
