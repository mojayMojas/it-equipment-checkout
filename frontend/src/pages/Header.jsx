import { Link } from "react-router-dom";

function Header({ onNavClick = () => {} }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="site-header__brand">
          <span className="site-header__mark" aria-hidden="true" />
          IT Equipment System
        </Link>

        <nav className="site-header__nav" aria-label="Primary">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              onNavClick("about");
            }}
          >
            About Us
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavClick("services");
            }}
          >
            Services
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavClick("contact");
            }}
          >
            Contact Us
          </a>
        </nav>

        <Link to="/login" className="site-header__cta">
          Sign In
        </Link>
      </div>
    </header>
  );
}

export default Header;