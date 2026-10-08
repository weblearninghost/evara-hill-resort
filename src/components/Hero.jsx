const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-eyebrow">WELCOME TO EVARA</p>

        <h1>
          Escape to
          <span> the Hills</span>
        </h1>

        <p className="hero-description">
          Where nature meets refined comfort.
          <br />
          Your peaceful retreat awaits.
        </p>

        <div className="hero-actions">
          <a href="#booking" className="primary-btn">
            Book Your Stay
          </a>

          <a href="#about" className="secondary-btn">
            Explore Resort
          </a>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;
