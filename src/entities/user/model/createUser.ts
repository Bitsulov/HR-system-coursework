import type { UserType } from "./types";

export function createUser({
	id,
	name = "Имя",
	password,
	secondName = "Отчество",
	surname = "Фамилия",
	position = "",
	text = "",
	role = "кандидат"
}: UserType) {
	return {id, name, password, secondName, surname, position, text, role}
}
