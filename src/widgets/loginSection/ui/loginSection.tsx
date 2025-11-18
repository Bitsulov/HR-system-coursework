import c from "./loginSection.module.scss";
import type { FormType } from "shared/lib/types";
import { loginBtnHandler } from "../model/loginBtnHandler";
import { formSubmitHandler } from "../model/formSubmitHandler";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { inputHandler } from "shared/lib/inputHandler";
import { useDispatch } from "react-redux";

interface LoginSectionPropsType {
	setForm: React.Dispatch<React.SetStateAction<FormType>>
}

export const LoginSection = ({ setForm, ...props }: LoginSectionPropsType) => {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	const [loginValue, setLoginValue] = useState<string>("");
	const [passwordValue, setPasswordValue] = useState<string>("");

	return (
		<section className={c.login}>
			<div className="container">
				<form onSubmit={e => formSubmitHandler(e, navigate, dispatch, loginValue, passwordValue)} className={c.login_wrapper} {...props}>
					<h2 className={c.login_title}>Вход в систему</h2>
					<p className={c.login_subtitle}>
						Авторизуйтесь, чтобы продолжить
					</p>
					<div className={c.input_wrapper}>
						<input
							type="text"
							onChange={e => inputHandler(e, setLoginValue)}
							value={loginValue}
							placeholder="Имя"
							className={c.input}
							required
						></input>
					</div>
					<div className={c.input_wrapper}>
						<input
							type="password"
							onChange={e => inputHandler(e, setPasswordValue)}
							value={passwordValue}
							placeholder="Пароль"
							className={c.input}
							required
						></input>
					</div>
					<div className={c.options}>
						<label className={c.option_label}>
							<input type="checkbox" className={c.option}></input> Запомнить меня
						</label>
					</div>
					<input type="submit" value="Войти" className={c.btn}></input>
					<button onClick={e => loginBtnHandler(e, setForm)} className={c.link}>Зарегистрироваться</button>
				</form>
			</div>
		</section>
	)
}
