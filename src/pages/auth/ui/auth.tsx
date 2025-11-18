import { Layout } from "widgets/layout";
import { useState } from "react";
import { formConfig } from "../config/formConfig";
import type { FormType } from "shared/lib/types";

export const Auth = () => {
	const [currentForm, setCurrentForm] = useState<FormType>("login");
	const FormComponent = formConfig[currentForm];

	return (
		<Layout>
			<FormComponent setForm={setCurrentForm} />
		</Layout>
	)
}
