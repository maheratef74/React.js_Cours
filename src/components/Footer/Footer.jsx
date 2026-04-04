import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="footer" className="footer-section">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2 className="logo gradient-text">Lab&nbsp;Vite</h2>
          <p className="footer-desc">
            Empowering creators with modern tools and stunning designs.
            Join the revolution of high-performance web experiences.
          </p>
        </div>
        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#hero">Home</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#gallery">Gallery</a></li>
          </ul>
        </div>
        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#" className="glass">𝕏</a>
            <a href="#" className="glass">in</a>
            <a href="#" className="glass">ig</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Lab Vite. All rights reserved. Created with maher for day 1.</p>
      </div>
    </footer>
  );
};

export default Footer;
