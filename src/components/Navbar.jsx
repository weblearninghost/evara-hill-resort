import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    'Home',
    'About',
    'Rooms',
    'Experiences',
    'Gallery',
    'Contact',
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <a href="#home" className="logo">
          <span className="logo-main">EVARA</span>
          <span className="logo-sub">HILL RESORT</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}

          <a href="#booking" className="nav-book-btn">
            Book Now
          </a>
        </nav>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
