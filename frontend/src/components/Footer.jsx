import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/" className="site-footer-logo">
            <span className="site-footer-mark">E</span>
            <span>
              ELEVATE
              <small>TOURS &amp; TRAVEL</small>
            </span>
          </Link>
          <p>
            Elevating travel experiences, one extraordinary journey at a time.
          </p>
        </div>

        <nav className="site-footer-links" aria-label="Footer navigation">
          <h2>Explore</h2>
          <Link to="/destinations">Destinations</Link>
          <Link to="/tours">Tour Packages</Link>
          <Link to="/about">About Us</Link>
        </nav>

        <div className="site-footer-links">
          <h2>Get in touch</h2>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:info@elevatetours.com">Email Us</a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>© {new Date().getFullYear()} Elevate Tours &amp; Travel.</span>
        <span>Designed for extraordinary journeys.</span>
      </div>
    </footer>
  );
}

export default Footer;