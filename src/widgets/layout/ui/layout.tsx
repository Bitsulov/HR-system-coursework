import { Header } from "widgets/header";
import c from "./layout.module.scss";
import { Footer } from "widgets/footer";
import type { ReactNode } from "react";
import { useSelector } from "react-redux";
import { selectUserInfo, type UserType } from "entities/user";

interface LayoutPropsType {
	children?: ReactNode;
}

export const Layout = ({ children }: LayoutPropsType) => {
	const userInfo = useSelector(selectUserInfo) as UserType;

	return (
		<div className={c.wrapper}>
			<Header user={userInfo} />
			<main className={c.main}>
				{children}
			</main>
			<Footer />
		</div>
	)
}
