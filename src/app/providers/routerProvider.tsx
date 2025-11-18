import { Auth } from "pages/auth";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export const RouterProvider = () => {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Auth />} />
			</Routes>
		</Router>
	)
}
