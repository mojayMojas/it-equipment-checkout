import { useState, useEffect } from "react";
import Header from "../pages/Header";
import Footer from "../pages/Footer";

const TAGLINES = [
  "Welcome to the Smart Equipment — the single place to issue, track, and recover company hardware, from onboarding to return.",
  "Say goodbye to lost laptops and spreadsheets — every device accounted for, always.",
  "From day one to hand-back, your whole equipment lifecycle in one place.",
];

function Home() {
  const [activeSection, setActiveSection] = useState(null);
  const [taglineIndex, setTaglineIndex] = useState(0);

  function handleNavClick(section) {
    setActiveSection((current) => (current === section ? null : section));
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setTaglineIndex((i) => (i + 1) % TAGLINES.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="home-page">
      <Header onNavClick={handleNavClick} />

      <main>
        <section className="home-hero">
          <div className="home-hero__panel">
            <h1>Every device, tracked. Every assignment, clear.</h1>
            <p key={taglineIndex} className="home-hero__tagline">
              {TAGLINES[taglineIndex]}
            </p>
          </div>
        </section>

        {activeSection === "about" && (
          <section id="about" className="home-section">
            <h2>About Us</h2>
            <p>
              We help IT teams keep an accurate, up-to-date record of every
              laptop, monitor, and accessory assigned across the organization,
              reducing lost stock and speeding up handovers.
            </p>
          </section>
        )}

        {activeSection === "services" && (
          <section id="services" className="home-section">
            <h2>Services</h2>
            <div className="home-services">
              <div className="home-service-card">
                <h3>Asset Tracking</h3>
                <p>Real-time visibility into every piece of equipment on hand.</p>
              </div>
              <div className="home-service-card">
                <h3>Assignment History</h3>
                <p>Full audit trail of who was issued what, and when.</p>
              </div>
              <div className="home-service-card">
                <h3>Dashboard Reporting</h3>
                <p>At-a-glance stock levels and assignment status.</p>
              </div>
            </div>
          </section>
        )}

        {activeSection === "contact" && (
          <section id="contact" className="home-section">
            <h2>Contact Us</h2>
            <div className="home-services">
              <div className="home-service-card">
                <h3>Address:</h3>
                <p>23 Corridor Cres, Ben Fleur, eMalahleni, 1035</p>
              </div>
              <div className="home-service-card">
                <h3>Email:</h3>
                <p>info@vhutheluresources.co.za</p>
              </div>
              <div className="home-service-card">
                <h3>Phone:</h3>
                <p>+27 66 467 0894</p>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer onNavClick={handleNavClick} />
    </div>
  );
}

export default Home;