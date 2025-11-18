import type { NavigateFunction } from "react-router-dom";
import { formValidation } from "./formValidation";
import type { Dispatch } from "@reduxjs/toolkit";
import { setUserInfo, type RoleType } from "entities/user";

export function formSubmitHandler(
	e: React.FormEvent,
	navigate: NavigateFunction,
	dispatch: Dispatch,
	setIsError: React.Dispatch<React.SetStateAction<boolean>>,
	passwordValue: string,
	passwordAgainValue: string,
	loginValue: string,
	role: RoleType
) {
	e.preventDefault();
	if(!formValidation(passwordValue, passwordAgainValue)) {
		setIsError(true);
		return
	}

	dispatch(setUserInfo({name: loginValue, passwordValue: passwordValue, role: role}));
	alert("Регистрация прошла успешно");
	navigate("/vacancies");
}
