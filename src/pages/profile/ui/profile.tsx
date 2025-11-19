import { Layout } from "widgets/layout";
import { selectUserInfo, type UserType } from "entities/user";
import { useSelector } from "react-redux";
import { ProfileSection } from "widgets/profileSection";
import { useParams } from "react-router-dom";
import { userMock } from "entities/user/const/mockConst";

export const Profile = () => {
	const userInfo = useSelector(selectUserInfo) as UserType;

	const { id } = useParams();

	const isPrincipalUser = Number(id) === userInfo.id;
	const user = isPrincipalUser ? userInfo : userMock;

	return (
		<Layout>
			<ProfileSection
				isPrincipalUser={isPrincipalUser}
				name={user.name}
				surname={user.surname}
				secondName={user.secondName}
				position={user.position}
				text={user.text}
				role={user.role}
			/>
		</Layout>
	)
}
