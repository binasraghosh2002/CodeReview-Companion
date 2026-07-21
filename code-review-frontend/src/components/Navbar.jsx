import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const navigate = useNavigate();

    const { logout } = useAuth();

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    return (

        <nav className="bg-blue-600 text-white px-8 py-4 flex justify-between">

            <h1 className="font-bold text-xl">
                CodeReview Companion
            </h1>

            <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-4 py-2 rounded"
            >
                Logout
            </button>

        </nav>

    );

}

export default Navbar;