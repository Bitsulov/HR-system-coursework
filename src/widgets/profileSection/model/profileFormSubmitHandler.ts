import type { Dispatch } from "@reduxjs/toolkit";
import { setUserInfo } from "entities/user";

export function profileFormSubmitHandler(
    e: React.FormEvent,
    dispatch: Dispatch,
    nameValue: string,
    surnameValue: string,
    secondNameValue: string,
    textValue: string,
	positionValue: string
) {
    e.preventDefault();
    dispatch(setUserInfo({
        name: nameValue, 
        surname: surnameValue,
        secondName: secondNameValue,
        text: textValue,
		position: positionValue
    }));
    alert("Данные успешно изменены");
}
