import type { UserType } from "entities/user";
import c from "./mentorItem.module.scss";
import { chooseMentorHandler } from "../model/chooseMentorHandler";
import { Link } from "react-router-dom";

interface MentorItemPropsType {
	mentor: UserType;
	isChosen: boolean;
	setChosenMentor: React.Dispatch<React.SetStateAction<UserType | undefined>>
}

export const MentorItem = ({ mentor, isChosen, setChosenMentor, ...props }: MentorItemPropsType) => {
	return (
		<div className={c.mentor_item} {...props}>
			<h3 className={c.mentor_name}>{mentor.name} {mentor.secondName} {mentor.surname}</h3>
			<p className={c.mentor_position}><strong>Должность:</strong> {mentor.position}</p>
			<p className={c.mentor_text}>{mentor.text}</p>
			{!isChosen ?
				<button onClick={e => chooseMentorHandler(e, mentor, setChosenMentor)} className={c.button}>Выбрать</button>
				:
				<Link to={`/profile/${mentor.id}`} className={`${c.button} ${c.black}`}>Перейти</Link>
			}
		</div>
	)
}
