import { createUser } from "../model/createUser";

export const principalUserMock = createUser({
	id: 1,
	name: "",
	password: "",
	secondName: "",
	surname: "",
	position: "",
	text: "",
	role: "кандидат"
});
