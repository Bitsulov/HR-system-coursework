import { Link, useNavigate } from "react-router-dom";
import c from "./header.module.scss";
import logo from "shared/icons/logo.png";
import type { UserType } from "entities/user";
import { leaveHandler } from "../model/leaveHandler";
import { useDispatch } from "react-redux";

interface HeaderPropsType {
	user: UserType;
}

export const Header = ({ user, ...props }: HeaderPropsType) => {
	const userResult: UserType = {
		id: user.id,
		name: user?.name || "Войти",
		secondName: user?.secondName || "Загрузка...",
		surname: user?.surname || "Загрузка...",
		password: user.password,
		position: user.position,
		text: user.text,
		role: user.role
	};

	const navigate = useNavigate();
	const dispatch = useDispatch();
	const authentificated = user.name !== "";

	return (
		<header className={c.header} {...props}>
			<div className={c.header_inner}>
				<Link to="/" className={c.logo_wrapper}>
					<img src={logo} alt="Логотип" className={c.logo} />
					<div className={c.logo_text}>
						<h2 className={c.logo_title}>ИС Подбора персонала</h2>
						<p className={c.logo_subtitle}>Внутренняя система организации</p>
					</div>
				</Link>
				<nav className={c.nav} aria-label="Главная навигация">
					<Link to="/" className={c.link}>Главная</Link>
					{userResult.role !== "наставник" && authentificated &&
						<Link to="/vacancies" className={c.link}>Вакансии</Link>
					}
					{userResult.role === "кандидат" && authentificated &&
						<Link to="/mentors" className={c.link}>Наставники</Link>
					}
					{userResult.role === "наставник" && authentificated &&
						<Link to="/wards" className={c.link}>Подопечные</Link>
					}
					{userResult.role === "рекрутер" && authentificated &&
						<Link to="/candidates" className={c.link}>Кандидаты</Link>
					}
				</nav>
				<div className={c.actions}>
					<Link to={!authentificated ? "/" : `/profile/${userResult.id}`} className={c.action}>{userResult.name}</Link>
					{authentificated && <button onClick={e => leaveHandler(e, navigate, dispatch)} className={c.action}>Выйти</button>}
				</div>
			</div>
		</header>
	)
}
