import type { Dispatch } from "@reduxjs/toolkit";
import { setUserInfo } from "entities/user";
import type { NavigateFunction } from "react-router-dom";

export function formSubmitHandler(e: React.FormEvent, navigate: NavigateFunction, dispatch: Dispatch, loginValue: string, passwordValue: string) {
	e.preventDefault();

	dispatch(setUserInfo({name: loginValue, password: passwordValue}));
	alert("Авторизация прошла успешно");
	navigate("/vacancies");
}
