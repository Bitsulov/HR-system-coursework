import type { Dispatch, FC, SetStateAction } from "react";
import type { FormType } from "shared/lib/types";
import { LoginSection } from "widgets/loginSection";
import { RegisterSection } from "widgets/registerSection";

interface FormPropsType {
	setForm: Dispatch<SetStateAction<FormType>>;
}

export const formConfig: Record<FormType, FC<FormPropsType>> = {
	"login": LoginSection,
	"register": RegisterSection
}
