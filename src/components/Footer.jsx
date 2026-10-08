import { MapPin, Phone, Mail, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span>EVARA</span>
            <small>HILL RESORT</small>
          </a>

          <p>
            A peaceful escape where nature meets refined comfort. Come slow
            down, reconnect, and create memories worth keeping.
          </p>

          <div className="footer-socials">
            <a href="#" aria-label="Instagram">
              Instagram
            </a>

            <a href="#" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>

          <a href="#about">About Evara</a>
          <a href="#rooms">Rooms & Suites</a>
          <a href="#experiences">Experiences</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          <a href="tel:+919999999999">
            <Phone size={15} />
            +91 99999 99999
          </a>

          <a href="mailto:stay@evarahillresort.com">
            <Mail size={15} />
            stay@evarahillresort.com
          </a>

          <a href="#location">
            <MapPin size={15} />
            Maharashtra, India
          </a>
        </div>

        <div className="footer-column footer-book">
          <h3>Plan Your Stay</h3>

          <p>
            Ready to escape the ordinary? Start planning your stay at Evara.
          </p>

          <a href="#booking" className="footer-book-btn">
            Book Your Stay
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Evara Hill Resort. All rights reserved.
        </span>

        <div className="footer-bottom-links">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
        </div>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
