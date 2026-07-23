import { Link } from "react-router-dom";

function Footer({ onNavClick = () => {} }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__col">
          <span className="site-footer__brand">Smart Equipment</span>
          <p>Track, assign, and manage IT equipment across your organization.</p>
        </div>

        <div className="site-footer__col">
          <h4>Quick Links</h4>
          <a href="#about" 
            onClick={(e) => {
              e.preventDefault();
              onNavClick("about");
            }}
            >About Us</a>
          <a href="#services" onClick={(e) => {
            e.preventDefault();
            onNavClick("services");
          }}>Services</a>
          <a href="#contact" onClick={(e) => {
            e.preventDefault();
            onNavClick("contact");
          }}>Contact Us</a>
        </div>

        <div className="site-footer__col" id="contact">
          <h4>Contact</h4>
          <p>info@vhutheluresources.co.za</p>
          <p>+27 66 467 0894</p>
        </div>
      </div>

      <div className="site-footer__bottom">
        © {year} Vhuthelu Resources (PTY) Ltd. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;