export type RoleType = "кандидат" | "наставник" | "рекрутер";

export interface UserType {
	id: number;
	name: string;
	password: string,
	secondName: string;
	surname: string;
	position: string;
	text: string;
	role: RoleType
}
