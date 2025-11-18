import { Layout } from "widgets/layout";
import { MentorsSection } from "widgets/mentorsSection";
import { mentorsMock, type UserType } from "entities/user";
import { useState } from "react";

export const Mentors = () => {
	const [chosenMentor, setChosenMentor] = useState<UserType>();

	return (
		<Layout>
			<MentorsSection list={mentorsMock} setChosenMentor={setChosenMentor} chosenMentor={chosenMentor} />
		</Layout>
	)
}
