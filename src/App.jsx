import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Profile from "./pages/Profile";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import "./App.css";

function App() {
    const [isAuth, setIsAuth] = useState(
        localStorage.getItem("isAuth") === "true"
    );

    const projects = [
        {
            id: 1,
            name: "Website Development",
            description: "Development of a modern company website.",
            status: "In Progress",
            deadline: "2026-12-15"
        },
        {
            id: 2,
            name: "Mobile Application",
            description: "Creating a mobile application for users.",
            status: "Completed",
            deadline: "2026-11-20"
        },
        {
            id: 3,
            name: "Online Store",
            description: "Development of an online store.",
            status: "Planning",
            deadline: "2027-01-10"
        }
    ];

    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/login"
                    element={
                        isAuth
                            ? <Navigate to="/projects" />
                            : <Login setIsAuth={setIsAuth} />
                    }
                />

                <Route
                    path="/"
                    element={
                        isAuth
                            ? <Layout setIsAuth={setIsAuth} />
                            : <Navigate to="/login" />
                    }
                >
                    <Route
                        index
                        element={<Navigate to="/projects" />}
                    />

                    <Route
                        path="projects"
                        element={<Projects projects={projects} />}
                    />

                    <Route
                        path="projects/:projectId"
                        element={<ProjectDetails projects={projects} />}
                    />

                    <Route
                        path="profile"
                        element={<Profile />}
                    />

                    <Route
                        path="about"
                        element={<About />}
                    />

                    <Route
                        path="*"
                        element={<NotFound />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;
