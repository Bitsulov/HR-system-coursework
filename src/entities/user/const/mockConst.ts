import { createUser } from "../model/createUser";

export const principalUserMock = createUser({
	id: 1,
	name: "Иван",
	secondName: "Иванович",
	surname: "Иванов",
	role: "кандидат"
});
