import type { VacancyType } from "entities/vacancy";
import c from "./vacancyItem.module.scss";
import { Link } from "react-router-dom";

interface VacancyItemPropsType {
	vacancy: VacancyType
}

export const VacancyItem = ({ vacancy, ...props }: VacancyItemPropsType) => {
	return (
		<div className={c.vacancy} {...props}>
			<h2 className={c.title}>{vacancy.title}</h2>
			<div className={c.position}>{vacancy.position}</div>
			<div className={c.desc}>
				{vacancy.description}
			</div>
			<Link to={`/vacancies/${vacancy.id}`} className={c.btn}>Открыть вакансию</Link>
		</div>
	)
}
