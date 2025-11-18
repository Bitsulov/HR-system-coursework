import type { RoleType } from "entities/user";

export function selectHandler(
	e: React.ChangeEvent<HTMLSelectElement>,
	setSelect: React.Dispatch<React.SetStateAction<RoleType>>
) {
	console.log(e.target.value);
	setSelect(e.target.value as RoleType);
}
