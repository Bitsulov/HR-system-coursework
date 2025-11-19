import { createVacancy, type VacancyType } from "entities/vacancy";

export function createVacancyHandler(e: React.FormEvent, titleValue: string, positionValue: string, descriptionValue: string, setVacancies: React.Dispatch<React.SetStateAction<VacancyType[]>>) {
	e.preventDefault();
	setVacancies(state => [createVacancy({id: Date.now(), title: titleValue, description: descriptionValue, position: positionValue}), ...state]);
}
