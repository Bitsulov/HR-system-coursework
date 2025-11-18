import c from "./footer.module.scss";

export const Footer = ({ ...props }) => {
	return (
		<footer className={c.footer} {...props}>
			<div className={c.footer_inner}>
				<div className={c.footer_left}>
					© 2025 Организация. Все права защищены.
				</div>
				<div className={c.footer_right}>
					<a href="#" className={c.link}>Политика конфиденциальности</a>
					<a href="#" className={c.link}>Контакты</a>
					<span className={c.version}>v1.0</span>
				</div>
			</div>
		</footer>
	)
}
