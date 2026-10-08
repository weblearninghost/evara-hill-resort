const Location = () => {
  return (
    <section id="location" className="location-section">
      <div className="location-container">
        <div className="location-image">
          <img
            src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1600&q=85"
            alt="Scenic hill landscape"
          />

          <div className="location-image-label">
            <span>FIND YOUR WAY</span>
            <strong>EVARA</strong>
          </div>
        </div>

        <div className="location-content">
          <p className="section-eyebrow">THE LOCATION</p>

          <h2>
            Close to nature,
            <em> away from the ordinary.</em>
          </h2>

          <p className="location-description">
            Tucked away in peaceful surroundings, Evara Hill Resort gives you
            the perfect opportunity to step away from the rush of everyday life
            and reconnect with what matters.
          </p>

          <div className="location-details">
            <div className="location-detail">
              <span className="location-icon">⌖</span>

              <div>
                <span className="detail-label">LOCATION</span>
                <p>
                  Evara Hill Resort
                  <br />
                  Your Resort Address
                  <br />
                  Maharashtra, India
                </p>
              </div>
            </div>

            <div className="location-detail">
              <span className="location-icon">◷</span>

              <div>
                <span className="detail-label">CHECK-IN</span>
                <p>
                  Check-in: 12:00 PM
                  <br />
                  Check-out: 11:00 AM
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="location-btn"
          >
            Get Directions
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Location;
