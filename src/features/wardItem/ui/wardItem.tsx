import type { UserType } from "entities/user";
import c from "./wardItem.module.scss";
import { Link } from "react-router-dom";

interface WardItemPropsType {
	ward: UserType
}

export const WardItem = ({ ward, ...props }: WardItemPropsType) => {
	return (
		<div className={c.ward_item} {...props}>
			<h3 className={c.ward_name}>{ward.name} {ward.secondName} {ward.surname}</h3>
			<p className={c.ward_position}><strong>Должность:</strong> {ward.position}</p>
			<p className={c.ward_text}>{ward.text}</p>
			<Link to={`/profile/${ward.id}`} className={`${c.button} ${c.black}`}>Перейти</Link>
		</div>
	)
}
