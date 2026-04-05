import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">

        <div className="footer-brand">
          <div className="footer-logo">
            NAIRO <span>SIP</span>
            <small>LIQUORS</small>
          </div>
          <p>Nairobi's finest spirits, delivered to your door.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/offers">Offers</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Us</h4>
          <p>📞 <a href="tel:+254700000000">+254 700 000 000</a></p>
          <p>💬 <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer">WhatsApp Us</a></p>
          <p>📍 Nairobi, Kenya</p>
        </div>

      </div>
      <div className="footer-bottom">
        <p>© 2025 Nairo Sip Liquors. Nairobi, Kenya. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;