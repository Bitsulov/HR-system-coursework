import type { Dispatch } from "@reduxjs/toolkit";
import { setUserInfo } from "entities/user";
import type { NavigateFunction } from "react-router-dom";

export function leaveHandler(e: React.MouseEvent, navigate: NavigateFunction, dispatch: Dispatch) {
	dispatch(setUserInfo({id: 0, name: "", passwordValue: "", surname: "", secondName: "", text: "", role: "кандидат"}));
	navigate("/");
}
