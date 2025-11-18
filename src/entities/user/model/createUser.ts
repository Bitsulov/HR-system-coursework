import type { UserType } from "./types";

export function createUser({
	id,
	name = "Имя",
	secondName = "Отчество",
	surname = "Фамилия",
	role = "кандидат"
}: UserType) {
	return {id, name, secondName, surname, role}
}
