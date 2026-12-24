import resort1 from '../assets/images/about/resort-view.jpeg';
const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img
            src={resort1}
            //src="src/assets/images/about/resort-view.jpeg"
            //src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85"
            alt="Luxury resort surrounded by nature"
          />

          <div className="about-image-label">
            <span>EST.</span>
            <strong>EVARA</strong>
            <span>HILL RESORT</span>
          </div>
        </div>

        <div className="about-content">
          <p className="section-eyebrow">THE EVARA EXPERIENCE</p>

          <h2>
            A peaceful escape
            <em> above the ordinary.</em>
          </h2>

          <p className="about-intro">
            Nestled amidst serene landscapes, Evara Hill Resort is designed for
            those who want to slow down, reconnect with nature, and enjoy
            meaningful moments with the people who matter.
          </p>

          <p className="about-text">
            From comfortable stays and beautiful views to memorable dining
            experiences, every detail is thoughtfully created to make your
            getaway relaxing, refreshing, and truly special
          </p>

          <a href="#rooms" className="text-link">
            Discover Evara
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;
