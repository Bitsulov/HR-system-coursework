import { Auth } from "pages/auth";
import { Profile } from "pages/profile";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export const RouterProvider = () => {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Auth />} />
				<Route path="/profile" element={<Profile />} />
			</Routes>
		</Router>
	)
}
