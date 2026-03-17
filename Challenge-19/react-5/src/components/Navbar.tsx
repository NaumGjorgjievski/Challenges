import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="navbar-styles">
      <Link to="/workouts">
        <i className="fa-solid fa-dumbbell fa-3x"></i>
      </Link>
      <Link to="/add">
        <i className="fa-solid fa-plus fa-2x"></i>
      </Link>
      <button className="logout-button" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};
export default Navbar;
