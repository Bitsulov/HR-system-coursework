import type { FormType } from "shared/lib/types";
import c from "./registerSection.module.scss";
import { registerBtnHandler } from "../model/registerBtnHandler";
import { formSubmitHandler } from "../model/formSubmitHandler";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { inputHandler } from "shared/lib/inputHandler";

interface RegisterSectionPropsType {
	setForm: React.Dispatch<React.SetStateAction<FormType>>;
}

export const RegisterSection = ({ setForm, ...props }: RegisterSectionPropsType) => {
	const navigate = useNavigate();

	const [loginValue, setLoginValue] = useState("");
	const [passwordValue, setPasswordValue] = useState("");
	const [passwordAgainValue, setPasswordAgainValue] = useState("");
	const [isError, setIsError] = useState(false);

	return (
		<section className={c.login}>
			<div className="container">
				<form
					onSubmit={e => formSubmitHandler(e, navigate, setIsError, passwordValue, passwordAgainValue)}
					className={c.login_wrapper}
					{...props}
				>
					<h2 className={c.login_title}>Регистрация в систему</h2>
					<p className={c.login_subtitle}>
						Зарегистрируйтесь, чтобы продолжить
					</p>
					<div className={c.input_wrapper}>
						<input
							type="text"
							placeholder="Логин"
							className={c.input}
							value={loginValue}
							onChange={e => inputHandler(e, setLoginValue)}
							required
						></input>
					</div>
					<div className={c.input_wrapper}>
						<input
							type="password"
							placeholder="Пароль"
							minLength={6}
							className={c.input}
							value={passwordValue}
							onChange={e => inputHandler(e, setPasswordValue)}
							required
						></input>
					</div>
					<div className={c.input_wrapper}>
						<input
							type="password"
							placeholder="Повторите пароль"
							minLength={6}
							className={c.input}
							value={passwordAgainValue}
							onChange={e => inputHandler(e, setPasswordAgainValue)}
							required
						></input>
					</div>
					<div className={c.select_wrapper}>
						<label className={c.select_label} htmlFor="role">Выберите роль:</label>
						<select className={c.select} id="role" name="role">
							<option value="" disabled selected>Выберите роль</option>
							<option value="recruiter">Рекрутер</option>
							<option value="mentor">Наставник</option>
							<option value="employee">Сотрудник</option>
						</select>
					</div>
					<div className={c.options}>
						<label className={c.option_label}>
							<input type="checkbox" className={c.option}></input> Запомнить меня
						</label>
					</div>
					<p className={isError ? `${c.error} ${c.show}` : c.error}>Ошибка: пароли не равны</p>
					<input type="submit" value="Зарегистрироваться" className={c.btn}></input>
					<button onClick={e => registerBtnHandler(e, setForm)} className={c.link}>Войти</button>
				</form>
			</div>
		</section>
	)
}
