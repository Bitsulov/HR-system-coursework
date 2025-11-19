import { vacancyMock } from "entities/vacancy/const/mockConst";
import { Layout } from "widgets/layout";
import { VacancySection } from "widgets/vacancySection";

export const Vacancy = () => {
	return (
		<Layout>
			<VacancySection
				title={vacancyMock.title}
				position={vacancyMock.position}
				description={vacancyMock.description}
			/>
		</Layout>
	)
}
