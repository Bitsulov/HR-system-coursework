import type { VacancyType } from "entities/vacancy";
import c from "./vacanciesSection.module.scss";
import { VacancyItem } from "features/vacancyItem";
import { createVacancyHandler } from "../model/createVacancyHandler";
import { inputHandler } from "shared/lib/inputHandler";
import type { RoleType } from "entities/user";

interface VacanciesSectionPropsType {
	list: VacancyType[];
	titleValue: string;
	setTitleValue: React.Dispatch<React.SetStateAction<string>>;
	positionValue: string;
	setPositionValue: React.Dispatch<React.SetStateAction<string>>;
	descriptionValue: string;
	setDescriptionValue: React.Dispatch<React.SetStateAction<string>>;
	setVacancies: React.Dispatch<React.SetStateAction<VacancyType[]>>;
	principalRole: RoleType
}

export const VacanciesSection = ({ titleValue, setTitleValue, positionValue, setPositionValue, descriptionValue, setDescriptionValue, setVacancies, principalRole, list, ...props }: VacanciesSectionPropsType) => {
	return (
		<section className={c.vacancies} {...props}>
			{principalRole === "рекрутер" &&
				<div className={c.form}>
					<h2 className={c.form_title}>Создать вакансию</h2>
					<form onSubmit={e => createVacancyHandler(e, titleValue, positionValue, descriptionValue, setVacancies)} id="vacancyForm">
						<label htmlFor="title">Название вакансии</label>
						<input value={titleValue} onChange={e => inputHandler(e, setTitleValue)} type="text" id="title" name="title" placeholder="Например: Менеджер по продажам" required />
						<label htmlFor="position">Должность</label>
						<input value={positionValue} onChange={e => inputHandler(e, setPositionValue)} type="text" id="position" name="position" placeholder="Например: Старший менеджер" required />
						<label htmlFor="description">Описание</label>
						<textarea value={descriptionValue} onChange={e => inputHandler(e, setDescriptionValue)} id="description" name="description" placeholder="Описание вакансии..." rows={4} required></textarea>
						<button type="submit">Создать</button>
					</form>
				</div>
			}
			<h1 className={c.title}>Актуальные вакансии</h1>
			<div className={c.list}>
				{list.map(el => 
					<VacancyItem key={el.id} vacancy={el} />
				)}
			</div>
		</section>
	)
}
