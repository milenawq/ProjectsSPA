import { NavLink, useNavigate } from "react-router-dom";

function Navbar({ setIsAuth }) {
    const navigate = useNavigate();

    function logout() {
        localStorage.removeItem("isAuth");
        setIsAuth(false);
        navigate("/login");
    }

    return (
        <nav className="navbar">
            <h2>Project Manager</h2>

            <div className="nav-links">
                <NavLink to="/projects">Projects</NavLink>
                <NavLink to="/profile">Profile</NavLink>
                <NavLink to="/about">About</NavLink>

                <button onClick={logout}>Logout</button>
            </div>
        </nav>
    );
}

export default Navbar;
