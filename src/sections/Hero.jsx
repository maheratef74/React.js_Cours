import React from 'react';
import './Hero.css';
import Button from '../components/Button';

const Hero = ({ backgroundImage }) => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-background">
        <img src={backgroundImage} alt="Hero Background" />
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <h1 className="reveal-text">
          Design the <span className="gradient-text">Future</span> <br />
          Experience Elegance.
        </h1>
        <p className="hero-subtitle">
          Build stunning landing pages with the power of React and Vite. 
          Experience speed, performance, and premium aesthetics in one package.
        </p>
        <div className="hero-actions">
          <Button variant="primary">Start Building</Button>
          <Button variant="outline">Learn More</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
