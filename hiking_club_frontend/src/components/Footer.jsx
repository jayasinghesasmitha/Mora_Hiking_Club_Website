import React from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaClock } from "react-icons/fa";
import "../styles/Footer.css";

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="logo-section">
        <h1 className="logo">MORA <span>HIKING CLUB</span></h1>
        <div className="social-icons">
          <FaFacebook />
          <FaInstagram />
          <FaLinkedin />
          <FaTwitter />
        </div>
      </div>

      <div className="footer-links">
        <h3>Club</h3>
        <ul>
          <li>Home</li>
          <li>Knowledge</li>
          <li>Articles</li>
          <li>About Us</li>
        </ul>
      </div>

      <div className="contact-info">
        <h3>Contact</h3>
        <p>Phone: +669 4398 4920</p>
        <p>Email: sahabuddin@gmail.com</p>
        <p>Address: 947 Washington DC, USA</p>
        <p><FaClock /> Sat - Fri (9.00am - 9.00pm)</p>
      </div>
    </footer>
  );
};

export default Footer;
