
import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/himalayan.png';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="navbar">

      {/* BRAND LOGO */}
      <Link to="/" className="brand">
        <img
          src={logo}
          alt="Himalayan Monal International Logo"
          className="brand-logo"
        />

        <div className="brand-text">
          <span className="brand-name">HIMALAYAN MONAL</span>
          <span className="brand-subtitle">INTERNATIONAL</span>
        </div>
      </Link>

      {/* NAVIGATION LINKS */}
      <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      {/* NAVIGATION ACTIONS */}
      <div className="nav-actions">
        <Link to="/shop" className="cart-link">
          <ShoppingBag size={20} />
          <span>Shop Now</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

    </header>
  );
}

export default Navbar;
