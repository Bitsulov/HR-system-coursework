export function createVacancy({
	id = 0,
	title = "",
	description = "",
	position = ""
}) {
	return {id, title, description, position}
}
