import type { UserType } from "./types";

export function createUser({
	id,
	name = "Имя",
	password,
	secondName = "Отчество",
	surname = "Фамилия",
	text = "",
	role = "кандидат"
}: UserType) {
	return {id, name, password, secondName, surname, text, role}
}
