
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        ELEVATE <span>TOURS & TRAVEL</span>
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/destinations">Destinations</Link>
        <Link to="/tours">Tours</Link>
        <Link to="/about">About Us</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <Link to="/contact" className="navbar-button">
        Book Now
      </Link>
    </nav>
  );
}

export default Navbar;
