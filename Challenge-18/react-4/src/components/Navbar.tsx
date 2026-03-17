import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div>
        <Link to="/" className="logo">
          RESTAURANT
        </Link>
      </div>
      <div>
        <Link to="/favorites" className="favorites">
          <i className="fa-solid fa-heart fa-2x"></i>
        </Link>
      </div>
    </nav>
  );
};
export default Navbar;
