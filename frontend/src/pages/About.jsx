
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div>
          <h1>About Elevate Tours & Travel</h1>
          <p>
            Creating extraordinary journeys and unforgettable
            travel experiences.
          </p>
        </div>
      </section>

      <section className="about-intro">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=900"
            alt="African wildlife landscape"
          />
        </div>

        <div className="about-text">
          <span className="about-label">WHO WE ARE</span>
          <h2>Your Journey, Our Passion</h2>

          <p>
            Elevate Tours & Travel is dedicated to helping travellers
            discover beautiful destinations and enjoy memorable
            experiences.
          </p>

          <p>
            From exciting African safaris to relaxing beach holidays,
            we help make every journey meaningful, comfortable and
            enjoyable.
          </p>

          <Link to="/destinations" className="about-button">
            Explore Destinations
          </Link>
        </div>
      </section>

      <section className="mission-section">
        <div className="mission-card">
          <h2>Our Mission</h2>
          <p>
            To provide memorable, reliable and enjoyable travel
            experiences while helping people explore the beauty
            of the world.
          </p>
        </div>

        <div className="mission-card">
          <h2>Our Vision</h2>
          <p>
            To become a trusted travel partner known for exceptional
            service, inspiring journeys and meaningful experiences.
          </p>
        </div>
      </section>

      <section className="why-section">
        <h2>Why Choose Elevate?</h2>

        <div className="why-grid">
          <div>
            <h3>Personalised Experiences</h3>
            <p>Travel experiences designed around your interests.</p>
          </div>

          <div>
            <h3>Beautiful Destinations</h3>
            <p>Discover remarkable places and unforgettable scenery.</p>
          </div>

          <div>
            <h3>Dedicated Support</h3>
            <p>We are committed to making your journey enjoyable.</p>
          </div>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready for Your Next Adventure?</h2>
        <p>Let us help you plan a journey worth remembering.</p>
        <Link to="/contact" className="about-button">
          Contact Us
        </Link>
      </section>

    </div>
  );
}

export default About;
