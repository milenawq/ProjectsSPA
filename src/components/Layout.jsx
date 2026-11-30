import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout({ setIsAuth }) {
    return (
        <>
            <Navbar setIsAuth={setIsAuth} />

            <Outlet />
        </>
    );
}

export default Layout;
