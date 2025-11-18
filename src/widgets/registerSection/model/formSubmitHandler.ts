import type { NavigateFunction } from "react-router-dom";
import { formValidation } from "./formValidation";

export function formSubmitHandler(
	e: React.FormEvent,
	navigate: NavigateFunction,
	setIsError: React.Dispatch<React.SetStateAction<boolean>>,
	passwordValue: string,
	passwordAgainValue: string
) {
	e.preventDefault();
	if(!formValidation(passwordValue, passwordAgainValue)) {
		setIsError(true);
		return
	}
	alert("Регистрация прошла успешно");
	navigate("/vacancies");
}
