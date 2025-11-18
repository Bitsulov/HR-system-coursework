import { Link } from "react-router-dom";
import c from "./header.module.scss";
import logo from "shared/icons/logo.png";

export const Header = ({ ...props }) => {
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
					<a href="#" className={c.link}>Главная</a>
					<a href="#" className={c.link}>Вакансии</a>
					<a href="#" className={c.link}>Кандидаты</a>
					<a href="#" className={c.link}>Подопечные</a>
				</nav>
				<div className={c.actions}>
					<button className={c.action}>Помощь</button>
				</div>
			</div>
		</header>
	)
}
