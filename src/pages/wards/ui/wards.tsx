import { wardsMock } from "entities/user";
import { Layout } from "widgets/layout";
import { WardsSection } from "widgets/wardsSection";

export const Wards = () => {
	return (
		<Layout>
			<WardsSection list={wardsMock} />
		</Layout>
	)
}
