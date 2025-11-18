import { useEffect, useState } from "react";
import c from "./profileSection.module.scss";
import { inputHandler } from "shared/lib/inputHandler";
import { profileFormSubmitHandler } from "../model/profileFormSubmitHandler";
import { useDispatch } from "react-redux";
import type { RoleType } from "entities/user";
import { rolesConfig } from "shared/config/rolesConfig";

interface ProfileDataPropsType {
	name: string,
	surname: string;
	secondName: string;
	text: string;
	role: RoleType
}

export const ProfileSection = ({ name, surname, secondName, text, role, ...props }: ProfileDataPropsType) => {
	const dispatch = useDispatch();

	const [nameValue, setNameValue] = useState(name);
	const [secondNameValue, setSecondNameValue] = useState(secondName);
	const [surnameValue, setSurnameValue] = useState(surname);
	const [positionValue, setPositionValue] = useState(text);
	const [textValue, setTextValue] = useState(text);

	const textareaText = role === "кандидат" ? "Резюме" : "Описание";

	return (
		<section className={c.profile} {...props}>
			<div className="container">
				<form onSubmit={e => profileFormSubmitHandler(e, dispatch, nameValue, surnameValue, secondNameValue, textValue, positionValue)}>
					<h1 className={c.title}>Профиль</h1>
					<h2 className={c.subtitle}>Редактирование профиля ({rolesConfig[role]})</h2>
					<p className={c.description}>Имя:</p>
					<input name="name" placeholder="Введите имя" value={nameValue} onChange={e => inputHandler(e, setNameValue)} className={c.input} required></input>
					<p className={c.description}>Фамилия:</p>
					<input name="surname" placeholder="Введите фамилию" value={surnameValue} onChange={e => inputHandler(e, setSurnameValue)} className={c.input} required></input>
					<p className={c.description}>Отчество:</p>
					<input name="secondName" placeholder="Введите отчество" value={secondNameValue} onChange={e => inputHandler(e, setSecondNameValue)} className={c.input}></input>
					<p className={c.description}>Должность:</p>
					<input name="position" placeholder="Введите должность" value={positionValue} onChange={e => inputHandler(e, setPositionValue)} className={c.input}></input>
					<p className={c.description}>{textareaText}:</p>
					<textarea name="text" placeholder={`Введите ${textareaText.toLowerCase()}`} value={textValue} onChange={e => inputHandler(e, setTextValue)} className={c.input} required></textarea>
					<input type="submit" value="Применить" className={c.submit}></input>
				</form>
			</div>
		</section>
	)
}
