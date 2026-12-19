
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <h2>HIMALAYAN MONAL</h2>
          <p>INTERNATIONAL</p>
          <p>Style. Comfort. Confidence.</p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div>
          <h3>Customer Support</h3>
          <p>Shipping Information</p>
          <p>Return Policy</p>
          <p>Privacy Policy</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 Himalayan Monal International. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
