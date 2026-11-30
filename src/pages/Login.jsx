import { useNavigate } from "react-router-dom";

function Login({ setIsAuth }) {
    const navigate = useNavigate();

    function handleLogin() {
        localStorage.setItem("isAuth", "true");
        setIsAuth(true);
        navigate("/projects");
    }

    return (
        <div className="login-container">
            <div className="login-form">
                <h2>Login</h2>

                <button onClick={handleLogin}>
                    Login
                </button>
            </div>
        </div>
    );
}

export default Login;