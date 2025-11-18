import { Header } from "widgets/header";
import c from "./layout.module.scss";
import { Footer } from "widgets/footer";
import type { ReactNode } from "react";

interface LayoutPropsType {
	children?: ReactNode;
}

export const Layout = ({ children }: LayoutPropsType) => {
	return (
		<div className={c.wrapper}>
			<Header />
			<main className={c.main}>
				{children}
			</main>
			<Footer />
		</div>
	)
}
