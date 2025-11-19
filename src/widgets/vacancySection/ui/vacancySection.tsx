import { Link } from "react-router-dom";
import c from "./vacancySection.module.scss";
import { useState } from "react";
import { sendRequestHandler } from "../model/sendRequestHandler";
import { useSelector } from "react-redux";
import { selectUserInfo, type UserType } from "entities/user";

interface VacancySectionPropsType {
	title: string;
	position: string;
	description: string
}

export const VacancySection = ({ title, position, description, ...props }: VacancySectionPropsType) => {
	const userInfo = useSelector(selectUserInfo) as UserType;
	const [isRequested, setIsRequested] = useState(false);

	const buttonText = isRequested ? "Заявка отправлена" : "Отправить заявку";

	return (
		<section className={c.vacancy} {...props}>
			<div className="container">
				<h1 className={c.title}>Вакансия: <span className={c.black_color}>{title}</span></h1>
				<p className={c.position}>Должность: {position}</p>
				<p className={c.description}>{description}</p>
				<div className={c.buttons}>
					<Link to="/vacancies" className={c.btn_back}>Вернуться к списку вакансий</Link>
					{userInfo.role === "кандидат" &&
						<button
							onClick={e => sendRequestHandler(e, setIsRequested)}
							className={isRequested ? `${c.btn_apply} ${c.black}` : c.btn_apply}
						>
							{buttonText}
						</button>
					}
				</div>
			</div>
		</section>
	)
}
