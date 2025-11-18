import { Layout } from "widgets/layout";
import { selectUserInfo, type UserType } from "entities/user";
import { useSelector } from "react-redux";
import { ProfileSection } from "widgets/profileSection";

export const Profile = () => {
	const userInfo = useSelector(selectUserInfo) as UserType;

	return (
		<Layout>
			<ProfileSection
				name={userInfo.name}
				surname={userInfo.surname}
				secondName={userInfo.secondName}
				text={userInfo.text}
				role={userInfo.role}
			/>
		</Layout>
	)
}
