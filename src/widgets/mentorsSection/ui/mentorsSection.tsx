import type { UserType } from "entities/user";
import c from "./mentorsSection.module.scss";
import { MentorItem } from "features/mentorItem";

interface MentorsSectionPropsType {
	list: UserType[];
	chosenMentor: UserType | undefined;
	setChosenMentor: React.Dispatch<React.SetStateAction<UserType | undefined>>
}

export const MentorsSection = ({ list, chosenMentor, setChosenMentor, ...props }: MentorsSectionPropsType) => {
	return (
		<section className={c.mentors} {...props}>
			<div className="container">
				<h1 className={c.title}>Выберите наставника</h1>
				<div className={c.mentors_list}>
					{!chosenMentor ? 
					list.map(el => 
						<MentorItem
							key={el.id}
							mentor={el}
							isChosen={false}
							setChosenMentor={setChosenMentor}
						/>
					): <MentorItem
						key={chosenMentor.id}
						mentor={chosenMentor}
						isChosen={true}
						setChosenMentor={setChosenMentor}
					/>
					}
				</div>
			</div>
		</section>
	)
}
