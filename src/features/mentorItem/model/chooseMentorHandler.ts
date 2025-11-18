import type { UserType } from "entities/user";

export function chooseMentorHandler(e: React.MouseEvent, mentor: UserType, setChosenMentor: React.Dispatch<React.SetStateAction<UserType | undefined>>) {
	setChosenMentor(mentor);
}
