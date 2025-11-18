import type { NavigateFunction } from "react-router-dom";

export function formSubmitHandler(e: React.FormEvent, navigate: NavigateFunction) {
	e.preventDefault();
	alert("Авторизация прошла успешно");
	navigate("/vacancies");
}
