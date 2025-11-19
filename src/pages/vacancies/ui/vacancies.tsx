import { Layout } from "widgets/layout";
import { VacanciesSection } from "widgets/vacanciesSection";
import { vacanciesMock, type VacancyType } from "entities/vacancy";
import { useState } from "react";
import { selectUserInfo, type UserType } from "entities/user";
import { useSelector } from "react-redux";

export const Vacancies = () => {
	const userInfo = useSelector(selectUserInfo) as UserType;

	const [titleValue, setTitleValue] = useState("");
	const [positionValue, setPositionValue] = useState("");
	const [descriptionValue, setDescriptionValue] = useState("");

	const [vacancies, setVacancies] = useState<VacancyType[]>(vacanciesMock);

	return (
		<Layout>
			<VacanciesSection
				titleValue={titleValue}
				setTitleValue={setTitleValue}
				positionValue={positionValue}
				setPositionValue={setPositionValue}
				descriptionValue={descriptionValue}
				setDescriptionValue={setDescriptionValue}
				setVacancies={setVacancies}
				list={vacancies}
				principalRole={userInfo.role}
				/>
		</Layout>
	)
}
