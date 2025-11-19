import { Link } from "react-router-dom";
import c from "./candidateItem.module.scss";
import type { UserType } from "entities/user";

interface CandidateItemPropsType {
	candidate: UserType
}

export const CandidateItem = ({ candidate, ...props }: CandidateItemPropsType) => {
	return (
		<div className={c.candidate_item} {...props}>
			<h3 className={c.candidate_name}>{candidate.name} {candidate.secondName} {candidate.surname}</h3>
			<p className={c.candidate_position}><strong>Должность:</strong> {candidate.position}</p>
			<p className={c.candidate_text}>{candidate.text}</p>
			<Link to={`/profile/${candidate.id}`} className={`${c.button} ${c.black}`}>Перейти</Link>
		</div>
	)
}
