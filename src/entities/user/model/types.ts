export type roleType = "кандидат" | "наставник" | "рекрутер";

export interface UserType {
	id: number;
	name: string;
	secondName: string;
	surname: string;
	role: roleType
}
