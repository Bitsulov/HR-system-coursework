import { Auth } from "pages/auth";
import { Candidates } from "pages/candidates";
import { Mentors } from "pages/mentors";
import { Profile } from "pages/profile";
import { Vacancies } from "pages/vacancies";
import { Vacancy } from "pages/vacancy";
import { Wards } from "pages/wards";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


export const RouterProvider = () => {
	return (
		<Router>
			<Routes>
				<Route path="/" element={<Auth />} />
				<Route path="/profile/:id" element={<Profile />} />
				<Route path="/mentors" element={<Mentors />} />
				<Route path="/wards" element={<Wards />} />
				<Route path="/candidates" element={<Candidates />} />
				<Route path="/vacancies" element={<Vacancies />} />
				<Route path="/vacancies/:id" element={<Vacancy />} />
			</Routes>
		</Router>
	)
}
