import type { UserType } from "entities/user";
import c from "./candidatesSection.module.scss";
import { CandidateItem } from "features/candidateItem";

interface CandidatesSectionPropsType {
	list: UserType[]
}

export const CandidatesSection = ({ list, ...props }: CandidatesSectionPropsType) => {
	return (
		<section className={c.candidates} {...props}>
			<div className="container">
				<h1 className={c.title}>Список кандидатов</h1>
				<div className={c.candidates_list}>
					{list.map(el => 
						<CandidateItem
							key={el.id}
							candidate={el}
						/>
					)}
				</div>
			</div>
		</section>
	)
}
