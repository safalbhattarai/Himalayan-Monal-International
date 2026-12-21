
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/himalayan.png';
import './Navbar.css';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Shop Collection', path: '/shop' },
    { name: 'Our Story', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* PROMOTION BAR */}
      <div className="hmi-promo-bar">
        <p>
          Discover Elegant Fashion for Every Season
          <span className="hmi-promo-divider"> | </span>
          <span>Himalayan Monal International</span>
        </p>
      </div>

      {/* MAIN NAVBAR */}
      <header className="hmi-navbar">
        <div className="hmi-navbar-container">

          {/* LOGO AND BRAND */}
          <Link to="/" className="hmi-brand" onClick={closeMenu}>
            <img
              src={logo}
              alt="Himalayan Monal International"
              className="hmi-brand-logo"
            />

            <div className="hmi-brand-text">
              <span className="hmi-brand-name">
                HIMALAYAN MONAL
              </span>

              <span className="hmi-brand-subtitle">
                INTERNATIONAL
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            className={`hmi-nav-links ${menuOpen ? 'hmi-nav-open' : ''}`}
          >
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? 'hmi-nav-item active' : 'hmi-nav-item'
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* RIGHT ACTIONS */}
          <div className="hmi-nav-actions">
            <Link
              to="/shop"
              className="hmi-shop-button"
              onClick={closeMenu}
            >
              <span>Explore Fashion</span>
              <ArrowRight size={17} />
            </Link>

            <Link
              to="/shop"
              className="hmi-shopping-icon"
              aria-label="Visit shopping page"
              onClick={closeMenu}
            >
              <ShoppingBag size={21} />
            </Link>

            {/* MOBILE MENU */}
            <button
              className="hmi-menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>
          </div>

        </div>
      </header>
    </>
  );
}

export default Navbar;
