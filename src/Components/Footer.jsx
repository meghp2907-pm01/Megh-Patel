import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-logo">
          <h2>Shree Sai Enterprise</h2>
          <p>Your trusted medical store.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p></p>
          <p>Email: shreesai28@gmail.com</p>
          <p>Phone: +91 9879119634</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 MedicalStore. All Rights Reserved.</p>
      </div>

    </footer>
  );
}

export default Footer;