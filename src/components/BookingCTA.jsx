const BookingCTA = () => {
  return (
    <section id="booking" className="booking-section">
      <div className="booking-background">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=85"
          alt="Beautiful mountain landscape"
        />
      </div>

      <div className="booking-overlay"></div>

      <div className="booking-content">
        <p className="booking-eyebrow">YOUR ESCAPE AWAITS</p>

        <h2>
          Make your next
          <em> getaway memorable.</em>
        </h2>

        <p>
          Leave the everyday behind and discover a peaceful stay surrounded by
          nature, comfort, and moments worth remembering.
        </p>

        <div className="booking-actions">
          <a href="#contact" className="booking-primary-btn">
            Book Your Stay
            <span>→</span>
          </a>

          <a href="#location" className="booking-secondary-btn">
            Explore Location
          </a>
        </div>
      </div>
    </section>
  );
};

export default BookingCTA;
