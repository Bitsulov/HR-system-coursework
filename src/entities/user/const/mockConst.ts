import { createUser } from "../model/createUser";

export const principalUserMock = createUser({
	id: 1,
	name: "ИмяТест",
	secondName: "ОтчествоТест",
	surname: "ФамилияТест",
	role: "кандидат"
})