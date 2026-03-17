import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-link">
        <div className="navbar-hero">
          <h1 className="navbar-title">MUSIC DB</h1>
        </div>
      </Link>
    </nav>
  );
};

export default Navbar;
