import { Layout } from "widgets/layout";
import { CandidatesSection } from "widgets/candidatesSection";
import { candidatesMock } from "entities/user";

export const Candidates = () => {
	return (
		<Layout>
			<CandidatesSection list={candidatesMock} />
		</Layout>
	)
}
