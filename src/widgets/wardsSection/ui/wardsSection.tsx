import { WardItem } from "features/wardItem";
import c from "./wardsSection.module.scss";
import type { UserType } from "entities/user";

interface WardsSectionPropsType {
	list: UserType[]
}

export const WardsSection = ({ list, ...props }: WardsSectionPropsType) => {
	return (
		<section className={c.wards} {...props}>
			<div className="container">
				<h1 className={c.title}>Ваши подопечные</h1>
				<div className={c.wards_list}>
					{list.map(el => 
						<WardItem
							key={el.id}
							ward={el}
						/>
					)}
				</div>
			</div>
		</section>
	)
}
